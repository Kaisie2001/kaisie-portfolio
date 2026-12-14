export function splitSegments(text){return text.match(/[^。！？；…!?;]*(?:[。！？；…!?;]+|$)/gu)?.filter(Boolean)||[];}
export function savedSegments(record={}){const segments=record.emotionSegments??record.segments??[];return {mode:record.emotionMode??(segments.length?'segmented':'whole'),segments};}
export function setupEmotionSegments({mode,host,panel,text,base,add,split,reset,warning,emotions,normalize}){
 const read=()=>[...host.children].map(row=>row.read());
 function check(){warning.textContent=mode.value==='segmented'&&read().length&&read().map(s=>s.text).join('').replace(/\s/gu,'')!==text.value.replace(/\s/gu,'')?'Emotion Segments 未完整覆盖当前台词；生成前请调整分段。':'';}
 function addRow(s={text:'',emotion:null}){const row=document.createElement('div');row.className='emotion-segment-row';const input=document.createElement('textarea');input.rows=2;input.value=s.text??'';input.setAttribute('aria-label','文本片段');const select=document.createElement('select');select.setAttribute('aria-label','分段 MiniMax Emotion');for(const [label,value]of [['继承整体情绪',''],...Object.entries(emotions)]){const o=document.createElement('option');o.textContent=label;o.value=value;select.append(o);}select.value=s.emotion?normalize(s.emotion)||'': '';const del=document.createElement('button');del.type='button';del.textContent='删除';del.onclick=()=>{row.remove();check();};row.read=()=>({text:input.value,emotion:select.value||null});input.oninput=check;row.append(input,select,del);host.append(row);check();}
 function show(){panel.hidden=mode.value!=='segmented';check();}
 function restore(record={}){const saved=savedSegments(record);host.replaceChildren();for(const s of saved.segments)addRow(s);mode.value=saved.mode;show();}
 mode.onchange=()=>{if(mode.value==='segmented'&&!host.children.length)addRow({text:text.value,emotion:base.value});show();};
 add.onclick=()=>addRow();split.onclick=()=>{host.replaceChildren();for(const part of splitSegments(text.value))addRow({text:part,emotion:null});check();};reset.onclick=()=>{host.replaceChildren();addRow({text:text.value,emotion:base.value});};text.addEventListener('input',check);show();
 return {raw:read,read:()=>mode.value==='segmented'?read():[],mode:()=>mode.value,restore,dispose:()=>text.removeEventListener('input',check)};
}
