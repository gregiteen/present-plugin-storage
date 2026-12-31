import test from 'node:test';
import assert from 'node:assert/strict';
import {homeSummary} from '../cli.mjs';
globalThis.HTMLElement=class{};
globalThis.customElements={get:()=>undefined,define:()=>{}};
const {StorageHome}=await import('../ui/home.js');
const now=Date.now();
test('summary projects only exact safe local capacity fields, refuses stale or invalid samples',()=>{
 const d=homeSummary({timestamp:new Date(now).toISOString(),disk:{total:1000,free:250,path:'/private/fixture'},accounts:['secret']},now);
 assert.deepEqual(d,{schemaVersion:1,coverage:'selected-node-capacity-only',state:'observed',observedAt:new Date(now).toISOString(),totalBytes:1000,availableBytes:250,usedBytes:750,restoreVerified:false});
 for(const sample of [null,{timestamp:new Date(now-180000).toISOString(),disk:{total:1000,free:250}},{timestamp:new Date(now).toISOString(),disk:{total:100,free:200}}])assert.equal(homeSummary(sample,now).state,'unavailable');
});
test('native Home waits for ready, invalidates in-flight result on scope changes, denies broad reads',async()=>{
 const home=new StorageHome(),calls=[];let resolve,scope={status:'resolving',key:'one'},listener;
 const host={get scope(){return scope},onScopeChange(fn){listener=fn;return()=>{listener=null}},run(op,args){calls.push([op,args]);return new Promise(r=>resolve=r)}};
 home.host=host;await home.refreshScoped();assert.equal(calls.length,0);
 scope={status:'ready',key:'one'};listener();const pending=home.refreshScoped();assert.equal(calls.length,1);
 for(const command of ['inventory','mounts','drive-browse','drive-scan','cleanup-plan','backup-health'])await home.run(command);
 assert.equal(calls.length,1);
 scope={status:'ready',key:'two'};listener();resolve(homeSummary({timestamp:new Date(now).toISOString(),disk:{total:1000,free:250}},now));await pending;
 assert.equal(home._nativeData,null);
 const next=home.refreshScoped();resolve(homeSummary({timestamp:new Date(now).toISOString(),disk:{total:2000,free:500}},now));await next;
 assert.equal(home._nativeData.availableBytes,500);assert.ok(calls.every(([op])=>op==='home-summary'));
});
