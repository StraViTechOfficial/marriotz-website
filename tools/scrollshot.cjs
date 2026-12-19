// Full-page screenshot after scrolling top to bottom (fires once-on-scroll reveals). Use: LD_LIBRARY_PATH=... node tools/scrollshot.cjs <url> <out.png> <w> <h>
const { chromium } = require('/home/muqsit/stravitech/offertag-full/offertag-website/web/node_modules/playwright');
const [url, out, W, H] = process.argv.slice(2);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:+W,height:+H}});
await p.goto(url,{waitUntil:'networkidle'});
const h=await p.evaluate(()=>document.body.scrollHeight);
for(let y=0;y<h;y+=300){await p.evaluate(y=>scrollTo(0,y),y);await p.waitForTimeout(120);}
await p.waitForTimeout(1500);await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(800);
await p.screenshot({path:out,fullPage:true});
const ov=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);console.log('overflow',ov);await b.close();})();
