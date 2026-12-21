const fs=require('fs'),ts=require('typescript'),{HtmlParser}=require('@angular/compiler'),path=require('path');
const base='apps/demo/src/app';
for(const rel of fs.readdirSync(base,{recursive:true}).filter(x=>x.endsWith('.ts'))){
const file=path.join(base,rel),raw=fs.readFileSync(file,'utf8'),sf=ts.createSourceFile(file,raw,ts.ScriptTarget.Latest,true),changes=[],imports=new Map();
for(const st of sf.statements){
if(!ts.isClassDeclaration(st))continue;
const deco=ts.getDecorators(st)?.find(d=>d.expression.expression?.text==='Component');if(!deco)continue;
const meta=deco.expression.arguments[0],get=k=>meta.properties.find(p=>p.name?.text===k)?.initializer;
const t=get('template'),u=get('templateUrl'),im=get('imports'),external=u&&path.resolve(path.dirname(file),u.text);
if(!t&&!external) continue;
const src=t?t.getText(sf).slice(1,-1):fs.readFileSync(external,'utf8'),ed=[],deps=new Set();
const use=(name,pkg)=>{const n='Ngxsmk'+name;if(!new RegExp('\\b'+n+'\\b').test(im?.getText(sf)||'')&&!im?.getText(sf).includes('CURATED_COMPONENTS'))deps.add(n);
if(!sf.statements.some(x=>ts.isImportDeclaration(x)&&x.importClause?.namedBindings?.elements?.some(y=>y.name.text===n))) imports.set(n,pkg)};
const parse=new HtmlParser().parse(src,file,{tokenizeBlocks:true});
if(parse.errors.length) console.log('err',rel,parse.errors[0].msg);
function walk(el,par){
const tag=el.name;
if(el.attrs&&el.endSourceSpan || el.attrs&&el.startSourceSpan){
const a=el.startSourceSpan.start.offset,b=el.startSourceSpan.end.offset,s=src.slice(a,b),cl=el.attrs.find(x=>x.name==='class')?.value||'';
function attr(name,pkg,props){use(name,pkg);ed.push([a+tag.length+1,a+tag.length+1,' '+props])}
function wrap(name,pkg,props=''){
use(name,pkg);ed.push([a+1,a+1+tag.length,'ngxsmk-'+pkg+props]);
if(el.endSourceSpan&&el.endSourceSpan.start.offset!==a)ed.push([el.endSourceSpan.start.offset+2,el.endSourceSpan.start.offset+2+tag.length,'ngxsmk-'+pkg]);}
if(tag==='ngxsmk-segmented-control')use('SegmentedControl','segmented-control')
}
for(const child of el.children||[])walk(child,el)
}
for(const x of parse.rootNodes)walk(x);
if(!ed.length&&!deps.size)continue;
const output=apply(src,ed);if(external)fs.writeFileSync(external,output);else changes.push([t.getStart(sf)+1,t.end-1,output]);
if(deps.size)changes.push(im?[im.getStart(sf)+1,im.getStart(sf)+1,[...deps].join(', ')+', ']:[meta.getStart(sf)+1,meta.getStart(sf)+1,'imports: ['+[...deps].join(', ')+'],']);
}
if(changes.length){const final=[...imports].map(([n,p])=>"import { "+n+" } from '@ngxsmk/core/"+p+"';\n").join('')+apply(raw,changes);fs.writeFileSync(file,final);console.log(rel)}
}
function apply(src,ed){for(const [a,b,v] of ed.sort((x,y)=>y[0]-x[0]))src=src.slice(0,a)+v+src.slice(b);return src}

