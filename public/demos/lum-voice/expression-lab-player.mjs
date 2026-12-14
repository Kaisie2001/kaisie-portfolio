import {SpeakingAnimation,animationFor} from './speaking-animation.mjs';
import {AmbientBlink} from './ambient-blink.mjs';
export const FRAME_DURATION=250;
export const isSilentEmotion=id=>['rest','休息'].includes(id.split('/').at(-1).toLowerCase());
export function speakingIssue(emotion,mouth,{speakingOverlay=!!mouth}={}){
 if(isSilentEmotion(emotion.id))return 'Rest 状态不讲话';
 if(speakingOverlay&&!mouth?.frames?.length)return '公共 Speaking mouth 素材未找到';
 if(speakingOverlay&&!animationFor(mouth))return '公共 Speaking mouth 动画规则未定义';
 if(emotion.loopError)return `${emotion.id}: ${emotion.loopFile?'Loop file detected but parse failed':'Loop file not detected'}\n${emotion.loopPath??emotion.loopSearchPath??''}\nReason: ${emotion.loopError}`;
 if(!emotion.loop)return `${emotion.id}: manifest 未提供 loop metadata，请检查服务版本并重启 Node 服务`;
 return '';
}
export class LabPlayer{
 constructor(emotions,speaking,{speakingOverlay=!!speaking}={}){Object.assign(this,{emotions,speaking,speakingOverlay,currentEmotion:emotions[0].id,emotionFrameIndex:0,speakingFrameIndex:0,isSpeaking:false,playing:false,loop:true,speed:1,time:0,emotionClock:0,speakingClock:0,speechRemaining:null,speechLifecycle:false});this.blink=new AmbientBlink();this.speechAnimation=new SpeakingAnimation(animationFor(speaking));this.startEmotion();}
 configureBlink(resources,options){this.blink.cancel();this.blink=new AmbientBlink(resources,options);}
 get displayFrame(){return this.blink.frame??this.emotion.frames[this.emotionFrameIndex];}
 finishBlink(){return this.blink.finish();}
 get emotion(){return this.emotions.find(e=>e.id===this.currentEmotion);}
 get canSpeak(){return !speakingIssue(this.emotion,this.speaking,{speakingOverlay:this.speakingOverlay});}
 get speakingVisible(){return this.speakingOverlay&&this.isSpeaking&&this.speechAnimation.phase!=='OFF';}
 get emotionSequence(){const {loop,frames}=this.emotion;if(!loop)return [];return Array.from({length:loop.end-loop.start+1},(_,i)=>loop.start-1+i);}
 startEmotion(){this.emotionFrameIndex=0;this.emotionClock=0;this.time=0;this.emotionPhase=this.emotion.loop?.start===1?'loop':'entry';}
 select(id){id=String(id).toLowerCase();if(!this.emotions.some(e=>e.id===id))return;this.blink.cancel();this.ambientActive=false;this.currentEmotion=id;if(!this.canSpeak)this.clearMouth();this.speechLifecycle=this.isSpeaking;this.startEmotion();}
 clearMouth(){this.isSpeaking=false;this.speechAnimation.reset();this.speakingFrameIndex=0;this.speakingClock=0;this.speechRemaining=null;}
 setAmbient(id='idle'){
  if(!this.emotions.some(e=>e.id===id))return;
  this.clearMouth();this.select(id);this.ambientTarget=id;this.ambientActive=true;this.speechLifecycle=false;this.loop=true;this.playing=true;this.blink.activate(id);
 }
 transitionAmbient(id){
  this.ambientTarget=id;
  if(!this.ambientActive){if(!this.playing)this.setAmbient(id);return;}
  if(this.currentEmotion!==id){this.blink.suspend();this.loop=false;}
 }
 resetSpeaking(){this.clearMouth();}
 speak(on,duration=null){
  if(!on){this.clearMouth();return;}
  if(!this.canSpeak){this.clearMouth();return;}
  this.blink.cancel();this.ambientActive=false;
  if(!this.isSpeaking){this.speechLifecycle=true;this.startEmotion();this.speechAnimation.reset();if(this.speakingOverlay)this.speechAnimation.start();this.speakingClock=0;}
  this.isSpeaking=true;this.playing=true;this.speechRemaining=duration;this.speakingFrameIndex=this.speechAnimation.frame;
 }
 simulate(ms){this.speak(true,ms);}
 replay(){this.startEmotion();this.speechLifecycle=this.isSpeaking;if(this.isSpeaking){this.speechAnimation.reset();if(this.speakingOverlay)this.speechAnimation.start();this.speakingFrameIndex=this.speechAnimation.frame;this.speakingClock=0;}this.playing=true;}
 tickEmotion(){
  if(this.emotionPhase==='finished')return;
  const {loop,frames}=this.emotion;
  if(loop&&this.emotionPhase==='loop'&&this.emotionFrameIndex===loop.end-1){
   const repeat=this.speechLifecycle?this.isSpeaking:this.loop;
   if(repeat){this.emotionFrameIndex=loop.start-1;return;}
   if(loop.end<frames.length){this.emotionFrameIndex=loop.end;this.emotionPhase='exit';return;}
   this.emotionPhase='finished';this.playing=false;return;
  }
  if(this.emotionFrameIndex+1<frames.length){this.emotionFrameIndex++;if(loop&&this.emotionFrameIndex===loop.start-1)this.emotionPhase='loop';}
  else{this.emotionPhase='finished';this.playing=false;}
 }
 step(delta){if(this.playing)return;this.emotionFrameIndex=(this.emotionFrameIndex+delta+this.emotion.frames.length)%this.emotion.frames.length;const l=this.emotion.loop;this.emotionPhase=!l||this.emotionFrameIndex<l.start-1?'entry':this.emotionFrameIndex<l.end?'loop':'exit';if(this.speakingVisible){this.speechAnimation.step(delta);this.speakingFrameIndex=this.speechAnimation.frame;}this.emotionClock=0;this.speakingClock=0;}
 advance(ms){
  let remaining=ms;
  while(remaining>1e-8){
   if(!this.playing){this.advanceBase(remaining);break;}
   const blinking=this.blink.playing;
   const boundary=blinking?this.blink.remainingFrameMs:(FRAME_DURATION-this.emotionClock)/this.speed;
   const step=Math.min(remaining,boundary,this.speechRemaining??Infinity);
   if(step<=1e-8){if(this.speechRemaining!==null&&this.speechRemaining<=1e-8)this.speak(false);else this.emotionClock=0;continue;}
   const eligible=this.ambientActive&&this.emotionPhase==='loop'&&!this.isSpeaking&&!this.speechLifecycle;
   if(blinking){this.time+=step;this.blink.advance(step);}else{
    this.advanceBase(step);
    if(eligible&&this.ambientActive&&this.emotionPhase==='loop'&&!this.isSpeaking)this.blink.tickAmbient(step,this.emotionClock<1e-8);
   }
   remaining-=step;
  }
 }
 advanceBase(ms){
  if(this.playing){this.time+=ms*this.speed;this.emotionClock+=ms*this.speed;
   while(this.emotionClock>=FRAME_DURATION-1e-8){this.emotionClock=Math.max(0,this.emotionClock-FRAME_DURATION);this.tickEmotion();if(!this.playing){if(this.ambientTarget)this.setAmbient(this.ambientTarget);break;}}
   if(this.speakingVisible){this.speakingClock+=ms*this.speed;while(this.speakingClock>=FRAME_DURATION){this.speakingClock-=FRAME_DURATION;this.speechAnimation.tick();this.speakingFrameIndex=this.speechAnimation.frame;}}
  }
  if(this.speechRemaining!==null){this.speechRemaining-=ms;if(this.speechRemaining<=0)this.speak(false);}
 }
}
