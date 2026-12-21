const {chromium}=require("playwright"), {spawn}=require("child_process");
const server=spawn(process.execPath,['tools/scripts/serve-demo.mjs','4371'],{windowsHide:true});
(async()=>{let b=await chromium.launch({channel:'chrome'});try{
 const width=+process.argv[2],p=await b.newPage({viewport:{width,height:940},deviceScaleFactor:width>900?0.42:0.65,reducedMotion:'reduce'});
 await p.route('https://**',r=>r.abort());p.on('pageerror',e=>console.error(e.message));
 for(let name of process.argv.slice(3)){
 let route=name.replace('-dark','');
 await p.goto('http://localhost:4371/'+(route==='home'?'':['explorer','forms'].includes(route)?'showcase/'+route:route),{waitUntil:'domcontentloaded'});
 await p.waitForSelector('h1',{timeout:2400}).catch(()=>{});
 if(width<600)await p.evaluate(()=>document.documentElement.classList.add('dark'));
 await p.waitForTimeout(380);console.log(name,await p.evaluate(()=>[document.documentElement.scrollWidth,document.querySelector('h1')?.innerText,document.querySelector('#main-content')?.tagName,Array.from(document.querySelectorAll('demo-category-heading option')).filter(o=>o.value&&!document.getElementById(o.value)).length,document.querySelectorAll('showcase-example').length]));
 await p.screenshot({path:'C:/Users/sachi/.codex/visualizations/2026/12/15/01a278d3-3808-7740-a8dd-1133eeec66f1/'+name.replace('/','_')+width+'.png'});
 }
}finally{await b.close()}})().finally(()=>server.kill())
