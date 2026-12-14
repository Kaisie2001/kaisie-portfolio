import {BASE_VOICE,VOICE_PRESETS,VOICE_CONTROLS,SOUND_EFFECTS,presetVoice} from './voice-config.mjs';
export function setupVoicePanel(select) {
const $=id=>document.getElementById(id);
let voice=presetVoice('base'),preset='base',edited=false;
function updateVoiceUI() {
  for (const key of Object.keys(VOICE_CONTROLS)) {
    $(`voice-${key}`).value = voice[key]; $(`value-${key}`).textContent = voice[key];
  }
  $('effect').value = voice.effect;
  $('voice-name').textContent = `${VOICE_PRESETS[preset].label}${edited ? ' · 手动调整' : ''} · emotion 保持 calm · 固定当前声线`;
  for (const button of $('presets').children) button.setAttribute('aria-pressed',String(button.dataset.name === preset));
}
function setupVoiceUI() {
  for(const [key,rule] of Object.entries(VOICE_CONTROLS)) {
    const row=document.createElement('div');row.className='control';
    const label=document.createElement('label');label.htmlFor=`voice-${key}`;label.textContent=rule.label;
    const output=document.createElement('output');output.id=`value-${key}`;output.htmlFor=`voice-${key}`;
    const restore=document.createElement('button');restore.textContent='恢复 Base';
    restore.onclick=()=>{voice[key]=BASE_VOICE[key];edited=true;updateVoiceUI();};
    const input=document.createElement('input');input.type='range';input.id=`voice-${key}`;
    for(const name of ['min','max','step'])input[name]=rule[name];
    input.oninput=()=>{voice[key]=Number(input.value);edited=true;updateVoiceUI();};
    row.append(label,output,restore,input);$( ['speed','pitch','volume'].includes(key)?'basic-controls':'tone-controls').append(row);
  }
  for(const [value,label] of Object.entries(SOUND_EFFECTS)) {
    const option=document.createElement('option');option.value=value;option.textContent=label;$('effect').append(option);
  }
  $('effect').onchange=()=>{voice.effect=$('effect').value;edited=true;updateVoiceUI();};
  for(const [name,config] of Object.entries(VOICE_PRESETS)) {
    const button=document.createElement('button');button.textContent=config.label;button.dataset.name=name;
    button.onclick=()=>{preset=name;voice=presetVoice(name);edited=false;select(config.expression,true);updateVoiceUI();};
    $('presets').append(button);
  }
  $('reset-voice').onclick=()=>{preset='base';voice=presetVoice('base');edited=false;updateVoiceUI();};
  
  updateVoiceUI();
}

setupVoiceUI();
return ()=>({voice:structuredClone(voice),preset,edited});
}
