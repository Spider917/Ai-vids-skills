import fs from 'fs';
const get = async (u, o) => { const r = await fetch(u, o); if (!r.ok) throw new Error(`${u}: HTTP ${r.status}`); return r; };
const UA='Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';
const fams=['Alfa+Slab+One','Bagel+Fat+One','JetBrains+Mono:wght@500;800','Noto+Sans:wght@500;900'];
let out='';let n=0;fs.mkdirSync('fonts',{recursive:true});
for(const f of fams){
  let css=await (await get(`https://fonts.googleapis.com/css2?family=${f}&display=block`,{headers:{'User-Agent':UA}})).text();
  const urls=[...new Set(css.match(/https:\/\/[^)]+\.woff2/g)||[])];
  let fam = f.split(':')[0].replace(/\+/g,' ');
  for(const u of urls){
    const name=`fonts/f${n++}.woff2`;
    const b=Buffer.from(await (await get(u)).arrayBuffer());
    fs.writeFileSync(name,b);
    // rewrite URL preserving relative path
    css=css.split(u).join(name);
  }
  out+=css;console.log(f,urls.length);
}
fs.writeFileSync('fonts.css',out);
console.log('wrote fonts.css with',n,'files');
