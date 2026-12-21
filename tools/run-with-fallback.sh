#!/usr/bin/env bash
# Run an OpenCode task with automatic fallback to Sandbase DeepSeek when the
# primary model stops, times out, or reports a quota/rate-limit error.
#
# Usage:
#   tools/run-with-fallback.sh --primary <provider/model> --prompt "<task>" [options]
#   tools/run-with-fallback.sh --primary <provider/model> --prompt-file task.txt [options]
#
# The same OpenCode session is reused for the fallback so conversation history
# and workspace files are preserved.
set -uo pipefail

FALLBACK_MODEL_DEFAULT="sandbase/deepseek/deepseek-v4.1-flash-1214:free"
PRIMARY_MODEL="${PRIMARY_MODEL:-}"
FALLBACK_MODEL="${FALLBACK_MODEL:-$FALLBACK_MODEL_DEFAULT}"
SESSION_ID="${SESSION_ID:-}"
PROMPT="${PROMPT:-}"
PROMPT_FILE=""
WORKDIR="${WORKDIR:-$PWD}"
ATTEMPT_TIMEOUT="${ATTEMPT_TIMEOUT:-3600}"
MAX_FALLBACK_ATTEMPTS="${MAX_FALLBACK_ATTEMPTS:-2}"
LOG_DIR="${LOG_DIR:-}"
FALLBACK_PATTERN="${FALLBACK_PATTERN:-rate.?limit|usage limit|quota|too many requests|\\b429\\b|limit (reached|exceeded)|model unavailable|overloaded|insufficient (credit|balance|quota)|credits? exhausted|provider.*error|APIError|maximum context|token limit}"
CONTINUE_PROMPT="${CONTINUE_PROMPT:-Continue the task from where the previous model stopped. First inspect the current workspace and existing outputs so you do not repeat completed work, then finish the remaining steps autonomously. Do not ask questions.}"

usage() {
  cat <<'EOF'
Run an OpenCode task with automatic model fallback.

Required:
  -m, --primary <provider/model>     Primary model to try first
  -p, --prompt <text>                Task prompt
      --prompt-file <file>           Read the task prompt from a file

Options:
  -f, --fallback <provider/model>    Fallback model
                                     (default: sandbase/deepseek/deepseek-v4.1-flash-1214:free)
  -s, --session <id>                 Explicit session ID (default: generated)
  -C, --dir <path>                   Working directory (default: current directory)
  -t, --attempt-timeout <seconds>    Per-attempt timeout, 0 disables (default: 3600)
  -r, --retries <n>                  Fallback attempts after primary stops (default: 2)
  -l, --log-dir <path>               Log directory (default: <dir>/work/fallback-logs)
  -h, --help                         Show this help

Environment variables:
  PRIMARY_MODEL, FALLBACK_MODEL, SESSION_ID, PROMPT, WORKDIR, ATTEMPT_TIMEOUT,
  MAX_FALLBACK_ATTEMPTS, LOG_DIR, FALLBACK_PATTERN, CONTINUE_PROMPT

Example:
  tools/run-with-fallback.sh \
    --primary opencode/gpt-6.1-sol \
    --prompt "Use the lemo-opuscar skill to make a video about ..." \
    --attempt-timeout 3600
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    -m|--primary|--primary-model)
      [[ $# -ge 2 ]] || { echo "Missing value for $1" >&2; exit 2; }
      PRIMARY_MODEL="$2"; shift 2 ;;
    -f|--fallback|--fallback-model)
      [[ $# -ge 2 ]] || { echo "Missing value for $1" >&2; exit 2; }
      FALLBACK_MODEL="$2"; shift 2 ;;
    -s|--session)
      [[ $# -ge 2 ]] || { echo "Missing value for $1" >&2; exit 2; }
      SESSION_ID="$2"; shift 2 ;;
    -p|--prompt)
      [[ $# -ge 2 ]] || { echo "Missing value for $1" >&2; exit 2; }
      PROMPT="$2"; shift 2 ;;
    --prompt-file)
      [[ $# -ge 2 ]] || { echo "Missing value for $1" >&2; exit 2; }
      PROMPT_FILE="$2"; shift 2 ;;
    -C|--dir)
      [[ $# -ge 2 ]] || { echo "Missing value for $1" >&2; exit 2; }
      WORKDIR="$2"; shift 2 ;;
    -t|--attempt-timeout)
      [[ $# -ge 2 ]] || { echo "Missing value for $1" >&2; exit 2; }
      ATTEMPT_TIMEOUT="$2"; shift 2 ;;
    -r|--retries)
      [[ $# -ge 2 ]] || { echo "Missing value for $1" >&2; exit 2; }
      MAX_FALLBACK_ATTEMPTS="$2"; shift 2 ;;
    -l|--log-dir)
      [[ $# -ge 2 ]] || { echo "Missing value for $1" >&2; exit 2; }
      LOG_DIR="$2"; shift 2 ;;
    -h|--help)
      usage; exit 0 ;;
    --)
      shift
      if [[ $# -gt 0 ]]; then
        PROMPT="${PROMPT:+$PROMPT }$*"
      fi
      break ;;
    *)
      if [[ -z "$PROMPT" ]]; then PROMPT="$1"; else PROMPT="$PROMPT $1"; fi
      shift ;;
  esac
done

if [[ -n "$PROMPT_FILE" ]]; then
  [[ -f "$PROMPT_FILE" ]] || { echo "Prompt file not found: $PROMPT_FILE" >&2; exit 2; }
  PROMPT="$(cat "$PROMPT_FILE")"
fi

if ! command -v opencode >/dev/null 2>&1; then
  echo "opencode CLI not found in PATH" >&2
  exit 127
fi
if [[ -z "$PRIMARY_MODEL" ]]; then
  echo "Missing --primary <provider/model>" >&2
  usage >&2
  exit 2
fi
if [[ -z "$FALLBACK_MODEL" ]]; then
  echo "Missing --fallback <provider/model>" >&2
  exit 2
fi
if [[ -z "$PROMPT" ]]; then
  echo "Missing --prompt or --prompt-file" >&2
  usage >&2
  exit 2
fi
if [[ ! -d "$WORKDIR" ]]; then
  echo "Working directory not found: $WORKDIR" >&2
  exit 2
fi

cd "$WORKDIR" || exit 2

if [[ -z "$SESSION_ID" ]]; then
  SESSION_ID="ses_fallback_$(date +%Y%m%d_%H%M%S)_$$"
fi
if [[ -z "$LOG_DIR" ]]; then
  LOG_DIR="$WORKDIR/work/fallback-logs"
fi
mkdir -p "$LOG_DIR"

# Run one attempt. Output is streamed and saved to its log file.
run_attempt() {
  local model="$1" prompt="$2" logfile="$3" label="$4"
  local rc
  {
    echo "=== [$(date -Is)] $label ==="
    echo "model: $model"
    echo "session: $SESSION_ID"
    echo "workdir: $WORKDIR"
    echo
  } >>"$logfile"

  local -a cmd=(opencode run --session "$SESSION_ID" --model "$model" --auto "$prompt")
  if [[ "$ATTEMPT_TIMEOUT" != "0" ]]; then
    timeout --foreground "${ATTEMPT_TIMEOUT}s" "${cmd[@]}" 2>&1 | tee -a "$logfile"
    rc=${PIPESTATUS[0]}
  else
    "${cmd[@]}" 2>&1 | tee -a "$logfile"
    rc=${PIPESTATUS[0]}
  fi
  return "$rc"
}

is_failure_text() {
  local logfile="$1"
  grep -Ev '^(=== \[[^]]+\]|model:|session:|workdir:)' "$logfile" | grep -Eiq "$FALLBACK_PATTERN"
}

PRIMARY_LOG="$LOG_DIR/${SESSION_ID}-primary.log"

echo "Session:  $SESSION_ID"
echo "Primary:  $PRIMARY_MODEL"
echo "Fallback: $FALLBACK_MODEL"
echo "Log dir:  $LOG_DIR"

run_attempt "$PRIMARY_MODEL" "$PROMPT" "$PRIMARY_LOG" "primary"
rc=$?

reason=""
if [[ $rc -eq 124 ]]; then
  reason="attempt timed out after ${ATTEMPT_TIMEOUT}s"
elif [[ $rc -ne 0 ]]; then
  reason="exited with code $rc"
elif is_failure_text "$PRIMARY_LOG"; then
  reason="quota/rate-limit or provider error detected in output"
fi

if [[ -z "$reason" ]]; then
  echo "Primary completed successfully (session $SESSION_ID)."
  exit 0
fi

echo "Primary stopped: $reason"
echo "Switching to fallback model on the same session..."

for ((attempt=1; attempt<=MAX_FALLBACK_ATTEMPTS; attempt++)); do
  FB_LOG="$LOG_DIR/${SESSION_ID}-fallback-${attempt}.log"
  echo "Fallback attempt $attempt/$MAX_FALLBACK_ATTEMPTS -> $FALLBACK_MODEL"
  run_attempt "$FALLBACK_MODEL" "$CONTINUE_PROMPT" "$FB_LOG" "fallback-$attempt"
  rc=$?

  if [[ $rc -eq 124 ]]; then
    echo "Fallback attempt $attempt timed out."
  elif [[ $rc -ne 0 ]]; then
    echo "Fallback attempt $attempt exited with code $rc."
  elif is_failure_text "$FB_LOG"; then
    echo "Fallback attempt $attempt reported a quota/limit or provider error."
  else
    echo "Fallback completed successfully (session $SESSION_ID)."
    exit 0
  fi

  if (( attempt < MAX_FALLBACK_ATTEMPTS )); then
    sleep_seconds=$((attempt * 5))
    echo "Retrying in ${sleep_seconds}s..."
    sleep "$sleep_seconds"
  fi
done

echo "All attempts failed. See logs in $LOG_DIR" >&2
exit 1
