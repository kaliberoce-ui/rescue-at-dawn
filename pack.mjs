// Lossless packing: the published page is Claude's file, deflated, in a tiny self-extracting wrapper.  node pack.mjs <src.html> <out.html>
import fs from 'node:fs';import zlib from 'node:zlib';import crypto from 'node:crypto';
const [src,out]=process.argv.slice(2);const raw=fs.readFileSync(src);const packed=zlib.deflateRawSync(raw,{level:9,memLevel:9}).toString('base64');
const title=(raw.toString().match(/<title>([^<]*)<\/title>/i)||[,'Rescue at Dawn'])[1];
fs.writeFileSync(out,`<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no"><title>${title}</title><body style="background:#060a16;color:#cde;font:16px sans-serif">Loading…<script>(async()=>{try{const b=Uint8Array.from(atob("${packed}"),c=>c.charCodeAt(0));const t=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text();document.open();document.write(t);document.close()}catch(e){document.body.textContent="This browser is too old to unpack the game. Please update it. "+e}})()</script>`);
const back=zlib.inflateRawSync(Buffer.from(packed,'base64'));const h=b=>crypto.createHash('sha256').update(b).digest('hex');
if(h(back)!==h(raw))throw new Error('unpacked file differs from the source');
console.log(JSON.stringify({source_bytes:raw.length,packed_bytes:fs.statSync(out).size,source_sha256:h(raw),packed_sha256:h(fs.readFileSync(out))}));
