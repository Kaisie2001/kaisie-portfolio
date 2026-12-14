const safe=value=>String(value||'').trim().replace(/[\\/:*?"<>|\u0000-\u001f\u007f]/g,'_').slice(0,100)||'preview';
export function previewFilename(scene,date=new Date()){
 const pad=n=>String(n).padStart(2,'0');
 const stamp=`${date.getFullYear()}${pad(date.getMonth()+1)}${pad(date.getDate())}-${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`;
 return `LUM_${safe(scene)}_${stamp}.mp3`;
}
export const assetFilename=row=>`${safe(row.assetId)}_${safe(row.scene)}.mp3`;
export function downloadBlob(blob,filename){
 if(!blob?.size)throw Error('音频为空，无法下载');
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;a.hidden=true;document.body.append(a);
 try{a.click();}finally{a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);}
}
export async function fetchAssetAudio(row,fetchImpl=fetch){
 const r=await fetchImpl(row.audioFile,{cache:'no-store'});
 if(r.status===404)throw Error('Audio file not found');
 if(!r.ok)throw Error(`Audio download failed: HTTP ${r.status}`);
 const blob=await r.blob();if(!blob.size)throw Error('Audio file not found');
 if(blob.type.includes('text/')||blob.type.includes('json'))throw Error('返回内容不是 MP3 音频');
 return blob;
}
