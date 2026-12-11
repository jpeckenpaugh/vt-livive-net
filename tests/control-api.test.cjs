const test=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const source=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');

function loadGame(){
 const noop=()=>{},drawing=new Proxy({createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(target,key)=>target[key]??noop});
 const elements=new Map(),get=id=>{if(!elements.has(id))elements.set(id,{value:'',hidden:false,style:{},options:[],setAttribute:noop,addEventListener:noop,getContext:()=>drawing});return elements.get(id)};
 const listeners={},events=[];
 class CustomEvent{constructor(type,options={}){this.type=type;this.detail=options.detail}}
 const context=vm.createContext({
  localStorage:{getItem:()=>null,setItem:noop},
  document:{querySelector:get,body:{classList:{add:noop}}},
  innerWidth:1000,innerHeight:800,devicePixelRatio:1,
  addEventListener:(type,handler)=>{if(type.includes(':event'))return;(listeners[type]??=[]).push(handler)},
  dispatchEvent:event=>{events.push(event);return true},
  CustomEvent,
  requestAnimationFrame:noop,console
 });
 vm.runInContext(source('economy.js'),context);vm.runInContext(source('game.js'),context);
 return {run:code=>vm.runInContext(code,context),events,fire:(type,event={})=>(listeners[type]||[]).forEach(handler=>handler(event))};
}

test('permanent control API exposes version, state, and demo controls',()=>{
 const {run}=loadGame();
 assert.equal(run('vacuumTown.version'),1);
 for(const name of ['getState','startDemo','stopDemo','restart'])assert.equal(run(`typeof vacuumTown.control.${name}`),'function');
 const state=run('vacuumTown.control.getState()');
 assert.equal(state.state,'ready');assert.equal(state.demo,false);
 assert.equal(typeof state.hole.r,'number');assert.equal(state.hole.nodeType,undefined);
});

test('startDemo begins a round and the bot moves toward a snack',()=>{
 const {run}=loadGame();
 run('vacuumTown.control.startDemo()');
 assert.equal(run('vacuumTown.control.getState().state'),'playing');
 assert.equal(run('vacuumTown.control.getState().demo'),true);
 run("objects=[{x:hole.x+220,y:hole.y,r:7,type:'bush',color:'#789'}];demoTarget=null;last=1000;frame(1020)");
 assert.ok(run('hole.x')>920,'demo should move the hole toward the target');
});

test('stopDemo and real user key input restore player control',()=>{
 const {run,fire}=loadGame();
 run('vacuumTown.control.startDemo()');
 run('vacuumTown.control.stopDemo()');
 assert.equal(run('vacuumTown.control.getState().demo'),false);
 run('vacuumTown.control.startDemo()');
 fire('keydown',{key:'ArrowRight',preventDefault(){}});
 assert.equal(run('vacuumTown.control.getState().demo'),false);
});

test('round end dispatches a versioned CustomEvent with score details',()=>{
 const {run,events}=loadGame();
 run('vacuumTown.control.startDemo();score=240;eaten=4;remaining=0;finish()');
 const event=events.filter(item=>item.type==='vacuumTown:event').pop();
 assert.ok(event,'expected a vacuumTown:event');
 assert.equal(event.detail.v,1);
 assert.equal(event.detail.type,'win');
 assert.equal(event.detail.score,240);
 assert.equal(event.detail.label,'round-complete');
 assert.equal(run('vacuumTown.control.getState().demo'),false);
});
