import {ExpressionPlayer} from './player.mjs';
// Preserve every remaining frame, but bound the silent tail to one second.
export const MAX_TAIL_MS = 1000;
export function tailFrameInterval(player) {
 const copy = new ExpressionPlayer(player.config, player.idle);
 Object.assign(copy, {frame: player.frame, phase: player.phase, ended: true});
 let ticks = 0;
 while (copy.phase !== 'Neutral') {
  if (copy.idle && copy.frame === copy.config.loopEnd) copy.reset();
  else copy.tick();
  ticks++;
 }
 return Math.min(250, MAX_TAIL_MS / Math.max(1, ticks));
}
export class AudioExpressionSession {
 constructor(manifest,{onFrame,onStatus,onResume,onComplete=()=>{}}){Object.assign(this,{manifest,onFrame,onStatus,onResume,onComplete});this.token=0;this.audios=[];this.urls=[];}
 stop(){this.token++;this.abort?.abort();clearInterval(this.timer);this.timer=null;for(const a of this.audios){a.pause();a.removeAttribute('src');a.load();}this.audios=[];for(const u of this.urls)URL.revokeObjectURL(u);this.urls=[];this.onResume(null);if(this.player){this.player.reset();this.draw();}}
 draw(){this.onFrame({expression:this.expression,frame:this.player.frame,phase:this.player.phase,src:this.manifest[this.expression].frames[this.player.frame-1]});}
 async playSequence(sources,expression,{sync=true}={}){
  this.stop();const token=this.token;this.expression=expression;this.player=new ExpressionPlayer(this.manifest[expression],expression==='idle');this.draw();this.abort=new AbortController();this.onStatus('正在加载音频…');let started=false,ended=false;
  try{
   const blobs=await Promise.all(sources.map(async source=>{const r=await fetch(source,{signal:this.abort.signal});if(!r.ok)throw new Error(`音频加载失败 (${r.status})`);return r.blob();}));
   if(token!==this.token)return;
   this.urls=blobs.map(b=>URL.createObjectURL(b));this.audios=this.urls.map(url=>{const a=new Audio(url);a.preload='auto';return a;});
   const startAudio=async index=>{if(token!==this.token)return;try{await this.audios[index].play();}catch(e){if(token!==this.token)return;if(e.name==='NotAllowedError'){this.onStatus('点击继续播放音频');this.onResume(()=>startAudio(index));}else{this.stop();this.onStatus(`播放失败：${e.message}`);}}};
   for(const [index,a] of this.audios.entries()){
    a.addEventListener('playing',()=>{if(token!==this.token)return;this.onResume(null);this.onStatus(`正在播放 ${index+1} / ${this.audios.length}`);
     if(sync&&!started){started=true;this.player.start();this.draw();this.advanceFrame=()=>{
      if(expression==='idle'&&ended&&this.player.frame===this.manifest.idle.loopEnd)this.player.reset();else this.player.tick();this.draw();
      if(this.player.phase==='Neutral'){this.stop();this.onStatus('播放完成');this.onComplete();}
     };this.timer=setInterval(this.advanceFrame,250);}
    });
    a.addEventListener('ended',()=>{if(token!==this.token)return;if(index<this.audios.length-1){void startAudio(index+1);return;}ended=true;if(sync){this.player.endAudio();clearInterval(this.timer);this.timer=setInterval(this.advanceFrame,tailFrameInterval(this.player));this.onStatus('声音结束，表情自然收尾…');}else{this.stop();this.onStatus('播放完成');this.onComplete();}});
    a.addEventListener('error',()=>{if(token===this.token){this.stop();this.onStatus('音频无法解码，请检查 MP3。');}});
   }
   await startAudio(0);
  }catch(e){if(token===this.token){this.stop();this.onStatus(e.message);}}
 }
}
