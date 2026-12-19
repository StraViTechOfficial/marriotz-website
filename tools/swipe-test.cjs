// Trackpad test of Home "How a project runs" (hold-and-step), smooth scrolling on like the founder's Chrome.
// Run: LD_LIBRARY_PATH=/home/muqsit/.cache/pw-libs/x/usr/lib/x86_64-linux-gnu node tools/swipe-test.cjs <outDir>
// Expect: arrived at=0; one swipe +1; tiny swipe +1; 5.5 s wait +1; swipe up -1; "at last" 5; one more down leaves.
// Trackpad-like test of "How a project runs": arrive, one swipe = one stage, auto-advance, leave at the ends
const { chromium } = require("/home/muqsit/stravitech/offertag-full/offertag-website/web/node_modules/playwright");
const exe = "/home/muqsit/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell";
const out=process.argv[2];
(async()=>{const b=await chromium.launch({executablePath:exe,args:["--enable-smooth-scrolling"]});const p=await (await b.newContext({viewport:{width:1345,height:600}})).newPage();
p.on("pageerror",e=>console.log("PAGE ERROR",e.message));
await p.goto("http://localhost:8090/",{waitUntil:"load"});await p.waitForTimeout(1500);
const st=()=>p.evaluate(()=>{const s=document.querySelector("[data-build]");return `at=${s.dataset.at} top=${Math.round(s.getBoundingClientRect().top)} y=${Math.round(scrollY)} paused=${"paused" in s.dataset}`});
// one swipe: a burst that rises then decays (like a trackpad flick with momentum)
const swipe=async(dir=1,peak=40)=>{const seq=[6,14,26,peak,peak*.9,peak*.75,peak*.6,peak*.48,peak*.38,peak*.3,peak*.23,peak*.17,peak*.12,peak*.08,peak*.05,peak*.03,2,1];for(const d of seq){await p.mouse.wheel(0,dir*d);await p.waitForTimeout(16)}};
await p.mouse.move(700,300);
const top0=await p.evaluate(()=>document.querySelector("[data-build]").getBoundingClientRect().top+scrollY);
await p.evaluate(y=>scrollTo(0,y-500),top0);await p.waitForTimeout(400);
console.log("before",await st());
for(let i=0;i<12;i++){await swipe(1,70);await p.waitForTimeout(400);const a=await p.evaluate(()=>{const s=document.querySelector("[data-build]").getBoundingClientRect();return s.top<=74&&s.bottom>=innerHeight-2});if(a)break}  // scroll in until it holds
await p.waitForTimeout(400);console.log("arrived",await st());await p.waitForTimeout(1200);
await p.screenshot({path:out+"/a.png"});
await p.waitForTimeout(900);await swipe(1,40);await p.waitForTimeout(900);console.log("after 1 swipe",await st());
await swipe(1,8);await p.waitForTimeout(900);console.log("after tiny swipe",await st());await p.mouse.move(1100,300);
await p.waitForTimeout(2500);await p.screenshot({path:out+"/fill.png"});
await p.waitForTimeout(3000);console.log("after waiting 5.5s",await st());
await swipe(-1,40);await p.waitForTimeout(900);console.log("after 1 swipe up",await st());
for(let i=0;i<8;i++){const a=await p.evaluate(()=>document.querySelector("[data-build]").dataset.at);if(a==="5")break;await swipe(1,40);await p.waitForTimeout(900)}console.log("at last",await st());
await p.screenshot({path:out+"/end.png"});
await swipe(1,40);await p.waitForTimeout(900);console.log("one more down (should leave)",await st());
await b.close();})();
