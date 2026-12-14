import {SmokePlayer,selectSmokeAssets} from './expression-smoke-player.mjs';

const $=id=>document.getElementById(id),audio=$('audio'),urls=[],images=new Map(),dimensionWarnings=[];
let controller,assets=[],index=0,ambient=false,animationId;
const get=async url=>{const response=await fetch(url,{cache:'no-store'});if(!response.ok)throw Error(`${url}：HTTP ${response.status}`);return response.json();};

async function loadFrame(group,frame,stamp){
 const url=new URL(frame.url,location.origin);url.searchParams.set('ts',stamp);let display=url.href;
 if(group.kind==='speaking'){
  const response=await fetch(url,{cache:'no-store'});if(!response.ok)throw Error('Speaking 资源加载失败');
  const doc=new DOMParser().parseFromString(await response.text(),'image/svg+xml');
  if(doc.querySelector('parsererror'))throw Error('Speaking SVG 格式错误');
  // Preserve mouth geometry; remove only the same known canvas background as the workbench.
  for(const node of [...doc.documentElement.children]){
   if(node.localName==='rect'&&Number(node.getAttribute('width'))===160&&Number(node.getAttribute('height'))===32&&Number(node.getAttribute('x')||0)===0&&Number(node.getAttribute('y')||0)===0&&['black','#000','#000000'].includes(node.getAttribute('fill'))&&!node.hasAttribute('transform'))node.remove();
  }
  display=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(doc)],{type:'image/svg+xml'}));urls.push(display);
 }
 const image=new Image();image.src=display;await image.decode();
 if(!image.naturalWidth||!image.naturalHeight)throw Error(`${group.name}/${frame.name} 图像尺寸无效`);
 if(image.naturalWidth!==160||image.naturalHeight!==32)dimensionWarnings.push(`${group.name}/${frame.name} 原图 ${image.naturalWidth}×${image.naturalHeight}`);
 images.set(frame.url,display);
}

function draw(){
 if(!controller)return;
 const p=controller.player,e=p.emotion,row=assets[index];
 const setImage=(id,frame)=>{const src=images.get(frame.url);if($(id).getAttribute('src')!==src)$(id).src=src;};
 setImage('eyes',p.displayFrame);$('eyes').hidden=false;
 $('mouth').hidden=!p.speakingVisible;if(p.speakingVisible)setImage('mouth',p.speaking.frames[p.speakingFrameIndex]);
 const noAudio=ambient||['EMPTY_PATROL_SILENT','PARKED_EMPTY','FINISHING_BLINK'].includes(controller.state);
 for(const [id,value] of Object.entries({'asset-id':noAudio?'—':row.assetId,'candidate-id':noAudio?'—':row.candidateId,scene:noAudio?'Ambient':row.scene,text:noAudio?'持续 Loop，无音频、无 Speaking':row.text,expression:e.name,duration:noAudio?'—':`${Number.isFinite(audio.duration)?audio.duration.toFixed(3):Number(row.audioDuration).toFixed(3)} 秒`}))$(id).textContent=value;
 $('position').textContent=ambient?'Ambient 测试（点击停止结束）':`${index+1} / ${assets.length} · 每类两条`;
 const status={STOPPED:'已停止',ENTRY:'Entry',WAITING_AUDIO:'Loop · 等待 MP3 开始',PLAYING:'Loop · MP3 播放中',EXIT:'音频已结束 · 完成当前 Loop → Exit',FINISHED:'Exit 完成',EMPTY_PATROL_SILENT:'EMPTY_PATROL_SILENT · Idle 持续循环',PARKED_EMPTY:'PARKED_EMPTY · Rest 持续循环',FINISHING_BLINK:'等待当前微动作完成，再进入 Asset',ERROR:controller.error}[controller.state];
 const detail=`${p.displayFrame.name} · ${p.emotionPhase.toUpperCase()} · Speaking ${p.speakingVisible?'ON':'OFF'}`;
 if($('status').textContent!==`${status} · ${detail}`)$('status').textContent=`${status} · ${detail}`;
 $('sequence').textContent=`Blink: ${p.blink.debug}\nEntry: ${e.entryFrames.join(', ')}    Loop: ${e.loopFrames.join(', ')}    Exit: ${e.exitFrames.join(', ')}`;
 $('previous').disabled=index===0;$('next').disabled=index===assets.length-1;
}

try{
 const stamp=Date.now();
 const [manifest,pool]=await Promise.all([get('/api/expression-assets?ts='+stamp),get('/api/expression-smoke-assets?ts='+stamp)]);
 assets=selectSmokeAssets(pool,manifest);
 await Promise.all([...manifest.groups,...Object.values(manifest.blinks??{})].filter(g=>g.kind!=='speaking').flatMap(group=>group.frames.map(frame=>loadFrame(group,frame,stamp))));
 controller=new SmokePlayer(manifest,audio,{changed:draw});
 $('source').textContent=`Base Source：${manifest.source} · 单张 Base Expression · 不使用嘴型叠加 · 刷新页面可重扫并加载同名文件的新内容${dimensionWarnings.length?'。'+dimensionWarnings.join('；')+'，预览保留原比例显示。':''}`;
 const select=next=>{ambient=false;index=next;controller.select(assets[index]);};
 $('previous').onclick=()=>select(Math.max(0,index-1));$('next').onclick=()=>select(Math.min(assets.length-1,index+1));
 $('play').onclick=()=>{ambient=false;controller.play(assets[index]);};$('stop').onclick=()=>controller.stop();
 $('idle').onclick=()=>{ambient=true;controller.ambient('idle');};$('rest').onclick=()=>{ambient=true;controller.ambient('rest');};
 $('idle-blink').onclick=$('idle').onclick;$('rest-blink').onclick=$('rest').onclick;
 for(const id of ['previous','next','play','stop','idle','rest','idle-blink','rest-blink'])$(id).disabled=false;
 select(0);let last=performance.now();
 function animate(now){controller.advance(Math.min(now-last,250));last=now;animationId=requestAnimationFrame(animate);}
 animationId=requestAnimationFrame(animate);
}catch(error){$('status').textContent='无法加载 Smoke Test：'+error.message;}
window.addEventListener('pagehide',()=>{cancelAnimationFrame(animationId);controller?.stop();urls.forEach(url=>URL.revokeObjectURL(url));});
