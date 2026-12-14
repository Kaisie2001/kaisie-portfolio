const STYLES=['neutral','happy','curious','excited','thoughtful','farewell'];
const NUMBERS={speed:'语速',pitch:'声调',volume:'音量',brightness:'低沉 ↔ 明亮',softness:'力量感 ↔ 柔和',clarity:'磁性 ↔ 清脆'};
const EFFECTS={emptyReverb:'空旷回声',hallBroadcast:'礼堂广播',telephone:'电话失真',electronic:'电音'};
const STATUS={reference:'✅ Reference',compare:'△ 待比较',rejected:'× 淘汰'};
const $=id=>document.getElementById(id);
const element=(tag,text)=>{const node=document.createElement(tag);if(text!==undefined)node.textContent=text;return node;};
async function request(url,options){const r=await fetch(url,options);if(!r.ok){let message=`HTTP ${r.status}`;try{message=(await r.json()).error||message;}catch{}throw new Error(message);}return r.status===204?null:r.json();}
const json=(method,body)=>({method,headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
export function setupReferences({manifest,select,play,stop,getSource,getAsset,clearAssets,editSource,apiText}){
 let rows=[],editing=null,savedAsset=null,chosen=new Set(),comparison=[],saving=false,revision=0,lastSource='local',localText='';
 const saveButtons=[...document.querySelectorAll('[data-save]')];
 function option(select,value,label=value){const o=element('option',label);o.value=value;select.append(o);}
 for(const name of Object.keys(manifest)){option($('ref-expression'),name);option($('compare-expression'),name);}
 for(const style of STYLES)option($('ref-style'),style);
 $('ref-style').value='neutral';
 for(const [key,label] of Object.entries(NUMBERS)){
  const wrap=element('div'),l=element('label',label),input=element('input');input.type='number';input.step='any';input.id=`meta-${key}`;input.placeholder='未记录';l.htmlFor=input.id;wrap.append(l,input);$('metadata-controls').append(wrap);
 }
 for(const [key,label] of Object.entries(EFFECTS)){const l=element('label'),input=element('input');input.type='checkbox';input.id=`meta-${key}`;l.append(input,document.createTextNode(label));$('metadata-effects').append(l);}
 $('ref-expression').onchange=()=>{revision++;select($('ref-expression').value,true);};
 for(const id of ['ref-text','ref-style','assessment',...Object.keys(NUMBERS).map(k=>`meta-${k}`),...Object.keys(EFFECTS).map(k=>`meta-${k}`)])$(id).addEventListener('input',()=>revision++);
 function parameters(){const result={};for(const k of Object.keys(NUMBERS)){const v=$(`meta-${k}`).value;result[k]=v===''?null:Number(v);if(result[k]!==null&&!Number.isFinite(result[k]))throw new Error(`参数 ${k} 不是有效数字`);}for(const k of Object.keys(EFFECTS))result[k]=$(`meta-${k}`).checked;return result;}
 function audioAsset(row){return {url:`/demos/lum-voice/reference-audio/${row.audioFile}`,audioFile:row.audioFile,originalName:row.originalName,source:row.source};}
 function summary(row){const values=Object.entries(row.parameters).filter(([,v])=>v!==null&&v!==false).map(([k,v])=>`${NUMBERS[k]||EFFECTS[k]||k}: ${v===true?'开启':v}`);return values.join(' · ')||'参数未记录 / 特殊效果关闭';}
 function info(row,parent){parent.append(element('p',`${row.expression} · ${STATUS[row.status]}`),element('p',row.text||'（未填写台词）'),element('p',row.originalName),element('p',summary(row)),element('blockquote',row.assessment||'（未填写评价）'),element('small',new Date(row.createdAt).toLocaleString()));}
 function action(label,fn){const b=element('button',label);b.onclick=async()=>{try{await fn();}catch(e){$('save-status').textContent=e.message;}};return b;}
 function renderLibrary(){
  $('library').replaceChildren();chosen=new Set([...chosen].filter(id=>rows.some(r=>r.id===id)));$('selected-count').textContent=`已选 ${chosen.size} / 5`;
  for(const style of STYLES){const group=element('section');group.className='library-group';group.append(element('h3',`${style[0].toUpperCase()+style.slice(1)} · ${rows.filter(r=>r.voiceStyle===style).length}`));
   const entries=rows.filter(r=>r.voiceStyle===style);if(!entries.length)group.append(element('p','尚无版本，按自己的节奏积累。'));
   for(const row of entries){const card=element('article');card.className='reference-card';card.dataset.id=row.id;
    const label=element('label',`${style} `),check=element('input');check.type='checkbox';check.checked=chosen.has(row.id);check.setAttribute('aria-label',`选择对比 ${row.originalName}`);
    check.onchange=()=>{if(check.checked){if(chosen.size>=5){check.checked=false;$('save-status').textContent='最多选择 5 个版本';return;}chosen.add(row.id);}else chosen.delete(row.id);$('selected-count').textContent=`已选 ${chosen.size} / 5`;};label.append(check);card.append(label);info(row,card);
    const actions=element('div');actions.className='actions wrap';actions.append(action('播放',()=>play(audioAsset(row),row.expression,{sync:false})),action('与表情联动播放',()=>play(audioAsset(row),row.expression)),action('编辑',()=>edit(row)),action('删除',async()=>{
     if(!window.confirm(`删除「${row.originalName}」及其 Reference？`))return;
     stop();await request(`/api/references/${row.id}`,{method:'DELETE'});if(editing?.id===row.id)newDraft();comparison=comparison.filter(id=>id!==row.id);await refresh();
    }));const download=element('a','下载 MP3');download.href=`/demos/lum-voice/reference-audio/${row.audioFile}`;download.download=row.originalName;actions.append(download);card.append(actions);group.append(card);
   }$('library').append(group);
  }
 }
 function renderComparison(){
  $('compare-cards').replaceChildren();const selected=comparison.map(id=>rows.find(r=>r.id===id)).filter(Boolean);
  if(selected.length<2){$('comparison').hidden=true;return;}
  for(const [index,row] of selected.entries()){
   const card=element('article');card.className='reference-card';card.append(element('h3',`${'ABCDE'[index]} · ${row.voiceStyle}`));info(row,card);
   card.append(action('试听与统一表情联动',()=>play(audioAsset(row),$('compare-expression').value)));
   const rating=element('div');rating.className='actions';
   for(const [value,label] of [['better','更好'],['similar','差不多'],['worse','更差']]){const button=action(label,async()=>{await request(`/api/references/${row.id}`,json('PUT',{...row,comparisonRating:value}));await refresh();});button.setAttribute('aria-pressed',String(row.comparisonRating===value));rating.append(button);}card.append(rating);$('compare-cards').append(card);
  }
 }
 async function refresh(){rows=await request('/api/references');renderLibrary();renderComparison();}
 function fill(row){$('ref-style').value=row.voiceStyle;$('ref-text').value=row.text;$('assessment').value=row.assessment;for(const k of Object.keys(NUMBERS))$(`meta-${k}`).value=row.parameters[k]??'';for(const k of Object.keys(EFFECTS))$(`meta-${k}`).checked=Boolean(row.parameters[k]);}
 function edit(row){revision++;editing=row;editSource(audioAsset(row));savedAsset=audioAsset(row);select(row.expression,true);fill(row);localText=row.text;$('editing-label').textContent=`编辑 · ${row.originalName}`;$('save-status').textContent='修改后点击状态按钮保存；也可替换 MP3。';$('ref-text').scrollIntoView?.({behavior:'smooth',block:'center'});}
 function newDraft(){revision++;stop();editing=null;savedAsset=null;clearAssets();fill({voiceStyle:'neutral',text:'',assessment:'',parameters:{}});localText='';$('editing-label').textContent='新版本';$('save-status').textContent='';if(getSource()==='api')syncApiText(apiText());}
 async function save(status){
  if(saving)return;let uploaded=null;
  try{
   const asset=(getSource()==='local'?savedAsset:null)||getAsset();if(!asset)throw new Error('请先导入 MP3，或通过 API 生成音频。');
   if(getSource()==='api'&&asset.text!==apiText().trim())throw new Error('台词已修改，请重新生成对应音频后保存。');
   const draftRevision=revision,old=editing;
   const payload={voiceStyle:$('ref-style').value,expression:$('ref-expression').value,text:getSource()==='api'?asset.text:$('ref-text').value,parameters:parameters(),assessment:$('assessment').value,status,source:asset.source||getSource(),originalName:asset.originalName,comparisonRating:old?.comparisonRating??null,...(old?{updatedAt:old.updatedAt}:{})};
   if(status==='reference'&&!payload.assessment.trim())throw new Error('请先记录“为什么这一版成立？”，再保留为 Reference。');
   saving=true;saveButtons.forEach(b=>b.disabled=true);$('save-status').textContent='正在保存音频与 Reference…';
   let audioFile=asset.audioFile;
   if(!audioFile){uploaded=await request('/api/reference-audio',{method:'POST',headers:{'Content-Type':'audio/mpeg','X-Filename':encodeURIComponent(asset.originalName)},body:asset.blob});audioFile=uploaded.audioFile;}
   const result=await request(old?`/api/references/${old.id}`:'/api/references',json(old?'PUT':'POST',{...payload,audioFile}));uploaded=null;
   if(revision===draftRevision){editing=result;if(getSource()==='local')savedAsset=audioAsset(result);else asset.audioFile=result.audioFile;$('editing-label').textContent=`编辑 · ${result.originalName}`;}
   $('save-status').textContent='已保存到本地 Library。';await refresh();
  }catch(e){if(uploaded)await request(`/api/demos/lum-voice/reference-audio/${uploaded.audioFile}`,{method:'DELETE'}).catch(()=>{});$('save-status').textContent=`保存失败：${e.message}`;}
  finally{saving=false;saveButtons.forEach(b=>b.disabled=false);}
 }
 function syncApiText(text){if(getSource()==='api'){$('ref-text').value=text;revision++;}}
 for(const b of saveButtons)b.onclick=()=>save(b.dataset.save);
 $('new-reference').onclick=newDraft;
 $('compare-start').onclick=()=>{
  const items=rows.filter(r=>chosen.has(r.id));if(items.length<2||items.length>5){$('save-status').textContent='请选择 2–5 个 Reference。';return;}
  if(new Set(items.map(r=>r.voiceStyle)).size!==1){$('save-status').textContent='请选择同一个 Voice Style 的版本进行对比。';return;}
  comparison=items.map(r=>r.id);$('compare-expression').value=$('ref-expression').value;$('comparison').hidden=false;renderComparison();$('comparison').scrollIntoView?.({behavior:'smooth'});
 };
 $('compare-expression').onchange=stop;
 $('compare-close').onclick=()=>{stop();comparison=[];$('comparison').hidden=true;};
 return {refresh,syncApiText,getSavedAsset:()=>savedAsset,
  audioReplaced:()=>{revision++;savedAsset=null;},
  setSource:(next,text)=>{revision++;if(lastSource==='local')localText=$('ref-text').value;$('ref-text').readOnly=next==='api';$('ref-text').value=next==='api'?text:localText;lastSource=next;}
 };
}
