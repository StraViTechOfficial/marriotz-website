// node elec.cjs outDir cols shots name=url...   hard limit per site, no cookies banners
const { chromium } = require("/home/muqsit/stravitech/offertag-full/offertag-website/web/node_modules/playwright");const s=require("/home/muqsit/stravitech/marriotz-website/node_modules/sharp");
const exe="/home/muqsit/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell";
const [,,out,C,N,...a]=process.argv;const cols=+C,max=+N;
const one=async(b,n,u)=>{const c=await b.newContext({viewport:{width:1345,height:700}});const p=await c.newPage();const cells=[];let note="";
 const work=(async()=>{const r=await p.goto(u,{waitUntil:"domcontentloaded",timeout:25000});note=r.status()+" "+await p.title();await p.waitForTimeout(4500);
 await p.evaluate(()=>{for(const e of document.querySelectorAll("button,a")){if(/^(accept( all)?( cookies)?|allow all( cookies)?|accept & close|i agree|got it|ok|okay|reject all|agree)$/i.test((e.innerText||"").trim())&&e.getClientRects().length){e.click();break}}}).catch(()=>{});await p.waitForTimeout(800);
 await p.addStyleTag({content:"[id*=cookie i],[class*=cookie i],[id*=onetrust],[id*=Cybot],[class*=cky-],[class*=consent i]{display:none!important}"}).catch(()=>{});
 const H=await p.evaluate(()=>document.documentElement.scrollHeight);note+=" h"+H;const st=Math.max(630,(H-700)/(max-1));
 for(let i=0;i<max&&(i==0||i*st<H-200);i++){cells.push(await s(await p.screenshot({timeout:9000})).resize(640,333).toBuffer());await p.mouse.move(670,350);for(let k=0;k<4;k++){await p.mouse.wheel(0,st/4);await p.waitForTimeout(220)}await p.waitForTimeout(700)}})();
 work.catch(()=>{});await Promise.race([work.catch(e=>note+=" ERR "+String(e).slice(0,70)),new Promise(r=>setTimeout(r,75000))]);
 if(cells.length)await s({create:{width:cols*646,height:Math.ceil(cells.length/cols)*339,channels:3,background:"#f0f"}}).composite(cells.map((input,i)=>({input,left:(i%cols)*646,top:Math.floor(i/cols)*339}))).jpeg({quality:80}).toFile(`${out}/${n}.jpg`);
 console.log(n,cells.length,note)};
(async()=>{const b=await chromium.launch({executablePath:exe});const q=a.map(x=>[x.slice(0,x.indexOf("=")),x.slice(x.indexOf("=")+1)]);
await Promise.all([0,1,2,3].map(async()=>{while(q.length){const [n,u]=q.shift();await one(b,n,u).catch(e=>console.log(n,"FAIL",String(e).slice(0,80)))}}));process.exit(0)})()
