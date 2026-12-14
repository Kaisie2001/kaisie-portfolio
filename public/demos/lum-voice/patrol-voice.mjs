import {setupProduction} from './production-workbench.mjs';
import {setupVoiceLabModes} from './voice-lab-modes.mjs';
import {setupEvaluation} from './base-voice-evaluation.mjs';
import {setupVoiceSelector} from './voice-selector.mjs';
import {setupEmotionSegments} from './emotion-segments.mjs';
import {setupPronunciationEditor} from './pronunciation-editor.mjs';
import {preview as pronunciationPreview} from './pronunciation-rules.mjs';
import {setupTextLibrary} from './patrol-text-library.mjs';
import {isSilentEmotion} from './expression-lab-player.mjs';
export const EMOTIONS={'Default / 不指定情绪':'default',开心:'happy',难过:'sad',生气:'angry',害怕:'fearful',厌恶:'disgusted',惊讶:'surprised',中性:'neutral',生动:'fluent'};
export function normalizeVoiceEmotion(value){const v=({平静:'neutral',calm:'neutral',愤怒:'angry'})[value]||EMOTIONS[value]||value;return Object.values(EMOTIONS).includes(v)?v:null;}
export function voiceEmotionLabel(value){return Object.entries(EMOTIONS).find(([,v])=>v===normalizeVoiceEmotion(value))?.[0]||String(value??'中性');}
export function requestsFor(text,values,segments){
 if(!text.trim())throw Error('请输入新台词');
 if(!(values.speed>=.5&&values.speed<=2&&Number.isInteger(values.pitch)&&values.pitch>=-12&&values.pitch<=12&&values.volume>0&&values.volume<=10))throw Error('speed 范围 0.5–2，pitch 为 -12–12 整数，volume 为 0–10（不含 0）');
 for(const k of ['brightness','softness','crispness'])if(!Number.isInteger(values[k])||Math.abs(values[k])>100)throw Error(k+' 必须是 -100–100 整数');
 const parts=segments.length?segments:[{text,emotion:values.emotion}];
 if(parts.some(s=>typeof s.text!=='string'||!s.text.trim()))throw Error('分段文本不能为空');
 if(parts.map(s=>s.text).join('').replace(/\s/gu,'')!==text.replace(/\s/gu,''))throw Error('Emotion Segments 未完整覆盖当前台词：分段文本拼接后必须与完整台词一致（可忽略空格和换行）。');
 const emotions=parts.map(s=>{const emotion=normalizeVoiceEmotion(s.emotion||values.emotion);if(!emotion)throw Error(`当前接口未确认支持 emotion：${s.emotion}`);return emotion;});
 if(new Set(emotions).size>1)throw Error('当前 MiniMax t2a_v2 官方接口未提供 emotion_segments；无法在单次请求中指定多种情绪。已停止生成，未拆段调用。请切换整句模式，或将各段设为同一种情绪。');
 return [{text,speed:values.speed,pitch:values.pitch,volume:values.volume,emotion:emotions[0],voice_modify:{pitch:values.brightness,intensity:values.softness,timbre:values.crispness}}];
}
export function defaultVoiceFor(expression,rows,history){
 const base={speed:1,pitch:0,volume:1,brightness:0,softness:0,crispness:0,emotion:'neutral'};
 const state=expression==='sad'?'farewell':expression;
 const ref=rows.filter(r=>(r.expression===expression||r.lumState===state)&&['anchor','reference'].includes(r.status)).sort((a,b)=>(a.status==='anchor'?0:1)-(b.status==='anchor'?0:1))[0];
 if(ref)return {values:{...base,...Object.fromEntries(Object.entries(ref.parameters).filter(([,v])=>v!==null)),emotion:normalizeVoiceEmotion(ref.minimaxEmotion)||'neutral'},reference:ref,source:`${ref.status}: ${ref.id}`};
 const recent=history.find(r=>r.expression===expression);
 if(recent)return {values:Object.fromEntries(Object.keys(base).map(k=>[k,recent[k]??base[k]])),source:'最近一次测试'};
 return {values:base,source:'通用默认参数'};
}
export function matchRecommendedExpression(value,emotions){const key=String(value??'').trim().toLowerCase();return emotions.find(e=>e.id.toLowerCase()===key||String(e.name??'').trim().toLowerCase()===key)?.id||null;}
export async function setupPatrol({player,emotions,draw:renderPreview}){
 const $=id=>document.getElementById(id);let modes,production,loadedAssetVoice=null;let disposed=false,token=0,audios=[],urls=[],abort;
 const voiceSelector=setupVoiceSelector({select:$('patrol-voice-selector'),info:$('voice-summary'),reload:$('voice-reload'),idLabel:$('patrol-voice-id')});
 const pronunciationEditor=setupPronunciationEditor($('pronunciation-rules'),$('pronunciation-add'),$('patrol-text'),$('pronunciation-warning'));
 const readRules=()=>pronunciationEditor.read();
 const restoreRules=rules=>pronunciationEditor.restore(rules);
 const segmentEditor=setupEmotionSegments({mode:$('emotion-mode'),host:$('emotion-segment-rows'),panel:$('emotion-segments-panel'),text:$('patrol-text'),base:$('patrol-emotion'),add:$('segment-add'),split:$('segment-split'),reset:$('segment-reset'),warning:$('segment-warning'),emotions:EMOTIONS,normalize:normalizeVoiceEmotion});
 function matchedRecommendation(value){return matchRecommendedExpression(value,emotions);}
 function recommended(){return matchedRecommendation(library.snapshot($('patrol-text').value).recommendedEmotion);}
 const label=id=>id?id[0].toUpperCase()+id.slice(1):'—';
 function draw(){renderPreview();const target=recommended(),current=player.currentEmotion;$('expression-recommendation').textContent=`Recommended: ${label(target)} · Current: ${label(current)}${target&&target!==current?' · Modified':''}`;$('expression-reset-recommended').hidden=!target||target===current;}
 const library=setupTextLibrary({normalizeEmotion:normalizeVoiceEmotion,applyVoiceSuggestion:()=>true,baseVoiceEmotion:()=>modes?.mode()==='emotion'?modes.baseVoice()?.baseEmotion:null,autoApply:()=>modes?.mode()==='emotion',onCandidateCleared:draw,onTextFilled:r=>{loadedAssetVoice=null;production?.detach();if(modes?.mode()!=='emotion')segmentEditor.restore();if(modes?.mode()==='emotion'){const before=player.currentEmotion;const raw=r.recommendedEmotion??r.emotion;stop();const target=matchedRecommendation(raw);if(target){player.select(target);player.playing=false;}draw();console.info('[CANDIDATE CHANGE]',{candidateId:r.id,scene:r.scene,text:r.text,rawRecommendedEmotion:raw,normalizedRecommendedEmotion:String(raw??'').trim().toLowerCase(),matchedExpression:target,currentExpressionBefore:before,currentExpressionAfter:player.currentEmotion});}}});
 $('expression-reset-recommended').onclick=()=>{const target=recommended();if(target){stop();player.select(target);player.playing=false;draw();}};
 const stop=()=>{production?.stop();token++;abort?.abort();audios.forEach(a=>{a.pause();a.removeAttribute('src');a.load();});audios=[];urls.forEach(u=>URL.revokeObjectURL(u));urls=[];player.speak(false);draw();};
 const interrupt=e=>{if(audios.length||abort){if(e.target.closest('#emotions,#matrix')||['play','pause','replay','previous','next','on','off','simulate','continuous','reset-speaking'].includes(e.target.id)||e.target.closest('[data-duration]'))stop();}};
 $('lab').addEventListener('click',interrupt,true);
 const option=(value,label)=>{const o=document.createElement('option');o.value=value;o.textContent=label;return o;};
 $('patrol-expression').replaceChildren(...emotions.map(e=>option(e.id,e.name)));
 const chooseEmotion=id=>{stop();player.select(id);player.playing=false;draw();if(modes?.mode()!=='emotion')recommend();};
 $('patrol-emotions').replaceChildren();
 for(const e of emotions){const id=e.id;const b=document.createElement('button');b.type='button';b.dataset.emotion=id;b.textContent=id[0].toUpperCase()+id.slice(1)+(isSilentEmotion(id)?' · Silent':'');b.onclick=()=>chooseEmotion(id);$('patrol-emotions').append(b);}
 draw();
 let rows=[];let history=[];try{history=JSON.parse(localStorage.getItem('lum-patrol-tests')||'[]');if(!Array.isArray(history))history=[];}catch{}
 function renderHistory(){
  $('patrol-history').replaceChildren();const visible=history.filter(r=>!$('patrol-favorites').checked||r.liked);
  if(!visible.length){const p=document.createElement('p');p.className='empty-history';p.textContent='暂无记录。完成一次试听后会保存在这里。';$('patrol-history').append(p);}
  for(const r of visible){
   const div=document.createElement('article');div.className='test-record';
   const add=(text,cls)=>{const p=document.createElement('p');p.textContent=text;p.className=cls;div.append(p);};
   add(`Scene: ${r.scene||'—'} · Recommended: ${r.recommendedEmotion||'—'}`,'record-meta');add(`Actual LUM: ${r.expression} · Voice: ${voiceEmotionLabel(r.emotion)}`,'record-meta');add(r.text,'record-text');add(`Voice: ${r.voiceName||'旧记录（未记录声线）'} · ${r.voiceId||'—'}`,'record-meta');if((r.emotionSegments??r.segments)?.length)add('分段：'+(r.emotionSegments??r.segments).map(s=>`${s.text} → ${s.emotion?voiceEmotionLabel(s.emotion):'继承整体情绪'}`).join(' / '),'record-meta');
   add(`Source: ${r.source||'Custom'}${r.sourceCandidate?' / '+r.sourceCandidate:''}${r.textModified?' · 已修改':''}`,'record-meta');if(r.pronunciationOverrides?.length)add('Pronunciation: '+r.pronunciationOverrides.map(p=>`${p.source} → ${pronunciationPreview(p)}`).join('；'),'record-meta');add(`Reference: ${r.voiceReference}`,'record-meta');add(`speed ${r.speed} · pitch ${r.pitch} · volume ${r.volume}`,'record-meta');
   const retry=document.createElement('button');retry.textContent='再次测试';retry.title='恢复本次文本和参数，重新生成语音';
   retry.onclick=()=>{
    stop();player.select(r.expression);player.playing=false;draw();$('patrol-expression').value=r.expression;$('patrol-reference').value=r.voiceReference;
    apply();voiceSelector.restore(r);restoreRules(r.pronunciationOverrides);library.restore(r);$('patrol-text').value=r.text;
    for(const k of ['speed','pitch','volume','brightness','softness','crispness'])$('patrol-'+k).value=r[k]??0;
    syncSliders();$('patrol-emotion').value=normalizeVoiceEmotion(r.emotion)||'neutral';segmentEditor.restore(r);
    $('patrol-generate').click();
   };
   const like=document.createElement('button');like.textContent=r.liked?'♥ 已喜欢':'标记喜欢';like.onclick=()=>{r.liked=!r.liked;saveHistory();};
   div.append(retry,like);$('patrol-history').append(div);
  }
 }
 $('patrol-favorites').onchange=renderHistory;
 function saveHistory(){try{localStorage.setItem('lum-patrol-tests',JSON.stringify(history));}catch{}renderHistory();}
 function syncSliders(){for(const k of ['speed','pitch','volume','brightness','softness','crispness'])$('patrol-'+k+'-range').value=$('patrol-'+k).value;}
 for(const k of ['speed','pitch','volume','brightness','softness','crispness']){ $('patrol-'+k+'-range').oninput=e=>{$('patrol-'+k).value=e.target.value;};$('patrol-'+k).oninput=syncSliders;}
 function selected(){return rows.find(r=>r.id===$('patrol-reference').value);}
 function apply(){const r=selected();if(!r)return;voiceSelector.restore(r);for(const k of ['speed','pitch','volume','brightness','softness','crispness'])$('patrol-'+k).value=r.parameters[k]??({speed:1,pitch:0,volume:1}[k]??0);
 syncSliders();$('patrol-emotion').value=normalizeVoiceEmotion(r.minimaxEmotion)||'neutral';segmentEditor.restore(r);
 $('patrol-info').textContent=JSON.stringify({id:r.id,state:r.lumState,role:r.status,originalText:r.text,parameters:r.parameters,emotion:r.minimaxEmotion,emotion_segments:r.emotionSegments},null,2);$('patrol-listen').disabled=!r.audioAvailable;
 $('patrol-status').textContent=(r.audioAvailable?'':'Reference audio unavailable。')+'分段已从参考恢复；请调整为当前台词，或切换整句模式。';}
 function recommend(){
 const result=defaultVoiceFor(player.currentEmotion,rows,history);
 $('patrol-reference').value=result.reference?.id||'';
 for(const k of ['speed','pitch','volume','brightness','softness','crispness'])$('patrol-'+k).value=result.values[k];
 $('patrol-emotion').value=normalizeVoiceEmotion(result.values.emotion)||'neutral';segmentEditor.restore();syncSliders();
 $('patrol-listen').disabled=!result.reference?.audioAvailable;
 $('patrol-info').textContent=result.reference?JSON.stringify(result.reference,null,2):'未使用 Reference';
 $('patrol-status').textContent=isSilentEmotion(player.currentEmotion)?'Rest 是静默状态，不允许生成讲话测试。':`参数起点：${result.source}，可手动修改。`;
 }
 $('patrol-reference').onchange=apply;$('patrol-expression').onchange=()=>chooseEmotion($('patrol-expression').value);$('patrol-stop').onclick=stop;
 $('patrol-listen').onclick=async()=>{stop();const r=selected();if(!r?.audioAvailable)return;const a=new Audio(r.audioUrl);audios=[a];try{await a.play();}catch(e){$('patrol-status').textContent=e.message;}};
 $('patrol-generate').onclick=async()=>{
 console.info('[TTS] Generate & Test clicked');
 stop();const run=token;abort=new AbortController();$('patrol-generate').disabled=true;
 try{
 if(modes?.mode()==='emotion'&&!loadedAssetVoice){await modes.refreshBase();if(run!==token||disposed)return;}
 if(modes?.mode()==='emotion')production.clear();
 const text=$('patrol-text').value,expression=player.currentEmotion,values={emotion:$('patrol-emotion').value};for(const k of ['speed','pitch','volume','brightness','softness','crispness'])values[k]=Number($('patrol-'+k).value);
 if(!player.canSpeak)throw Error(isSilentEmotion(expression)?'Rest 禁止 Speaking':'当前表情缺少合法 Loop 或嘴部资源');
 const segments=segmentEditor.read(),emotionMode=segmentEditor.mode(),voice=(modes?.mode()==='emotion'?loadedAssetVoice:null)||modes?.selectedVoice()||voiceSelector.read();
 $('emotion-segments-debug').textContent=JSON.stringify({emotionMode,requestedSegments:segments,requestCount:0,status:'校验中；混合情绪不支持单次合成'},null,2);
 console.info('[TTS] validating pronunciation');const pronunciationOverrides=readRules();console.info('[TTS] active pronunciation rules',pronunciationOverrides);const source=library.snapshot(text);const requests=requestsFor(text,values,segments);const reference=selected()?.id||'Base';const actual=[];
 $('emotion-segments-debug').textContent=JSON.stringify({emotionMode,requestedSegments:segments,requestCount:0,plannedRequestCount:1,execution:'完整原文，单次 /tts → 单次 MiniMax → 单个 MP3',requests},null,2);
 $('patrol-status').textContent='正在生成新文本语音…';
 const productionMetadata=modes?.mode()==='emotion'?productionSnapshot():null;
 const body={...requests[0],voice_id:voice.voiceId};{if(pronunciationOverrides.length)body.pronunciationOverrides=pronunciationOverrides;$('emotion-segments-debug').textContent=JSON.stringify({emotionMode,requestedSegments:segments,requestCount:1,request:body,status:'已发送 /tts'},null,2);console.info('[TTS] POST /tts',body);const r=await fetch('/tts',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:abort.signal});console.info('[TTS] HTTP response',r.status);if(!r.ok){const raw=await r.text();console.error('[TTS] full error response',raw);let data;try{data=JSON.parse(raw);}catch{}throw Error(`HTTP ${data?.upstream_status||r.status}：${data?.error||raw.slice(0,500)}${data?.upstream_code!=null?' · provider code '+data.upstream_code:''}${data?.upstream_message?' · '+data.upstream_message:''}`);}const blob=await r.blob();console.info('[TTS] received audio bytes',blob.size);if(run!==token||disposed)return;urls.push(URL.createObjectURL(blob));const sent=JSON.parse(r.headers.get('X-Lum-Voice')||'null');const pronunciation_dict=JSON.parse(decodeURIComponent(r.headers.get('X-Lum-Pronunciation')||'null'));actual.push({...sent,pronunciation_dict});$('emotion-segments-debug').textContent=JSON.stringify({emotionMode,requestedSegments:segments,requestCount:1,providerRequest:JSON.parse(decodeURIComponent(r.headers.get('X-Lum-Request')||'null')),status:'已收到单个 MP3'},null,2);$('pronunciation-debug').textContent=JSON.stringify({text,pronunciationOverrides,requests:actual.map((a,i)=>({text:requests[i].text,pronunciation_dict:a.pronunciation_dict}))},null,2);if(productionMetadata){await production.setAudio(blob,productionMetadata);return;}}
 audios=[new Audio(urls[0])];player.select(expression);let started=false;
 const play=async i=>{try{console.info('[TTS] audio.play()',i);await audios[i].play();}catch(e){if(run===token){stop();$('patrol-status').textContent='播放失败：'+e.message;}}};
 audios.forEach((a,i)=>{a.onplaying=()=>{if(run!==token)return;console.info('[TTS] audio playing',i);if(!started){started=true;player.speak(true);draw();} $('patrol-status').textContent=`正在播放 ${i+1}/${audios.length}`;};a.onended=()=>{if(run!==token)return;console.info('[TTS] audio ended',i);player.speak(false);draw();$('patrol-status').textContent='音频结束，表情完成 Loop 后退出';history.unshift({createdAt:new Date().toISOString(),status:'Temporary Candidate',...source,...voice,text,expression,voiceReference:reference,...values,minimaxEmotion:values.emotion,segments,emotionMode,emotionSegments:segments,pronunciationOverrides,actual,liked:false});history=history.slice(0,20);saveHistory();};a.onerror=()=>{if(run===token){stop();$('patrol-status').textContent='音频解码失败';}};});await play(0);
 }catch(e){console.error('[TTS] generation failed',e);if(run===token&&!disposed){stop();$('patrol-status').textContent='TTS Error: '+e.message;}}finally{if(!disposed)$('patrol-generate').disabled=false;}
 };
 const evaluation=setupEvaluation({snapshot:()=>({...voiceSelector.read(),text:$('patrol-text').value,minimaxEmotion:$('patrol-emotion').value,...Object.fromEntries(['speed','pitch','volume'].map(k=>[k,Number($('patrol-'+k).value)]))}),restore:r=>{stop();voiceSelector.restore(r);$('patrol-text').value=r.text;$('patrol-text').dispatchEvent(new Event('input',{bubbles:true}));$('patrol-emotion').value=normalizeVoiceEmotion(r.minimaxEmotion)||'happy';for(const k of ['speed','pitch','volume'])$('patrol-'+k).value=r[k];syncSliders();segmentEditor.restore();}});
 renderHistory();if(!$('patrol-emotion').dataset.baseInitialized){$('patrol-emotion').value='happy';$('patrol-emotion').dataset.baseInitialized='true';}
 modes=setupVoiceLabModes({capture:()=>({...voiceSelector.read(),text:$('patrol-text').value,minimaxEmotion:$('patrol-emotion').value,...Object.fromEntries(['speed','pitch','volume'].map(k=>[k,Number($('patrol-'+k).value)]))}),stop,voice:voiceSelector,player,pronunciation:pronunciationEditor,segments:segmentEditor,library,sync:()=>{syncSliders();draw();}});
 function productionSnapshot(){const text=$('patrol-text').value,source=library.snapshot(text),voice=(modes?.mode()==='emotion'?loadedAssetVoice:null)||modes.selectedVoice()||voiceSelector.read();const segmentEmotions=segmentEditor.read().map(s=>normalizeVoiceEmotion(s.emotion||$('patrol-emotion').value));const effectiveEmotion=segmentEmotions[0]||$('patrol-emotion').value;return {scene:source.scene||$('text-scene').value,priority:source.priority||$('text-priority').value,candidateId:source.sourceCandidate||'',text,lumExpression:player.currentEmotion,recommendedVoiceEmotion:normalizeVoiceEmotion(source.recommendedVoiceEmotion)||'',recommendedExpression:label(recommended())==='—'?'':label(recommended()),voiceLibraryId:voice.voiceLibraryId,voiceName:voice.voiceName,voiceId:voice.voiceId,baseVoiceId:modes.baseVoice()?.voiceId,baseVoiceName:modes.baseVoice()?.voiceName,minimaxEmotion:effectiveEmotion,...Object.fromEntries(['speed','pitch','volume'].map(k=>[k,Number($('patrol-'+k).value)])),pronunciationOverrides:readRules(),performanceControls:{emotionMode:segmentEditor.mode(),emotionSegments:segmentEditor.read(),...Object.fromEntries(['brightness','softness','crispness'].map(k=>[k,Number($('patrol-'+k).value)]))}};}
 production=setupProduction({snapshot:productionSnapshot,player,draw,apply:r=>{stop();loadedAssetVoice={voiceLibraryId:r.voiceLibraryId,voiceName:r.voiceName,voiceId:r.voiceId};modes.loadVoice(r);$('patrol-text').value=r.text;player.select(r.lumExpression);player.playing=false;$('patrol-emotion').value=normalizeVoiceEmotion(r.minimaxEmotion)||'default';for(const k of ['speed','pitch','volume'])$('patrol-'+k).value=r[k];for(const k of ['brightness','softness','crispness'])$('patrol-'+k).value=r.performanceControls?.[k]??0;restoreRules(r.pronunciationOverrides);segmentEditor.restore(r.performanceControls||{});library.restore({source:'Text Library',sourceCandidate:r.candidateId??r.sourceCandidateId,sourceText:r.text,scene:r.scene,priority:r.priority,recommendedEmotion:r.recommendedExpression??'',recommendedVoiceEmotion:r.recommendedVoiceEmotion??''});syncSliders();draw();}});
 let userEdited=false;const markEdited=()=>{userEdited=true;};document.querySelector('.test-workspace').addEventListener('input',markEdited);
 try{const [r,c]=await Promise.all([fetch('/api/director/references',{cache:'no-store'}),fetch('/api/patrol-voice',{cache:'no-store'})]);if(!r.ok||!c.ok)throw Error('Reference 加载失败，请确认服务已重启');const data=await r.json(),config=await c.json();if(disposed)return;rows=data.items.filter(r=>r.status!=='rejected');$('patrol-reference').replaceChildren(option('','选择 Reference（允许跨状态）'),...rows.map(r=>option(r.id,`${r.lumState} · ${r.status} · ${r.id}`)));}catch(e){if(!disposed){$('patrol-status').textContent+=' 历史参考暂不可用，仍可直接测试。';}}
 return ()=>{disposed=true;production?.dispose();modes?.dispose();evaluation.dispose();voiceSelector.dispose();segmentEditor.dispose();pronunciationEditor.dispose();library.dispose();document.querySelector('.test-workspace').removeEventListener('input',markEdited);$('lab').removeEventListener('click',interrupt,true);stop();};
}
