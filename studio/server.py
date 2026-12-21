#!/usr/bin/env python3
"""Local, read-only server for Phistory Studio.

Serves the repository root so the studio can link to real workspace assets,
and redirects "/" to the studio page. Nothing is ever written or uploaded.

    python3 studio/server.py            # http://localhost:8080
    python3 studio/server.py --port 9000
"""

from __future__ import annotations

import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
STUDIO_PATH = "/studio/"


class StudioHandler(SimpleHTTPRequestHandler):
    """Static file handler with a friendly root redirect and dev-friendly caching."""

    def do_GET(self) -> None:  # noqa: N802 (stdlib naming)
        if self.path in ("/", "/studio"):
            self.send_response(302)
            self.send_header("Location", STUDIO_PATH)
            self.send_header("Content-Length", "0")
            self.end_headers()
            return
        super().do_GET()

    def end_headers(self) -> None:
        # Always pick up edits while working locally; nothing here should be stale.
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        super().end_headers()

    def log_message(self, fmt: str, *args) -> None:
        print(f"  {self.address_string()} — {fmt % args}")


def main() -> None:
    parser = argparse.ArgumentParser(description="Serve Phistory Studio locally (read-only).")
    parser.add_argument("--host", default="0.0.0.0", help="Interface to bind (default: 0.0.0.0)")
    parser.add_argument("--port", type=int, default=8080, help="Port to listen on (default: 8080)")
    args = parser.parse_args()

    handler = partial(StudioHandler, directory=str(REPO_ROOT))
    server = ThreadingHTTPServer((args.host, args.port), handler)

    print("Phistory Studio is running (read-only demo)")
    print(f"  → http://localhost:{args.port}/studio/")
    print(f"  serving {REPO_ROOT}")
    print("  press Ctrl+C to stop\n")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
