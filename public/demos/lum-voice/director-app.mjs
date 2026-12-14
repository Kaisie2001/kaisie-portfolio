import {AudioExpressionSession} from './sequence-player.mjs';
const $=id=>document.getElementById(id),names={happy:'Happy',curious:'Curious',excited:'Excited',thinking:'Thinking',farewell:'Farewell'},statusNames={anchor:'⭐ Anchor',reference:'Reference',candidate:'Candidate',rejected:'Rejected'},lengthNames={short:'短',medium:'中',long:'长'};
const node=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
let session,config,run=null,generation=0,abort,evals=[];
async function api(url,options){const r=await fetch(url,options);if(!r.ok){let error=`HTTP ${r.status}`;try{error=(await r.json()).error||error;}catch{}throw new Error(error);}return r.json();}
const json=(body)=>({method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
function noteMode(){const mode=$('director-mode').value;$('mode-notice').textContent=mode==='llm'?(config?.llmConfigured?'真实 LLM · Reference-guided Voice Director':'尚未配置 LLM，请在开发详情选择 Mock。'):mode==='mock'?'Mock 开发模式 · 尚非 AI 配音判断':'Prompt Preview · 仅预览，不调用模型';}
function invalidate(){generation++;abort?.abort();session?.stop();run=null;$('plan-card').hidden=true;$('generate-plan').disabled=false;$('reference-warning').hidden=true;$('plan-message').textContent='';$('prompt-preview').textContent='';$('plan-json').textContent='';}
function action(text,fn){const b=node('button',text);b.onclick=async()=>{try{await fn();}catch(e){$('play-message').textContent=e.message;}};return b;}
async function library(){
 const dataset=await api('/api/director/references');$('dataset-library').replaceChildren();$('rejected-library').replaceChildren();
 $('dataset-info').textContent=`读取 ${dataset.sourceFile} · ${dataset.items.length} 条 · ${dataset.items.filter(r=>r.status==='candidate').length} Candidate · ${dataset.items.filter(r=>!r.audioAvailable).length} 个 MP3 缺失`;
 for(const [state,label] of Object.entries(names)){
  const group=node('section');group.append(node('h2',label));
  for(const r of dataset.items.filter(r=>r.lumState===state).sort((a,b)=>['anchor','reference','candidate','rejected'].indexOf(a.status)-['anchor','reference','candidate','rejected'].indexOf(b.status))){
   const card=node('article');card.className='dataset-card';card.append(node('h3',`${statusNames[r.status]} · ${lengthNames[r.length]}`));const text=node('p',r.text);text.className='line';const filename=node('p',r.audioFile);filename.className='filename';card.append(text,filename);
   const controls=node('div');controls.className='actions';const play=action('播放',()=>session.playSequence([r.audioUrl],r.expression,{sync:false})),sync=action('表情联动',()=>session.playSequence([r.audioUrl],r.expression));play.disabled=sync.disabled=!r.audioAvailable;controls.append(play,sync);card.append(controls);if(!r.audioAvailable)card.append(node('p','MP3 缺失'));
   const details=node('details');details.append(node('summary','详情'));details.append(node('p',`MiniMax emotion：${r.minimaxEmotion}`),node('p','emotion_segments：'+r.emotionSegments.map(s=>`[${s.emotion??'未指定'}] ${s.text}`).join(' / ')),node('p',Object.entries(r.parameters).map(([k,v])=>`${k}: ${v??'未记录'}`).join(' · ')),node('p',`评价：${r.assessment||'未填写'}`),node('p',`状态：${statusNames[r.status]}`),node('p',`audio path：${r.audioPath||'缺失'}`));
   const status=node('select');status.setAttribute('aria-label','样本状态');for(const [key,label] of Object.entries(statusNames)){const o=node('option',label);o.value=key;status.append(o);}status.value=r.status;
   const assessment=node('textarea');assessment.value=r.assessment;assessment.setAttribute('aria-label','Reference 评价');
   const saved=node('p');details.append(status,assessment,action('保存筛选',async()=>{await api(`/api/director/references/${encodeURIComponent(r.id)}`,{...json({status:status.value,assessment:assessment.value}),method:'PATCH'});invalidate();await library();$('play-message').textContent='筛选已保存；下一次生成使用新状态。';}),saved);card.append(details);
   if(r.status==='rejected')$('rejected-library').append(card);else group.append(card);
  }$('dataset-library').append(group);
 }
}
function showRun(value){run=value;$('plan-title').textContent=value.mode==='mock'?'Voice Plan · Mock（非 AI）':'AI Voice Plan';$('plan-state').textContent=`${names[value.voicePlan.lumState]} · ${value.voicePlan.intensity}`;$('plan-references').textContent='参考：'+value.references.filter(r=>value.voicePlan.referenceIds.includes(r.id)).map(r=>`${statusNames[r.status]} · ${r.id}`).join(' / ');$('plan-segments').replaceChildren();
 for(const s of value.voicePlan.segments){const div=node('div');div.className='segment';div.append(node('small',`[${s.emotion}]`),node('p',s.text));$('plan-segments').append(div);}
 $('plan-parameters').textContent=`speed ${value.voicePlan.speed} · pitch ${value.voicePlan.pitch} · volume ${value.voicePlan.volume}`;$('plan-reason').textContent=value.voicePlan.reasoningSummary;$('rating-message').textContent='';$('plan-json').textContent=JSON.stringify(value.voicePlan,null,2);$('plan-card').hidden=false;$('generate-audio').disabled=false;$('generate-audio').textContent='生成并播放';
 for(const b of document.querySelectorAll('[data-rating]'))b.setAttribute('aria-pressed','false');
}
$('generate-plan').onclick=async()=>{
 invalidate();const token=generation;$('generate-plan').disabled=true;abort=new AbortController();$('plan-message').textContent='正在读取 Reference 并生成方案…';
 try{const value=await api('/api/director/plan',{...json({scene:$('scene').value,lumState:$('lum-state').value,text:$('director-text').value,mode:$('director-mode').value}),signal:abort.signal});if(token!==generation)return;$('reference-warning').textContent=value.warning||'';$('reference-warning').hidden=!value.warning;$('prompt-preview').textContent=JSON.stringify(value.prompt,null,2);if(value.voicePlan)showRun(value);$('plan-message').textContent=value.mode==='preview'?'Prompt 已生成，请展开开发详情。':'方案已生成，可以试听。';}catch(e){if(token===generation)$('plan-message').textContent=e.message;}finally{if(token===generation)$('generate-plan').disabled=false;}
};
$('generate-audio').onclick=async()=>{if(!run)return;const current=run,token=generation;$('generate-audio').disabled=true;$('play-message').textContent='正在生成各段音频…';try{const result=await api(`/api/director/runs/${current.id}/audio`,json({}));if(token!==generation)return;await session.playSequence(result.segments.map(s=>s.url),current.expression);if(token===generation)$('generate-audio').textContent='再次播放';}catch(e){if(token===generation)$('play-message').textContent=e.message;}finally{if(token===generation)$('generate-audio').disabled=false;}};
for(const b of document.querySelectorAll('[data-rating]'))b.onclick=async()=>{if(!run)return;const current=run;try{await api('/api/director/results',json({runId:current.id,rating:b.dataset.rating}));if(run!==current)return;for(const other of document.querySelectorAll('[data-rating]'))other.setAttribute('aria-pressed',String(other===b));$('rating-message').textContent='人工评价已保存。';}catch(e){$('rating-message').textContent=e.message;}};
for(const id of ['scene','lum-state','director-text'])$(id).addEventListener('input',invalidate);
$('director-mode').onchange=()=>{invalidate();noteMode();};
for(const tab of ['library','director'])$(`tab-${tab}`).onclick=()=>{generation++;abort?.abort();session?.stop();$('generate-plan').disabled=false;$('generate-audio').disabled=false;$('library-tab').hidden=tab!=='library';$('director-tab').hidden=tab!=='director';$('tab-library').setAttribute('aria-pressed',String(tab==='library'));$('tab-director').setAttribute('aria-pressed',String(tab==='director'));};
$('stop-audio').onclick=()=>{generation++;abort?.abort();session?.stop();$('play-message').textContent='已停止';$('generate-plan').disabled=false;$('generate-audio').disabled=false;};
$('load-eval').onclick=()=>{const row=evals.find(r=>r.id===$('eval-select').value);if(!row)return;invalidate();$('scene').value=row.scene;$('lum-state').value=row.lumState;$('director-text').value=row.text;$('eval-notes').textContent=row.expectedNotes;};
try{
 const [manifest,cfg]=await Promise.all([api('/demos/lum-voice/expressions.json'),api('/api/director/config')]);config=cfg;
 await Promise.all(Object.values(manifest).flatMap(c=>c.frames).map(src=>new Promise((resolve,reject)=>{const image=new Image();image.onload=resolve;image.onerror=()=>reject(new Error(`表情加载失败：${src}`));image.src=src;})));
 session=new AudioExpressionSession(manifest,{onFrame:frame=>{$('director-face').src=frame.src;$('director-debug').textContent=`${frame.expression} · ${frame.frame} · ${frame.phase}`;},onStatus:text=>$('play-message').textContent=text,onResume:fn=>{$('resume-audio').hidden=!fn;$('resume-audio').onclick=fn;}});
 $('director-mode').value=config.defaultMode;noteMode();await library();evals=await api('/api/director/eval');for(const row of evals){const o=node('option',`${names[row.lumState]} · ${row.id}`);o.value=row.id;$('eval-select').append(o);}
}catch(e){$('plan-message').textContent=e.message;$('generate-plan').disabled=true;}
window.addEventListener('pagehide',()=>{abort?.abort();session?.stop();});
