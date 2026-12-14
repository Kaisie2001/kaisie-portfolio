export function animationFor(group){
 if(!group)return null;
 if(group.animation)return group.animation;
 if(!group.loop)return null;
 const {start,end}=group.loop;
 return {entry:Array.from({length:start-1},(_,i)=>i),loop:Array.from({length:end-start+1},(_,i)=>start-1+i),exit:Array.from({length:group.frames.length-end},(_,i)=>end+i)};
}
export class SpeakingAnimation{
 constructor(config){this.config=config;this.reset();}
 reset(){this.phase='OFF';this.position=0;this.requested=false;}
 get sequence(){return this.config?.[this.phase.toLowerCase()]??[];}
 get frame(){return this.sequence[this.position]??0;}
 enter(phase){this.phase=phase;this.position=0;}
 start(){if(!this.config)return;if(this.requested)return;this.requested=true;if(this.phase==='OFF')this.enter(this.config.entry.length?'ENTRY':'LOOP');}
 stop(){this.requested=false;}
 tick(){
  if(this.phase==='OFF')return;
  if(++this.position<this.sequence.length)return;
  if(this.phase==='ENTRY')this.enter('LOOP');
  else if(this.phase==='LOOP'){
   if(this.requested)this.enter('LOOP');
   else if(this.config.exit.length)this.enter('EXIT');else this.reset();
  }else if(this.requested)this.enter(this.config.entry.length?'ENTRY':'LOOP');else this.reset();
 }
 step(delta){if(this.sequence.length)this.position=(this.position+delta+this.sequence.length)%this.sequence.length;}
}
