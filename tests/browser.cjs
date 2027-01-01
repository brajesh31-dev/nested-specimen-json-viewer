const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),http=require("node:http");
const {chromium}=require("playwright");
const root=path.resolve(__dirname,"../site"),prefix="/nested-specimen-json-viewer/";
const known=new Set(fs.readdirSync(root,{recursive:true}).filter(p=>fs.statSync(path.join(root,p)).isFile()));
const mime={".html":"text/html",".mjs":"text/javascript",".css":"text/css",".svg":"image/svg+xml"};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,"http://localhost");
  let file=u.pathname===prefix?"index.html":u.pathname.startsWith(prefix)?
    u.pathname.slice(prefix.length):"";
  const ok=known.has(file);if(!ok)file="404.html";
  res.writeHead(ok?200:404,{"Content-Type":mime[path.extname(file)]||"text/plain"});
  res.end(fs.readFileSync(path.join(root,file)));
});
async function journey(browser,url,width,motion){
  const ctx=await browser.newContext({viewport:{width,height:850},
    hasTouch:width<=390,reducedMotion:motion});
  const page=await ctx.newPage(),errors=[],outside=[];
  page.on("pageerror",e=>errors.push(e.message));
  await page.route("**/*",route=>{
    const req=route.request();
    if(req.url().startsWith(url)&&req.method()==="GET")return route.continue();
    outside.push(req.url());return route.abort();
  });
  const l=id=>page.locator("#"+id),eq=async(id,v)=>assert.equal(await l(id).textContent(),v);
  async function receipt(expected){
    await page.waitForFunction(v=>document.getElementById("receipt")?.textContent===v,expected);
    await eq("receipt",expected);
  }
  async function fit(){
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  }
  for(const route of ["","work.html","method.html","studio.html","privacy.html"]){
    assert.equal((await page.goto(url+route)).status(),200);await fit();
    for(const image of await page.locator("main img").all()){
      await image.evaluate(e=>e.decode());assert.ok(await image.evaluate(e=>e.naturalWidth>0));
    }
  }
  await page.goto(url+"bench.html");await receipt("8 nodes / depth 2");
  const node=p=>l("tree").locator("li[data-path="+JSON.stringify(p)+"]");
  assert.equal(await node("/plate/ink").getAttribute("data-type"),"string");
  assert.equal(await node("/plate/ink").isVisible(),false);
  const branch=node("/plate").locator(":scope > details > summary");
  await branch.focus();await page.keyboard.press("Enter");
  assert.equal(await node("/plate/ink").isVisible(),true);
  assert.ok((await node("/plate/ink").textContent()).includes('"violet"'));
  await l("path").fill("/plate/count");await l("path").focus();await page.keyboard.press("Enter");
  await eq("result","number · 3");
  await l("sample").selectOption("paths");await eq("status","Draft not applied");
  await receipt("8 nodes / depth 2");
  if(width<=390)await l("apply").tap();else await l("apply").click();
  await receipt("9 nodes / depth 3");
  await l("path").fill("/a~1b/~0edge");await l("find").click();await eq("result","null · null");
  await l("path").fill("//0");await l("find").click();await eq("result",'string · "zero"');
  await l("path").fill("/tiles/01");await l("find").click();await eq("result","Pointer not found");
  await l("sample").selectOption("malformed");await l("apply").click();await receipt("No tree");
  await eq("error","Invalid JSON text");assert.equal(await l("tree").locator("li").count(),0);
  await l("undo").click();await receipt("9 nodes / depth 3");
  await l("source").fill('{"title":"<tag>"}');await l("apply").click();await receipt("2 nodes / depth 1");
  await l("path").fill("/title");await l("find").click();await eq("result",'string · "<tag>"');
  assert.equal(await l("tree").locator("tag").count(),0);
  await l("source").fill("[".repeat(13)+"0"+"]".repeat(13));await l("apply").click();
  await receipt("No tree");await eq("error","Depth limit is 12");
  await l("source").fill(JSON.stringify(Array(256).fill(0)));await l("apply").click();
  await receipt("No tree");await eq("error","Node limit is 256");
  await l("reset").click();await receipt("8 nodes / depth 2");await fit();
  await page.goto(url+"work.html");await page.locator('a[href="bench.html?sample=scalars"]').click();
  await page.waitForURL(url+"bench.html?sample=scalars");await receipt("8 nodes / depth 1");
  await node("/1").waitFor({state:"attached"});assert.equal(await node("/1").getAttribute("data-type"),"boolean");
  await fit();assert.equal((await page.goto(url+"missing")).status(),404);await fit();
  assert.deepEqual(errors,[]);assert.deepEqual(outside,[]);await ctx.close();
}
(async()=>{
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,
    args:["--no-sandbox"]});
  try{const url="http://127.0.0.1:"+server.address().port+prefix;
    for(const width of [320,390,768,1280])for(const motion of ["reduce","no-preference"])
      await journey(browser,url,width,motion);
    console.log("Eight local JSON tree journeys passed");
  }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
