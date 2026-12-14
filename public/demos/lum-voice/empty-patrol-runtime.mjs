import {EmptyPatrolScheduler} from './empty-patrol-scheduler.mjs';
export function setupEmptyPatrol({player,draw,reloadAndStart}){
 const $=id=>document.getElementById(id),scheduler=new EmptyPatrolScheduler(),audio=new Audio();let timer,disposed=false,pending=false,epoch=0,items=[],refreshAt=0,abort;
 const now=()=>performance.now()/1000;
 const log=message=>{const line=new Date().toLocaleTimeString()+' · '+message;$('patrol-runtime-status').textContent=line;const host=$('patrol-runtime-log');host.textContent=(line+'\n'+host.textContent).split('\n').slice(0,60).join('\n');};
 function stop(message='已停止巡游',{preserveAmbient=false}={}){epoch++;abort?.abort();scheduler.stop();scheduler.current=null;audio.pause();audio.removeAttribute('src');audio.load();if(!preserveAmbient){player.speak(false);player.blink.cancel();player.ambientTarget=null;player.ambientActive=false;}draw();clearInterval(timer);log(message);}
 async function pool(){const r=await fetch('/api/empty-patrol-production-assets/playback-pool',{cache:'no-store',signal:abort.signal});if(!r.ok)throw Error('Pool HTTP '+r.status);const d=await r.json();return d.items.filter(r=>{const e=player.emotions.find(e=>e.id===r.lumExpression);return r.expressionCompatible!==false&&e&&e.loop&&!e.loopError&&!['rest','休息'].includes(e.id.toLowerCase());});}
 async function tick(){if(pending||!scheduler.running||scheduler.current)return;pending=true;const run=epoch;try{
  if(now()>=refreshAt){const latest=await pool();if(disposed||run!==epoch)return;items=latest;refreshAt=now()+2;}
  if(player.playing&&(!player.ambientActive||player.currentEmotion==='rest'))return; // Let the current emotion finish its loop/exit before starting another.
  const row=scheduler.next(now(),items);if(!row)return;
  audio.src=row.audioFile;audio.load();await player.finishBlink();if(disposed||run!==epoch)return;await audio.play();if(disposed||run!==epoch){audio.pause();return;}
 }catch(e){if(run===epoch&&!disposed)stop('播放停止：'+e.message);}finally{pending=false;}}
 audio.onplaying=()=>{if(!scheduler.running||!scheduler.current){audio.pause();return;}player.select(scheduler.current.lumExpression);player.speak(true);draw();log('播放 '+scheduler.current.assetId+' · '+scheduler.current.scene+' · '+scheduler.current.text);};
 audio.onended=()=>{if(!scheduler.current)return;const row=scheduler.current;scheduler.ended(now());player.speak(false);draw();log('结束 '+row.assetId+' · 下一条普通内容等待 '+Math.round(scheduler.normalDue-now())+' 秒');};
 audio.onerror=()=>{if(scheduler.running)stop('音频加载失败，已停止；请检查 MP3');};
 async function start(){const leavingRest=player.ambientActive&&player.currentEmotion==='rest';stop('已停止巡游',{preserveAmbient:leavingRest});abort=new AbortController();scheduler.start(now());if(leavingRest){player.ambientActive=true;player.transitionAmbient('idle');}else player.setAmbient('idle');refreshAt=0;log('连续巡游已开始（已保存 MP3）');timer=setInterval(tick,200);await tick();}
 $('patrol-runtime-start').onclick=reloadAndStart;$('patrol-runtime-stop').onclick=()=>stop();
 const occupied=()=>stop('已进入用车状态，Empty Patrol 已停止');$('patrol-runtime-occupied').onclick=occupied;
 window.addEventListener('lum:vehicle-in-use',occupied);
 const parked=()=>{if(scheduler.current&&!audio.paused){scheduler.stop();clearInterval(timer);player.ambientTarget='rest';log('停车，当前语音结束后进入 Rest');}else if(player.ambientActive){stop('已停车，当前动画结束后使用 Rest',{preserveAmbient:true});player.transitionAmbient('rest');}else{stop('已停车，使用 Rest');player.setAmbient('rest');}draw();};
 $('patrol-runtime-park').onclick=parked;
 const patrol=()=>{player.transitionAmbient('idle');draw();};
 window.addEventListener('lum:vehicle-parked',parked);
 window.addEventListener('lum:vehicle-empty-patrol',patrol);
 const interrupt=e=>{if(!scheduler.running)return;if(e.target.closest('#patrol-runtime'))return;if(e.target.closest('button,select,input,textarea'))stop('手动操作，连续巡游已停止');};
 document.addEventListener('click',interrupt,true);
 return {start,dispose(){disposed=true;stop();document.removeEventListener('click',interrupt,true);window.removeEventListener('lum:vehicle-in-use',occupied);window.removeEventListener('lum:vehicle-parked',parked);window.removeEventListener('lum:vehicle-empty-patrol',patrol);}};
}
