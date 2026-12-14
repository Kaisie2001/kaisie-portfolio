// Shared validation and display formatting; provider request mapping stays on the server.
export const hanCount = text => [...text].filter(c => /\p{Script=Han}/u.test(c)).length;
export function structuredRule(rule) {
 if (Array.isArray(rule?.syllables)) return {source:rule.source,syllables:rule.syllables.map(s=>({...s}))};
 const pronunciation=rule?.pronunciation;
 if(typeof pronunciation==='string' && /^(?:\([a-züv]+[1-5]\))+$/i.test(pronunciation))
  return {source:rule.source,syllables:[...pronunciation.matchAll(/\(([a-züv]+)([1-5])\)/gi)].map(m=>({pinyin:m[1],tone:Number(m[2])}))};
 return {source:rule?.source??'',syllables:[]};
}
export function isBlankRule(rule) {
 if(!rule || typeof rule!=='object')return false;
 const blank=v=>v===undefined || (typeof v==='string'&&!v.trim());
 return blank(rule.source) && blank(rule.pronunciation) &&
  (rule.syllables===undefined || (Array.isArray(rule.syllables)&&rule.syllables.every(s=>s&&blank(s.pinyin))));
}
export function normalizeRules(rules=[]) {
 if(!Array.isArray(rules)||rules.length>32) throw Error('发音纠正规则必须为数组，最多 32 条');
 const seen=new Set();
 return rules.map((raw,i)=>({raw,i})).filter(({raw})=>!isBlankRule(raw)).map(({raw,i})=>{
  const r=structuredRule(raw),prefix=`第 ${i+1} 条发音纠正：`;
  if(typeof r.source!=='string')throw Error(prefix+'原词不能为空');
  const source=r.source.trim();
  if(!source||[...source].length>80||/[\/\r\n]/.test(source))throw Error(prefix+'原词不能为空、不能包含斜线或换行，最多 80 字');
  if(seen.has(source))throw Error(prefix+`原词重复：${source}`);seen.add(source);
  if(!r.syllables.length)throw Error(prefix+'至少需要 1 个音节');
  const syllables=r.syllables.map((s,j)=>{
   const pinyin=typeof s?.pinyin==='string'?s.pinyin.trim().toLowerCase():'';
   if(!pinyin)throw Error(prefix+`第 ${j+1} 个音节缺少拼音`);
   if(!/^[a-züv]+$/.test(pinyin))throw Error(prefix+`第 ${j+1} 个音节只能填写拼音字母，不含括号、数字、声调符号或空格`);
   if(!Number.isInteger(s.tone)||s.tone<1||s.tone>5)throw Error(prefix+`第 ${j+1} 个音节的 Tone 必须为 1–5`);
   return {pinyin,tone:s.tone};
  });
  if(preview({syllables}).length>300)throw Error(prefix+'指定读音过长');
  return {source,syllables};
 });
}
export function preview(rule){return structuredRule(rule).syllables.map(s=>`(${s.pinyin.trim().toLowerCase()}${s.tone})`).join('');}
