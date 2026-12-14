import {LabPlayer,FRAME_DURATION} from './expression-lab-player.mjs';

export function selectSmokeAssets(pool,manifest){
 return manifest.groups.filter(g=>g.role==='expression').flatMap(group=>{
  const candidates=new Set(),rows=[];
  for(const row of [...pool.items].sort((a,b)=>a.assetId.localeCompare(b.assetId,'en',{numeric:true}))){
   if(String(row.lumExpression).toLowerCase()!==group.id||row.eligibleForPlayback!==true||row.expressionCompatible!==true||row.needsCandidateBinding||row.needsRegenerate||row.staleAudio||!row.candidateId||candidates.has(row.candidateId))continue;
   candidates.add(row.candidateId);rows.push(row);if(rows.length===2)break;
  }
  if(rows.length!==2)throw Error(`${group.name} 不足两条不同 Candidate 的可播放资产`);
  return rows;
 });
}

// Local smoke-test transport only: Entry completes before MP3 play is requested.
// Real audio events control Speaking and Exit; saved duration is display-only.
export class SmokePlayer{
 constructor(manifest,audio,{changed=()=>{},random=Math.random}={}){
  this.player=new LabPlayer(manifest.groups.filter(g=>g.kind==='emotion'),undefined,{speakingOverlay:false});
  this.player.configureBlink(manifest.blinks,{random});this.ambientId=null;this.pendingAsset=null;
  this.audio=audio;this.changed=changed;this.run=0;this.state='STOPPED';this.error='';
 }
 stop(){
  this.run++;this.audio.onplaying=null;this.audio.onended=null;this.audio.onerror=null;
  this.audio.pause();this.audio.removeAttribute('src');this.audio.load();
  this.pendingAsset=null;this.ambientId=null;this.player.blink.cancel();
  this.player.ambientTarget=null;this.player.ambientActive=false;this.player.clearMouth();this.player.playing=false;
  this.state='STOPPED';this.error='';this.changed();
 }
 select(asset){this.stop();this.asset=asset;this.player.select(asset.lumExpression);this.changed();}
 play(asset=this.asset){
  if(!asset)return;
  if(this.player.ambientActive&&(this.player.blink.playing||(this.player.currentEmotion==='rest'&&this.player.emotionPhase!=='finished'))){this.pendingAsset=asset;this.player.blink.suspend();if(this.player.currentEmotion==='rest'){this.player.loop=false;this.player.ambientTarget=null;}this.state='FINISHING_BLINK';this.changed();return;}
  const resume=this.ambientId;this.select(asset);this.ambientId=resume;const run=this.run,p=this.player,a=this.audio;
  if(!p.canSpeak){this.error='表情 Loop 资源不可用';this.state='ERROR';this.changed();return;}
  a.onplaying=()=>{
   if(run!==this.run||!['WAITING_AUDIO','PLAYING'].includes(this.state))return;
   if(this.state==='PLAYING')return;
   p.speechLifecycle=true;p.isSpeaking=true;p.speakingFrameIndex=p.speechAnimation.frame;p.speakingClock=0;
   this.state='PLAYING';this.changed();
  };
  a.onended=()=>{if(run!==this.run||this.state!=='PLAYING')return;p.speak(false);p.speechLifecycle=true;this.state='EXIT';this.changed();};
  a.onerror=()=>{if(run===this.run)this.fail('MP3 加载或解码失败');};
  a.src=asset.audioFile;a.load();p.speechLifecycle=false;p.loop=true;p.playing=true;this.state='ENTRY';this.changed();
 }
 fail(message){this.stop();this.error=message;this.state='ERROR';this.changed();}
 ambient(id){
  if(this.player.ambientActive&&this.player.currentEmotion!==id){this.ambientId=id;this.player.transitionAmbient(id);this.changed();return;}
  this.stop();this.ambientId=id;this.player.setAmbient(id);this.state=id==='rest'?'PARKED_EMPTY':'EMPTY_PATROL_SILENT';this.changed();
 }
 advance(ms){
  let remaining=ms;
  while(remaining>0&&this.player.playing){
   const p=this.player,step=Math.min(remaining,p.blink.playing?p.blink.remainingFrameMs:FRAME_DURATION-p.emotionClock);
   p.advance(step);remaining-=step;
   if(this.pendingAsset&&!p.blink.playing&&(p.currentEmotion!=='rest'||p.emotionPhase==='finished')){const asset=this.pendingAsset;this.pendingAsset=null;this.play(asset);}
   if(p.ambientActive&&!this.pendingAsset)this.state=p.currentEmotion==='rest'?'PARKED_EMPTY':'EMPTY_PATROL_SILENT';
   if(this.state==='ENTRY'&&p.emotionPhase==='loop'){
    this.state='WAITING_AUDIO';const run=this.run;
    try{Promise.resolve(this.audio.play()).catch(error=>{if(run===this.run)this.fail(`音频未能开始：${error.message}。请保持页面在前台，点击播放重试。`);});}
    catch(error){if(run===this.run)this.fail('音频未能开始：'+error.message);}
   }
   if(this.state==='EXIT'&&p.emotionPhase==='finished'){if(this.ambientId)this.ambient(this.ambientId);else this.state='FINISHED';}
  }
  this.changed();
 }
}
