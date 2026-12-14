// Base V0.1: verified pre-console settings. No voice_id or credentials in the browser.
export const BASE_VOICE = Object.freeze({speed:1,pitch:0,volume:1,brightness:0,intensity:0,timbre:0,effect:''});
export const NEUTRAL_TEXT = '前面就是下一站了。';
export const VOICE_PRESETS = {
  base: {label:'Base',expression:'idle',delta:{}},
  happy: {label:'Happy',expression:'happy',delta:{speed:0.05,brightness:5}},
  curious: {label:'Curious',expression:'curious',delta:{pitch:1}},
  excited: {label:'Excited',expression:'excited',delta:{speed:0.10,pitch:1,brightness:5,intensity:-5}},
  farewell: {label:'Farewell',expression:'sad',delta:{speed:-0.05,pitch:-1,intensity:5}}
};
export const VOICE_CONTROLS = {
  speed:{label:'语速 / speed',min:0.5,max:2,step:0.01},
  pitch:{label:'声调 / pitch',min:-12,max:12,step:1},
  volume:{label:'音量 / volume',min:0.01,max:10,step:0.01},
  brightness:{label:'低沉 ← 0 → 明亮',min:-100,max:100,step:1},
  intensity:{label:'力量感 ← 0 → 柔和',min:-100,max:100,step:1},
  timbre:{label:'磁性 ← 0 → 清脆',min:-100,max:100,step:1}
};
export const SOUND_EFFECTS = {'':'关闭',spacious_echo:'空旷回声',auditorium_echo:'礼堂广播',lofi_telephone:'电话失真',robotic:'电音'};
export function presetVoice(name) {
  if (!Object.hasOwn(VOICE_PRESETS,name)) throw new Error('Unknown voice preset');
  const voice = {...BASE_VOICE};
  for (const [key,delta] of Object.entries(VOICE_PRESETS[name].delta)) {
    const rule=VOICE_CONTROLS[key];
    if (!rule || !Number.isFinite(delta)) throw new Error(`Invalid preset delta: ${key}`);
    voice[key]=Number(Math.min(rule.max,Math.max(rule.min,voice[key]+delta)).toFixed(2));
  }
  return voice;
}
// Names in this object are the existing local /tts request contract plus documented voice_modify.
export function voiceRequest(voice) {
  const body={speed:voice.speed,pitch:voice.pitch,volume:voice.volume};
  if (voice.brightness || voice.intensity || voice.timbre || voice.effect) {
    body.voice_modify={pitch:voice.brightness,intensity:voice.intensity,timbre:voice.timbre};
    if(voice.effect)body.voice_modify.sound_effects=voice.effect;
  }
  return body;
}
