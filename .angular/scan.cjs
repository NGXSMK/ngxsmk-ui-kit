const {chromium}=require('playwright'),{spawn}=require('child_process');
const s=spawn(process.execPath,['tools/scripts/serve-demo.mjs','4376'],{windowsHide:true});
(async()=>{let b=await chromium.launch({channel:'chrome'});try{
const routes='home explorer docs templates playground/component forms blog api changelog roadmap themes community playground showcase/content-typography showcase/navigation showcase/layout showcase/feedback showcase/data-display showcase/overlay showcase/charts showcase/ai showcase/enterprise showcase/utilities blog/ai-components blog/enterprise blog/introducing blog/motion blog/theming blog/zoneless'.split(' ');
await Promise.all([380,1360].map(async width=>{
const p=await b.newPage({viewport:{width,height:820},reducedMotion:'reduce'});await p.route('https://**',r=>r.abort());
await p.addInitScript(d=>localStorage.setItem('ngxsmk-theme-mode',d?'dark':'light'),width<500);
p.on('pageerror',e=>console.log(p.url(),e.message.slice(0,120)));
p.on('console',m=>{if(m.type()==='error'&&m.text().includes('ERROR'))console.log(p.url(),m.text().slice(0,120))});
for(const route of routes){await p.goto('http://127.0.0.1:4376/'+(route==='home'?'':['explorer','forms'].includes(route)?'showcase/'+route:route),{waitUntil:'domcontentloaded'});
await p.locator('h1').first().waitFor({timeout:5000});await p.waitForTimeout(140);
const report=await p.evaluate(()=>[document.documentElement.scrollWidth,document.querySelectorAll('app-nav [ngxsmk-button]').length,document.querySelectorAll('app-nav [ngxsmk-link]').length]);if(report[0]>width||!report[1]||!report[2])console.log(route,report);
}console.log(routes.length,width+'px complete')}));
}finally{await b.close()}})().finally(()=>s.kill())
