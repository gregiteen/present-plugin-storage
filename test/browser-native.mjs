// Isolated browser fixture against the actual installed native scope bridge.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {homeSummary} from '../cli.mjs';
const [core,home]=process.argv.slice(2);
if(!core||!home)throw Error('Supply existing Core and Present Home checkouts');
const {chromium}=createRequire(join(resolve(core),'package.json'))('playwright');
const {validateOperation}=await import(pathToFileURL(join(resolve(home),'scoped-bridge.mjs')));
const manifest=JSON.parse(await readFile(new URL('../plugin.json',import.meta.url),'utf8'));
const plugin={valid:true,id:'storage',manifest};
const allowed=manifest.native_home_reads;
for (const cmd of manifest.cli.subcommands) if(cmd.name!=='home-summary') assert.throws(()=>validateOperation(plugin,cmd.name,[]));
assert.throws(()=>validateOperation(plugin,'home-summary',['--account','private-fixture']));
assert.throws(()=>validateOperation(plugin,'home-summary',['/private/fixture']));
const sources={'/home.js':await readFile(new URL('../ui/home.js',import.meta.url),'utf8'),'/bridge.js':await readFile(join(resolve(home),'ui/scoped-host.js'),'utf8')};
const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage({viewport:{width:390,height:844}});const calls=[];
 let seq=0,first=true,resolveOld;
 await page.exposeFunction('scopedRequest',async(path,init)=>{
  const body=init.body;
  if(path==='/api/present-home/scope'){seq++;return {scopeKey:String(seq),scope:{node:{name:'Fixture'},workspace:{id:'workspace'},account:'private-fixture'}};}
  assert.equal(path,'/api/present-home/plugin-read');assert.equal(body.plugin,'storage');
  assert.ok(allowed.includes(body.operation));validateOperation(plugin,body.operation,body.args);
  calls.push(body);const key=String(seq);
  if(first){first=false;await new Promise(r=>resolveOld=r);}
  const result=homeSummary({timestamp:new Date().toISOString(),disk:{total:100000000000,free:key==='1'?10000000000:30000000000,path:'/private/fixture'}});
  return {scopeKey:key,result};
 });
 await page.route('https://storage-fixture.test/**',route=>{
  const path=new URL(route.request().url()).pathname;
  if(path in sources)return route.fulfill({contentType:'text/javascript',body:sources[path]});
  return route.fulfill({contentType:'text/html',body:`<!doctype html><meta name=viewport content="width=device-width,initial-scale=1"><tr-storage-home></tr-storage-home><script type=module>import './home.js';import {createScopedHost} from './bridge.js';window.h=createScopedHost({pluginId:'storage',selection:{node:'one'},request:window.scopedRequest,surface:{getTheme:()=>({darkMode:true})}});document.querySelector('tr-storage-home').host=h;window.ready=true;</script>`});
 });
 await page.goto('https://storage-fixture.test/');await page.waitForFunction(()=>window.ready);
 assert.equal(calls.length,0);
 await page.evaluate(()=>h.resolve());await page.waitForFunction(()=>document.querySelector('tr-storage-home')._nativeBusy);
 await page.evaluate(()=>h.select({node:'two'}));
 await page.getByText('30.00 GB',{exact:true}).waitFor();resolveOld();
 await page.waitForTimeout(50);
 assert.equal(await page.getByText('10.00 GB',{exact:true}).count(),0);
 assert.equal(await page.locator('tr-storage-home').getAttribute('data-theme'),'dark');
 assert.equal(await page.getByRole('textbox').count(),0);
 await page.getByRole('button',{name:'Refresh capacity'}).click();
 await page.getByText('30.00 GB',{exact:true}).waitFor();
 for(const width of [390,1440]){
  await page.setViewportSize({width,height:844});
  assert.ok(await page.locator('tr-storage-home').evaluate(e=>e.scrollWidth<=e.clientWidth+2));
 }
 assert.ok(calls.every(c=>c.operation==='home-summary'&&c.args.length===0&&c.scope.node));
 assert.ok(!(await page.locator('tr-storage-home').evaluate(e=>e.shadowRoot.textContent)).includes('/private/fixture'));
 console.log(JSON.stringify({ok:true,viewports:[390,1440],actualScopedHost:true,actualValidator:true,syntheticOwnerResponses:true,staleScopeDiscarded:true,operations:allowed,calls:calls.length}));
} finally{await browser.close()}
