import {EXPRESSION_RULES} from './expression-runtime-config.mjs';

// One elapsed-time clock for the active Ambient; no wall-clock timers or overlays.
export class AmbientBlink{
 constructor(resources={}, {config=EXPRESSION_RULES,random=Math.random}={}){
  this.resources=resources;this.config=config;this.random=random;this.waiters=[];this.cancel();
 }
 cancel(){this.playing=false;this.enabled=false;this.id=null;this.position=0;this.clock=0;this.elapsed=0;this.due=null;this.release();}
 release(){for(const resolve of this.waiters.splice(0))resolve();}
 get frames(){return this.resources[this.id]?.frames??[];}
 get frame(){return this.playing?this.frames[this.position]:null;}
 get remainingFrameMs(){return this.config.blinkFrameDurationMs-this.clock;}
 get debug(){
  if(!this.id)return 'Blink Timer Stopped';
  const name=this.id==='rest'?'Rest':'Idle';
  if(!this.frames.length)return `${name} Blink Resource Missing`;
  if(this.playing)return `${name} Blink ${this.position+1}/${this.frames.length}`;
  return this.enabled?`${name} Blink in ${Math.max(0,(this.due-this.elapsed)/1000).toFixed(1)}s`:'Blink Timer Stopped';
 }
 activate(id){this.cancel();this.id=id;if(!['idle','rest'].includes(id)||!this.frames.length)return;this.enabled=true;this.schedule();}
 schedule(){
  const min=this.config[this.id+'BlinkIntervalMin'],max=this.config[this.id+'BlinkIntervalMax'];
  this.elapsed=0;this.due=(min+this.random()*(max-min))*1000;
 }
 suspend(){this.enabled=false;this.due=null;}
 finish(){this.suspend();return this.playing?new Promise(resolve=>this.waiters.push(resolve)):Promise.resolve();}
 tickAmbient(ms,atFrameBoundary){
  if(!this.enabled||this.playing||!this.frames.length)return;
  this.elapsed+=ms;
  if(atFrameBoundary&&this.elapsed>=this.due){this.playing=true;this.position=0;this.clock=0;}
 }
 advance(ms){
  this.clock+=ms;
  while(this.playing&&this.clock>=this.config.blinkFrameDurationMs-1e-8){
   this.clock=Math.max(0,this.clock-this.config.blinkFrameDurationMs);
   if(++this.position===this.frames.length){this.playing=false;this.position=0;this.clock=0;if(this.enabled)this.schedule();this.release();}
  }
 }
}
