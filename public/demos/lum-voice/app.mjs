import {ExpressionPlayer} from './player.mjs';
import {NEUTRAL_TEXT,voiceRequest} from './voice-config.mjs';
import {setupVoicePanel} from './voice-panel.mjs';
import {setupReferences} from './references.mjs';
const $=id=>document.getElementById(id);
let manifest,selected,player,timer,audio,objectURL,controller,version=0,source='local',references,getVoice;
let localAsset=null,apiAsset=null,activeTrial=null;
const history=[],images=new Map();
function message(text){$('status').textContent=text;}
function render(){ $('face').src=manifest[selected].frames[player.frame-1];$('expression').textContent=selected;$('frame').textContent=`${player.frame} / ${manifest[selected].frames.length}`;$('phase').textContent=player.phase; }
function cleanup(){
 version++;activeTrial=null;controller?.abort();controller=null;clearInterval(timer);timer=null;
 if(audio){audio.pause();audio.removeAttribute('src');audio.load();audio=null;}
 if(objectURL)URL.revokeObjectURL(objectURL);objectURL=null;$('stop').disabled=true;$('play').disabled=false;
}
function reset(text){cleanup();player?.reset();if(player)render();message(text);}
function finishTrial(){if(!activeTrial)return;history.unshift({...activeTrial,completedAt:new Date().toLocaleTimeString()});history.length=Math.min(10,history.length);activeTrial=null;$('history').replaceChildren();for(const item of history){const pre=document.createElement('pre');pre.textContent=JSON.stringify(item,null,2);$('history').append(pre);}}
function setPreview(name){selected=name;player=new ExpressionPlayer(manifest[name],name==='idle');const c=manifest[name];$('range').textContent=`${c.folder} · Loop ${c.loopStart}–${c.loopEnd} · 250ms / 帧`;render();}
function select(name,preserveText=false){
 reset('已就绪');setPreview(name);$('ref-expression').value=name;
 for(const b of $('expressions').children)b.setAttribute('aria-pressed',String(b.dataset.name===name));
 if(source==='api'&&!preserveText){$('text').value=manifest[name].text;references?.syncApiText($('text').value);}
}
// Both imported and API-generated audio use exactly this playback function.
export async function playExpressionWithAudio(asset,expression,{sync=true,trial=null}={}){
 reset('准备播放…');setPreview(expression);activeTrial=trial;
 const token=version;let ended=false;
 objectURL=asset.blob?URL.createObjectURL(asset.blob):null;
 const current=audio=new Audio(objectURL||asset.url);$('stop').disabled=false;
 current.addEventListener('playing',()=>{
  if(token!==version)return;
  if(sync&&!timer){player.start();render();timer=setInterval(()=>{
   // Idle has no Exit; return to Neutral only at its cycle boundary. Player remains unchanged.
   if(selected==='idle'&&ended&&player.frame===manifest.idle.loopEnd)player.reset();else player.tick();
   render();if(player.phase==='Neutral'){finishTrial();reset('播放完成 · Neutral / 第 1 帧');}
  },250);}
  message(sync?'声音播放中 · 表情联动':'仅播放声音');
 });
 current.addEventListener('ended',()=>{if(token!==version)return;ended=true;player.endAudio();if(!sync){finishTrial();reset('音频播放完成');}else message('音频结束 · 完成当前 Loop 后退出');});
 current.addEventListener('error',()=>{if(token===version)reset('音频无法读取或解码，请检查 MP3 文件。');});
 try{await current.play();}catch(error){
  if(token!==version)return;
  if(error.name!=='NotAllowedError'){reset(`播放失败：${error.message}`);return;}
  message('浏览器需要点击后播放。');const resume=document.createElement('button');resume.textContent='点击播放音频';$('status').append(resume);
  resume.onclick=async()=>{if(token!==version)return;try{await current.play();}catch(e){if(token===version)reset(`播放失败：${e.message}`);}};
 }
}
function changeSource(next){reset('已切换音频来源');source=next;$('local-panel').hidden=next!=='local';$('api-panel').hidden=next!=='api';$('source-local').setAttribute('aria-pressed',String(next==='local'));$('source-api').setAttribute('aria-pressed',String(next==='api'));$('play').textContent=next==='local'?'播放与表情联动':'生成并播放';references?.setSource(next,$('text').value);}
export async function loadLocal(file){
 if(!file)return;
 if(!/\.mp3$/i.test(file.name)||file.size===0||file.size>20*1024*1024){message('请选择不超过 20 MB 的 MP3 文件。');return;}
 reset('已载入 MP3，可直接试听；保存时才上传。');localAsset={blob:file,originalName:file.name,source:'local'};$('filename').textContent=file.name;references?.audioReplaced();
}
$('source-local').onclick=()=>changeSource('local');$('source-api').onclick=()=>changeSource('api');
$('audio-file').onchange=()=>loadLocal($('audio-file').files[0]);$('replace-audio').onclick=()=>$('audio-file').click();
$('drop-zone').onclick=()=>$('audio-file').click();$('drop-zone').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();$('audio-file').click();}};
$('drop-zone').ondragover=e=>{e.preventDefault();$('drop-zone').classList.add('dragging');};$('drop-zone').ondragleave=()=>$('drop-zone').classList.remove('dragging');
$('drop-zone').ondrop=e=>{e.preventDefault();$('drop-zone').classList.remove('dragging');loadLocal(e.dataTransfer.files[0]);};
$('stop').onclick=()=>reset('已停止');
$('text').oninput=()=>references?.syncApiText($('text').value);
$('neutral-text').onclick=()=>{if(source==='api')$('text').value=NEUTRAL_TEXT;$('ref-text').value=NEUTRAL_TEXT;};
$('play').onclick=async()=>{
 const expression=$('ref-expression').value;
 if(source==='local'){const asset=references.getSavedAsset()||localAsset;if(!asset){message('请先选择 MP3。');return;}return playExpressionWithAudio(asset,expression);}
 const text=$('text').value.trim();reset('正在生成语音…');
 if(!text){if(expression==='idle'||expression==='rest'){setPreview(expression);player.start();if(expression==='rest')player.endAudio();render();$('stop').disabled=false;timer=setInterval(()=>{player.tick();render();if(player.phase==='Neutral')reset('无声预览完成');},250);return;}message('请输入台词。');return;}
 $('play').disabled=true;controller=new AbortController();const token=version;const settings=getVoice();
 try{
  const response=await fetch('/tts',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text,...voiceRequest(settings.voice)}),signal:controller.signal});
  if(!response.ok){const e=await response.json();throw new Error(`${e.error||'TTS 失败'} ${e.upstream_code||''}`);}
  if(!response.headers.get('Content-Type')?.startsWith('audio/mpeg'))throw new Error('接口未返回 MP3');
  const blob=await response.blob();if(token!==version)return;
  const actual=response.headers.get('X-Lum-Voice');if(!actual)throw new Error('请重启 Node 服务以使用当前版本');
  apiAsset={blob,originalName:`lum-api-${Date.now()}.mp3`,source:'api',text,actualRequest:JSON.parse(actual)};
  references.audioReplaced();references.syncApiText(text);
  await playExpressionWithAudio(apiAsset,expression,{trial:{expression,voicePreset:settings.preset,manuallyAdjusted:settings.edited,text,...settings.voice,actualRequest:apiAsset.actualRequest}});
 }catch(e){if(token===version)reset(`失败：${e.message}`);}
};
try{
 const response=await fetch('/demos/lum-voice/expressions.json');if(!response.ok)throw new Error('无法加载表情清单');manifest=await response.json();
 await Promise.all(Object.values(manifest).flatMap(c=>c.frames).map(src=>new Promise((resolve,reject)=>{const image=new Image();images.set(src,image);image.onload=resolve;image.onerror=()=>reject(new Error(`缺少表情资源：${src}`));image.src=src;})));
 for(const name of Object.keys(manifest)){const b=document.createElement('button');b.textContent=name;b.dataset.name=name;b.onclick=()=>select(name,true);$('expressions').append(b);}
 getVoice=setupVoicePanel(select);
 references=setupReferences({manifest,select,play:playExpressionWithAudio,stop:()=>reset('已停止'),getSource:()=>source,
  getAsset:()=>source==='local'?localAsset:apiAsset,
  clearAssets:()=>{localAsset=apiAsset=null;$('filename').textContent='尚未选择音频';$('audio-file').value='';},
  editSource:asset=>{changeSource('local');localAsset=asset;$('filename').textContent=asset.originalName;},
  apiText:()=>$('text').value});
 $('text').value=NEUTRAL_TEXT;select('curious',true);changeSource('local');await references.refresh();
}catch(e){message(e.message);$('play').disabled=true;}
window.addEventListener('pagehide',cleanup);
