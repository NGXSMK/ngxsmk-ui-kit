const fs=require('fs');const base='apps/demo/src/app/';
for(const rel of fs.readdirSync(base,{recursive:true}).filter(x=>/\.(ts|scss)$/.test(x))){
const file=base+rel,raw=fs.readFileSync(file,'utf8');
let s=raw.replace(/(\.(hero-actions|card-head|api-meta-row|cl-release__version-row|explorer-toolbar|pg-card-header|workbench-meta) \{)([^{}]*?)\}/g,(all,sel,cl,css)=>{
if(!css.includes('align-items: center'))return all;
const body=css.replace(/\s*(?:display: flex|flex-wrap: wrap|gap: [^;]*|align-items: center|justify-content: space-between);/g,'');return body.trim()?sel+body+'}':''});
const markup=raw+(rel.endsWith('.scss')?fs.readFileSync(file.replace('.scss','.html'),'utf8'):'');
for(const m of markup.matchAll(/<ngxsmk-heading level="h\d" class="([\w-]+)"/g)){
s=s.replace(new RegExp('^(\\s*)\\.'+m[1]+' \\{','gm'),'$1ngxsmk-heading.'+m[1]+' {');
}
if(s!==raw)fs.writeFileSync(file,s)
}
