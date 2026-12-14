import {setupEmptyPatrol} from './empty-patrol-runtime.mjs';
import {setupPatrol} from './patrol-voice.mjs';
import {LedRenderer} from './led-renderer.mjs';
import {LabPlayer,isSilentEmotion,speakingIssue} from './expression-lab-player.mjs';
const $=id=>document.getElementById(id);
let animationId,activeUrls=[],savedEmotion,disposePatrol;
let runtime;
let previewMode='original';
const ledRenderer=new LedRenderer($('led-preview')); 
window.addEventListener('pagehide',()=>activeUrls.forEach(url=>URL.revokeObjectURL(url)));
async function reloadResources(startPatrol=false){
 runtime?.dispose();runtime=null;
 disposePatrol?.();disposePatrol=null;
 $('reload').disabled=true;cancelAnimationFrame(animationId);
 activeUrls.forEach(url=>URL.revokeObjectURL(url));activeUrls=[];
 $('lab').hidden=true;$('message').textContent='正在重新扫描和加载资源…';
 $('emotions').replaceChildren();$('matrix').replaceChildren();
 try{
 const reloadStamp=Date.now();
 const response=await fetch('/api/expression-assets?ts='+reloadStamp,{cache:'no-store'});if(!response.ok)throw new Error('资源扫描失败');
 const manifest=await response.json();if(manifest.schemaVersion!==2)throw new Error('资源接口来自旧版服务，未确认 Loop metadata。请在项目终端停止旧服务，运行 PORT=3101 npm start，再重新加载。');const emotions=manifest.groups.filter(g=>g.kind==='emotion'),speech=manifest.groups.filter(g=>g.kind==='speaking');
 if(!emotions.length)throw new Error('没有发现基础表情资源');
 const images=new Map(),warnings=[],temporaryUrls=activeUrls;
 const resourceGroups=[...manifest.groups,...Object.values(manifest.blinks??{})];
 for(const group of resourceGroups)for(const frame of group.frames)frame.url+='&ts='+reloadStamp;
 async function displaySource(group,frame){
  if(group.kind!=='speaking'||! /\.svg$/i.test(frame.name))return frame.url;
  const response=await fetch(frame.url,{cache:'no-store'});if(!response.ok)throw new Error('Speaking SVG 读取失败');
  const doc=new DOMParser().parseFromString(await response.text(),'image/svg+xml');
  if(doc.querySelector('parsererror'))throw new Error('Speaking SVG 格式错误');
  // Only remove the known full-canvas background, never mouth geometry.
  let removed=false;
  for(const node of [...doc.documentElement.children]){
   if(node.localName==='rect'&&Number(node.getAttribute('width'))===160&&Number(node.getAttribute('height'))===32&&Number(node.getAttribute('x')||0)===0&&Number(node.getAttribute('y')||0)===0&&['black','#000','#000000'].includes(node.getAttribute('fill'))&&!node.hasAttribute('transform')){node.remove();removed=true;}
  }
  if(!removed)return frame.url;
  warnings.push(`${group.name}/${frame.name}：显示时移除黑底，原文件未修改`);
  const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(doc)],{type:'image/svg+xml'}));temporaryUrls.push(url);return url;
 }
 const loads=await Promise.allSettled(resourceGroups.flatMap(g=>g.frames.map(async frame=>{const image=new Image();image.src=await displaySource(g,frame);await image.decode();images.set(frame.url,image);if(!image.naturalWidth||!image.naturalHeight)throw new Error(`${g.name}/${frame.name} 尺寸不是 160×32，请检查素材`);})));
 const failed=loads.find(result=>result.status==='rejected');if(failed)throw failed.reason; 
 for(const g of manifest.groups){const nums=g.frames.map(f=>/^\d+\./.test(f.name)?parseInt(f.name):null);if(nums.every(n=>n!==null)&&nums.some((n,i)=>i>0&&n!==nums[i-1]+1))warnings.push(`${g.name} 编号有跳号，按实际文件播放`);}
 if(speech.length>1)warnings.push('发现多套 Speaking，当前使用 '+speech[0].name);
 
 const speakingSummary=speech[0]?`Speaking 已重新读取：${speech[0].frames.length} 帧（${speech[0].frames.map(f=>f.name).join(' → ')}）`:'单张 Base Expression 模式，不使用 Speaking Overlay';
 $('message').textContent=[speakingSummary,`加载时间 ${new Date(reloadStamp).toLocaleTimeString()}`,...warnings].join('；');
 $('inventory').textContent=manifest.groups.map(g=>`${g.name} · ${g.kind} · ${g.frames.length} 帧 · ${g.loopError??g.loopPath??""} · Loop ${g.loop?`${g.loop.start}–${g.loop.end}`:"未解析"}（排序后的帧序号）\n${g.frames.map(f=>f.name).join(' → ')}`).join('\n\n');
 const player=new LabPlayer(emotions,speech[0]);player.configureBlink(manifest.blinks);
 player.select(savedEmotion??player.currentEmotion);
 player.speed=Number($('speed').value);player.loop=$('loop').checked;
 function button(parent,label,action){const b=document.createElement('button');b.textContent=label;b.onclick=action;$(parent).append(b);return b;}
 const selectable=emotions.filter(e=>e.role!=='rest'&&!isSilentEmotion(e.id));
 const buttons=new Map();for(const e of selectable){buttons.set(e.id,button('emotions',e.name.replace(/^[a-z]/,letter=>letter.toUpperCase()),()=>{player.select(e.id);draw();}));if(isSilentEmotion(e.id))continue;const b=button('matrix',`${e.name.replace(/^[a-z]/,letter=>letter.toUpperCase())} · 讲话测试`,()=>{player.select(e.id);player.speak(true);player.loop=true;player.playing=true;draw();});b.title=speakingIssue(e,speech[0]);b.disabled=!!b.title;}
 function draw(){
  savedEmotion=player.currentEmotion;
  $('patrol-expression').value=player.currentEmotion;
  for(const b of $('patrol-emotions').querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.emotion===player.currentEmotion));

  $('animation-debug').hidden=!$('debug').checked;
  $('animation-debug').textContent=`Blink: ${player.blink.debug}\nEmotion: ${player.currentEmotion}\nFrames: ${JSON.stringify(player.emotion.frames.map(f=>f.name))}\nEntry: ${JSON.stringify(player.emotion.loop?player.emotion.frames.slice(0,player.emotion.loop.start-1).map(f=>f.name):[])}\nExit: ${JSON.stringify(player.emotion.loop?player.emotion.frames.slice(player.emotion.loop.end).map(f=>f.name):[])}\nEmotion Phase: ${player.emotionPhase.toUpperCase()}\nCurrent Emotion Frame: ${player.emotion.frames[player.emotionFrameIndex].name}\nEmotion Loop File: ${player.emotion.loopFile??'未定义'}\nEmotion Loop Frames: ${JSON.stringify(player.emotionSequence.map(i=>player.emotion.frames[i].name))}\nSpeaking: ${player.isSpeaking?'ON':'OFF'}\nSpeaking Mouth Frame: ${player.speakingVisible?`${player.speakingFrameIndex+1} / ${player.speaking.frames.length}`:'—'}`;

  $('speaking-availability').textContent=speakingIssue(player.emotion,speech[0])||`${player.currentEmotion} · Loop file detected: ${player.emotion.loopFile} · Loop frames: ${player.emotionSequence.map(i=>player.emotion.frames[i].name).join(', ')}`;
  for(const id of ['on','off','simulate','continuous','show-speaking'])$(id).disabled=!player.canSpeak;
  for(const b of document.querySelectorAll('[data-duration]'))b.disabled=!player.canSpeak;
  const setSource=(id,frame)=>{const url=images.get(frame.url).src;if($(id).getAttribute('src')!==url)$(id).src=url;};
  setSource('emotionLayer',player.displayFrame);
  if(player.speakingVisible)setSource('speakingLayer',player.speaking.frames[player.speakingFrameIndex]);
  $('emotionLayer').hidden=$('debug').checked&&!$('show-emotion').checked;
  $('speakingLayer').hidden=!player.speakingVisible||($('debug').checked&&!$('show-speaking').checked);
  const led=previewMode==='led';
  document.querySelector('.expression-stage').hidden=led;$('led-viewport').hidden=!led;$('led-controls').hidden=!led;
  if(led){const options={fill:Number($('led-size').value)/100,brightness:Number($('led-brightness').value)/100,bloom:Number($('led-bloom').value)/100,distance:$('led-distance').value,grid:$('led-grid').checked};
   $('led-viewport').dataset.distance=options.distance;$('led-viewport').classList.toggle('grid',options.grid);
   ledRenderer.render($('emotionLayer').hidden?null:images.get(player.displayFrame.url),$('speakingLayer').hidden?null:images.get(player.speaking.frames[player.speakingFrameIndex].url),options);
  }
  $('state').textContent=`${player.currentEmotion[0].toUpperCase()+player.currentEmotion.slice(1)} · ${!player.playing&&!player.isSpeaking&&player.emotionPhase==='entry'?'IDLE':player.emotionPhase.toUpperCase()} · Audio ${player.isSpeaking?'ON':'OFF'}`;
  $('stats').textContent=`Emotion Frame：${player.emotionFrameIndex+1} / ${player.emotion.frames.length}　Speaking Frame：${player.speakingVisible?`${player.speakingFrameIndex+1} / ${player.speaking.frames.length}`:'—'}　Time：${(player.time/1000).toFixed(2)}s　FPS：${4*player.speed}　每帧：${250/player.speed}ms`;
  $('previous').disabled=$('next').disabled=player.playing;$('loop').checked=player.loop;
  $('continuous').checked=player.isSpeaking&&player.speechRemaining===null;
  $('on').setAttribute('aria-pressed',String(player.isSpeaking));$('off').setAttribute('aria-pressed',String(!player.isSpeaking));
  for(const [id,b]of buttons)b.setAttribute('aria-pressed',String(id===player.currentEmotion));
 }
 const actions={"reset-speaking":()=>player.resetSpeaking(),play:()=>player.playing=true,pause:()=>player.playing=false,replay:()=>player.replay(),previous:()=>player.step(-1),next:()=>player.step(1),on:()=>player.speak(true),off:()=>player.speak(false),simulate:()=>player.simulate(3000)};
 for(const [id,action]of Object.entries(actions))$(id).onclick=()=>{action();draw();};
 $('continuous').onchange=e=>{player.speak(e.target.checked);if(e.target.checked)player.playing=true;draw();};
 $('loop').onchange=e=>player.loop=e.target.checked;$('speed').onchange=e=>{player.speed=Number(e.target.value);draw();};
 for(const b of document.querySelectorAll('[data-duration]')){b.onclick=()=>{player.simulate(Number(b.dataset.duration));draw();};b.disabled=!speech.length;}
 for(const id of ['on','off','simulate','continuous'])$(id).disabled=!speech.length;
 for(const id of ['debug','show-emotion','show-speaking'])$(id).onchange=()=>{$('debug-controls').hidden=!$('debug').checked;draw();};
 for(const mode of ['original','led'])$('mode-'+mode).onclick=()=>{previewMode=mode;for(const m of ['original','led'])$('mode-'+m).setAttribute('aria-pressed',String(m===mode));draw();};
 for(const name of ['size','brightness','bloom'])$('led-'+name).oninput=()=>{$('led-'+name+'-value').textContent=$('led-'+name).value+'%';draw();};
 for(const id of ['led-distance','led-grid'])$(id).onchange=draw;
 disposePatrol=await setupPatrol({player,emotions:selectable,draw});
 if(startPatrol===true)await $('lab-mode-emotion').onclick();
 runtime=setupEmptyPatrol({player,draw,reloadAndStart:()=>reloadResources(true)});
 $('lab').hidden=false;draw();if(startPatrol===true)await runtime.start();let last=performance.now();
 function animate(now){player.advance(now-last);last=now;draw();animationId=requestAnimationFrame(animate);}animationId=requestAnimationFrame(animate);
}catch(error){activeUrls.forEach(url=>URL.revokeObjectURL(url));activeUrls=[];$('message').textContent=`无法加载 Expression Lab：${error.message}。修复后可重新加载。`;}
 finally{$('reload').disabled=false;}
}
$('reload').onclick=()=>reloadResources();
await reloadResources();
