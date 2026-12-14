const norm=value=>String(value??'').trim().toLowerCase();
const isAll=value=>!norm(value)||norm(value)==='all';
export function filterTexts(items,{scene='',priority='',includeDisabled=false}={}){
 return items.filter(r=>(includeDisabled||!['hold','disabled'].includes(norm(r.status)))&&r.text.trim()&&(isAll(scene)||norm(r.scene)===norm(scene))&&(isAll(priority)||norm(r.priority)===norm(priority)));
}
export function sourceFor(candidate,text){return candidate?{source:'Text Library',sourceCandidate:candidate.id||candidate.key,sourceText:candidate.text,scene:candidate.scene??'',priority:candidate.priority??'',recommendedEmotion:candidate.recommendedEmotion??candidate.emotion??'',recommendedVoiceEmotion:candidate.recommendedVoiceEmotion??candidate.voiceEmotion??'',textModified:text!==candidate.text}:{source:'Custom',textModified:false};}
export function setupTextLibrary({normalizeEmotion,onTextFilled=()=>{},applyVoiceSuggestion=()=>true,autoApply=()=>false,baseVoiceEmotion=()=>null,onCandidateCleared=()=>{}}){
 const $=id=>document.getElementById(id);let items=[],source=null,disposed=false,version=0,loadState='loading',loadError='',filteredCount=0,loadedOnce=false;
 const option=(v,t)=>{const o=document.createElement('option');o.value=v;o.textContent=t;return o;};
 const chosen=()=>items.find(r=>r.key===$('text-candidate').value);
 function metadata(){const r=chosen();$('text-metadata').textContent=r?[r.scene,r.priority,`Recommended: ${r.recommendedEmotion??r.emotion}`,`Recommended Voice Emotion: ${r.recommendedVoiceEmotion||'—'}`,r.feasibility].filter(Boolean).join(' · '):loadState==='failed'?`Text library failed to load: ${loadError}`:loadState==='loading'?'Text library loading…':filteredCount>0?'请选择一条 Candidate，再点击填入文本':'Text library loaded, but current filters returned 0 candidates';$('text-details').textContent=r?JSON.stringify({id:r.id,scene:r.specificScene,trigger:r.trigger,intent:r.intent,delivery:r.delivery,voiceEmotion:r.voiceEmotion},null,2):'';$('text-fill').disabled=!r;}
 function refresh(){const old=$('text-candidate').value;const matches=filterTexts(items,{scene:$('text-scene').value,priority:$('text-priority').value});filteredCount=matches.length;$('text-load-status').textContent=`Loaded: ${items.length} · Filtered: ${matches.length}`;$('text-candidate').replaceChildren(option('','选择一条台词'),...matches.map(r=>option(r.key,`${r.scene} · ${r.text.slice(0,42)}`)));if(matches.some(r=>r.key===old))$('text-candidate').value=old;metadata();}
 async function reload(){const request=++version;$('text-reload').disabled=true;loadState='loading';loadError='';metadata();try{const r=await fetch('/api/empty-patrol-texts?ts='+Date.now(),{cache:'no-store'});if(!r.ok)throw Error(`GET /api/empty-patrol-texts HTTP ${r.status}${r.status===404?'：当前服务没有此接口，请重启项目 Node 服务':''}`);const data=await r.json();if(disposed||request!==version)return;if(!Array.isArray(data.items)||data.items.some(r=>['emotion','scene','priority','text'].some(k=>typeof r[k]!=='string')))throw Error('API 返回格式错误：需要 items 数组及 emotion/scene/priority/text 字段');items=data.items.map(r=>({...r,recommendedEmotion:r.recommendedExpression??r.recommendedEmotion??r.emotion??'',recommendedVoiceEmotion:r.recommendedVoiceEmotion??r.voiceEmotion??''}));loadState='loaded';
 for(const [id,key]of [['text-scene','scene'],['text-priority','priority']]){const old=$(id).value,values=[...new Set(items.map(r=>r[key]).filter(Boolean))];$(id).replaceChildren(option('','All'),...values.map(v=>option(v,v)));$(id).value=values.includes(old)?old:!loadedOnce&&key==='priority'&&values.includes('P0')?'P0':'';}
 loadedOnce=true;
 const candidateId=source?.id||chosen()?.id;
 if(autoApply()&&candidateId){
  const latest=items.find(r=>r.id===candidateId);
  if(latest&&!['hold','disabled'].includes(norm(latest.status)))setActiveCandidate(latest);
  else{source=null;$('text-candidate').value='';refresh();onCandidateCleared();}
 }else refresh(); }catch(e){if(!disposed){items=[];loadState='failed';loadError=e.message;refresh();metadata();}}finally{if(!disposed)$('text-reload').disabled=false;}}
 for(const id of ['text-scene','text-priority'])$(id).onchange=refresh;
 $('text-candidate').onchange=()=>{if(autoApply()){const r=chosen();if(r)setActiveCandidate(r);else{source=null;onCandidateCleared();}}metadata();};$('text-reload').onclick=reload;
 function setActiveCandidate(r){source={...r};
 $('text-scene').value=r.scene;
 if(!isAll($('text-priority').value)&&$('text-priority').value!==r.priority)$('text-priority').value='';
 refresh();$('text-candidate').value=r.key;metadata();$('patrol-text').value=r.text;onTextFilled(r);const v=normalizeEmotion(String(r.recommendedVoiceEmotion??'').trim())||normalizeEmotion(baseVoiceEmotion());if(applyVoiceSuggestion()&&v){$('patrol-emotion').value=v;$('patrol-emotion').dispatchEvent(new Event('change',{bubbles:true}));}$('patrol-text').dispatchEvent(new Event('input',{bubbles:true}));}
 $('text-fill').onclick=()=>{const r=chosen();if(r)setActiveCandidate(r);};
 void reload();return {snapshot:text=>sourceFor(source,text),restore:r=>{source=r.source==='Text Library'?{id:r.sourceCandidate,text:r.sourceText??r.text,scene:r.scene??'',priority:r.priority??'',emotion:r.recommendedEmotion??'',recommendedVoiceEmotion:r.recommendedVoiceEmotion??''}:null;},dispose(){disposed=true;version++;}};
}
