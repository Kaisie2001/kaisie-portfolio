import {hanCount,normalizeRules,preview,structuredRule} from './pronunciation-rules.mjs';
export function setupPronunciationEditor(host,add,text,warning){
 const key='lum-pronunciation-draft';
 const input=(label,value='')=>{const e=document.createElement('input');e.placeholder=label;e.setAttribute('aria-label',label);e.value=value;return e;};
 const button=(label,fn)=>{const e=document.createElement('button');e.type='button';e.textContent=label;e.onclick=fn;return e;};
 function raw(){return [...host.children].map(row=>row.getRule());}
 function update(){try{localStorage.setItem(key,JSON.stringify(raw()));}catch{} warnings();}
 function warnings(){warning.textContent=raw().filter(r=>r.source.trim()&&!text.value.includes(r.source.trim())).map(r=>`发音纠正词“${r.source.trim()}”未出现在当前文本中`).join('；');}
 function addRule(saved={source:'',syllables:[]}){
  const rule=structuredRule(saved),row=document.createElement('div');row.className='pronunciation-rule';
  const source=input('原词',rule.source),list=document.createElement('div'),output=document.createElement('code');
  let count=hanCount(source.value);
  row.getRule=()=>({source:source.value,syllables:[...list.children].map(s=>s.getSyllable())});
  function renderPreview(){try{const valid=normalizeRules([row.getRule()])[0];output.textContent=valid?preview(valid):'未填写，将跳过纠音';}catch(e){output.textContent=e.message;}update();}
  function addSyllable(s={pinyin:'',tone:1}){
   const line=document.createElement('div');line.className='pronunciation-row';
   const pinyin=input('拼音主体，如 chong',s.pinyin),tone=document.createElement('select');tone.setAttribute('aria-label','Tone');
   for(let n=1;n<=5;n++){const o=document.createElement('option');o.value=n;o.textContent=n===5?'5 · 轻声':String(n);tone.append(o);}tone.value=String(s.tone);
   line.getSyllable=()=>({pinyin:pinyin.value,tone:Number(tone.value)});
   pinyin.oninput=renderPreview;pinyin.onblur=()=>{pinyin.value=pinyin.value.trim().toLowerCase();renderPreview();};tone.onchange=renderPreview;
   line.append(pinyin,tone,button('− 删除音节',()=>{line.remove();renderPreview();}));list.append(line);
  }
  source.oninput=()=>{const next=hanCount(source.value);if(next!==count){while(list.children.length<next)addSyllable();while(list.children.length>next)list.lastElementChild.remove();count=next;}renderPreview();};
  const label=document.createElement('small');label.textContent='MiniMax Pronunciation Preview（只读）';
  row.append(source,list,button('+ 添加音节',()=>{addSyllable();renderPreview();}),label,output,button('删除这条规则',()=>{row.remove();update();}));host.append(row);
  for(const s of rule.syllables)addSyllable(s);
  if(!rule.syllables.length)for(let i=0;i<count;i++)addSyllable();
  renderPreview();
 }
 function restore(rules=[]){host.replaceChildren();for(const r of rules)addRule(r);update();}
 let saved=[];try{saved=JSON.parse(localStorage.getItem(key)||'[]');}catch{}restore(Array.isArray(saved)?saved:[]);
 add.onclick=()=>addRule();text.addEventListener('input',warnings);
 return {raw,read:()=>normalizeRules(raw()),restore,dispose:()=>text.removeEventListener('input',warnings)};
}
