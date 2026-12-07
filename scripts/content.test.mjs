import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const pages=JSON.parse(readFileSync(new URL('../src/document.json',import.meta.url),'utf8'));
test('all 76 original pages are present, in sequence, with valid JPEG images',()=>{
 assert.equal(pages.length,76);
 pages.forEach((page,index)=>{
  assert.equal(page.number,index+1);
  const bytes=readFileSync(new URL(`../public/${page.image}`,import.meta.url));
  assert.equal(bytes.readUInt16BE(0),0xffd8,`Page ${page.number} JPEG signature`);
  assert.ok(bytes.length>10000,`Page ${page.number} has image content`);
 });
});
test('source text includes all principal source sections and full staff data',()=>{
 const text=pages.map(p=>p.text).join('\n');
 for(const term of ['MUHAMMAD AZRUL BIN ALIAS','1004444','2,031.17','489','PENCAPAIAN HASIL','KEUSAHAWANAN','58,610.00','4 DISEMBER 2026'])assert.ok(text.includes(term),term);
});
test('the complete PDF is bundled below the Cloudflare per-asset limit',()=>{
 const path=new URL('../public/document/profil-felda-sungai-retang-2026.pdf',import.meta.url);
 assert.ok(statSync(path).size<25*1024*1024,'PDF must remain below 25 MiB');
 assert.equal(readFileSync(path).subarray(0,5).toString(),'%PDF-');
});
test('production build references local files and every asset fits the size limit',()=>{
 const root=new URL('../dist/',import.meta.url);
 assert.ok(existsSync(root),'Run npm run build before npm test');
 function walk(dir){ for(const name of readdirSync(dir)){const path=join(dir,name);const s=statSync(path);if(s.isDirectory())walk(path);else assert.ok(s.size<25*1024*1024,`${path} exceeds 25 MiB`);} }
 walk(root.pathname);
 const html=readFileSync(new URL('index.html',root),'utf8');
 for(const path of [...html.matchAll(/(?:src|href)="(\.\/[^\"]+)"/g)].map(m=>m[1]))assert.ok(existsSync(new URL(path,root)),`${path} is bundled`);
 assert.equal(readdirSync(new URL('document/',root)).filter(f=>/^page-\d+\.jpg$/.test(f)).length,76);
});
