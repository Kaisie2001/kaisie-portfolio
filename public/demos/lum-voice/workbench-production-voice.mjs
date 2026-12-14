const info = document.getElementById('production-voice-info');
try {
  const response = await fetch('/api/lum-base-voice', {cache:'no-store'});
  if (!response.ok) throw new Error('正式生产声线配置读取失败');
  const voice = await response.json();
  const emotion = voice.baseEmotion === 'happy' ? 'Happy' : voice.baseEmotion;
  info.textContent = `当前声线：${voice.voiceName} · Voice ID：${voice.voiceId} · Emotion：${emotion} · Speed：${voice.speed} · Pitch：${voice.pitch} · Volume：${voice.volume}（生成时以服务器配置为准）`;
} catch (error) {
  info.textContent = `${error.message}；API 生成将明确报错，不回退旧声线。`;
}
