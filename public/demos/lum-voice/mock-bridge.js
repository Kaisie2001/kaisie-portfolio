(() => {
  const realFetch = window.fetch.bind(window);
  let bundlePromise = null;
  const loadBundle = () => {
    if (!bundlePromise) {
      bundlePromise = realFetch('/demos/lum-voice/demo-bundle.json').then(r => r.json());
    }
    return bundlePromise;
  };
  const STATE_EXP = { happy: 'happy', curious: 'curious', excited: 'excited', thinking: 'thinking', farewell: 'sad' };
  const EMOTION_MAP = { '开心': 'happy', '难过': 'sad', '生气': 'angry', '害怕': 'fearful', '厌恶': 'disgusted', '惊讶': 'surprised', '平静': 'calm' };
  const runs = new Map();
  let refOverrides = {};
  let evalResults = [];

  const jsonResp = (data, status = 200) =>
    new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });

  window.fetch = async (input, init = {}) => {
    const rawUrl = typeof input === 'string' ? input : input.url;
    const url = new URL(rawUrl, window.location.origin);
    const path = url.pathname;
    const method = (init.method || 'GET').toUpperCase();

    if (path === '/demos/lum-voice/expressions.json' || path === '/expressions.json') {
      const b = await loadBundle();
      return jsonResp(b.expressionsSimple);
    }
    if (path === '/api/director/config') {
      return jsonResp({ llmConfigured: false, defaultMode: 'mock', emotions: EMOTION_MAP, multiSegment: 'sequential', model: 'speech-2.8-hd' });
    }
    if (path === '/api/director/references') {
      const b = await loadBundle();
      const items = b.directorReferences.map(r => {
        const ov = refOverrides[r.id];
        return ov ? { ...r, status: ov.status, assessment: ov.assessment } : r;
      });
      return jsonResp({ sourceFile: 'data/voice-reference.csv (Static Demo)', items });
    }
    if (path.startsWith('/api/director/references/') && method === 'PATCH') {
      const id = decodeURIComponent(path.split('/').slice(-1)[0]);
      const body = JSON.parse(init.body || '{}');
      refOverrides[id] = { status: body.status, assessment: body.assessment || '' };
      return jsonResp({ ok: true });
    }
    if (path === '/api/director/eval') {
      const b = await loadBundle();
      return jsonResp(b.directorEval);
    }
    if (path === '/api/director/plan' && method === 'POST') {
      const b = await loadBundle();
      const body = JSON.parse(init.body || '{}');
      const items = b.directorReferences.map(r => refOverrides[r.id] ? { ...r, ...refOverrides[r.id] } : r);
      const group = items.filter(r => r.lumState === body.lumState && r.status !== 'rejected');
      const approved = group.filter(r => r.status === 'anchor' || r.status === 'reference');
      const fallback = approved.length === 0;
      const pool = fallback ? group.filter(r => r.status === 'candidate') : approved;
      const refs = pool.slice(0, 3);
      const firstRef = refs[0] || group[0];
      const emoCn = firstRef?.minimaxEmotion || '平静';
      const emoKey = EMOTION_MAP[emoCn] ? emoCn : '平静';
      const voicePlan = {
        lumState: body.lumState,
        intensity: 'medium',
        speed: firstRef?.parameters?.speed ?? 1.0,
        pitch: firstRef?.parameters?.pitch ?? 0,
        volume: firstRef?.parameters?.volume ?? 1.0,
        referenceIds: refs.map(r => r.id),
        segments: [{ text: body.text || '你好，我在。', emotion: emoKey }],
        reasoningSummary: fallback
          ? '静态展示模式：已检索同情绪 Candidate 样本并映射参考韵律参数（未消耗线上 API）。'
          : '静态展示模式：已按 Anchor / Reference 优先级生成分段方案。',
      };
      const runId = 'demo-' + Date.now() + '-' + Math.random().toString(16).slice(2, 7);
      const run = {
        id: runId,
        mode: body.mode || 'mock',
        ...body,
        references: refs,
        voicePlan,
        prompt: { lumState: body.lumState, scene: body.scene, text: body.text, references: refs.map(r => r.id) },
        warning: fallback ? '当前状态尚未完成 Reference 筛选，正在使用同情绪 Candidate 样本试听。' : null,
        expression: STATE_EXP[body.lumState] || 'idle',
        sampleAudioUrl: firstRef?.audioUrl || '/demos/lum-voice/reference-audio/curious_medium_05_v01.mp3',
      };
      if (body.mode === 'preview') {
        return jsonResp({ mode: 'preview', prompt: run.prompt, warning: run.warning, references: refs });
      }
      runs.set(runId, run);
      return jsonResp(run);
    }
    if (path.startsWith('/api/director/runs/') && path.endsWith('/audio') && method === 'POST') {
      const runId = path.split('/')[4];
      const run = runs.get(runId);
      const sampleUrl = run?.sampleAudioUrl || '/demos/lum-voice/reference-audio/curious_medium_05_v01.mp3';
      return jsonResp({
        segments: [{ url: sampleUrl, text: run?.text || '', emotion: '平静' }],
        expression: run?.expression || 'curious',
      });
    }
    if (path === '/api/director/results' && method === 'POST') {
      const body = JSON.parse(init.body || '{}');
      evalResults.push(body);
      return jsonResp({ id: 'res-' + Date.now(), ...body }, 201);
    }
    if (path === '/api/expression-assets') {
      const b = await loadBundle();
      return jsonResp(b.expressionAssets);
    }
    if (path === '/api/voice-library') {
      const b = await loadBundle();
      return jsonResp(b.voiceLibrary);
    }
    if (path === '/api/lum-base-voice') {
      const b = await loadBundle();
      return jsonResp(b.lumBaseVoice);
    }
    if (path === '/api/patrol-voice') {
      const b = await loadBundle();
      return jsonResp({ voiceId: b.lumBaseVoice.voiceId });
    }
    if (path === '/api/empty-patrol-texts') {
      const b = await loadBundle();
      return jsonResp({ items: b.patrolTexts });
    }
    if (path === '/api/base-voice-tests') {
      const b = await loadBundle();
      return jsonResp({ items: b.baseTests });
    }
    if (path.startsWith('/api/empty-patrol-production-assets')) {
      return jsonResp({ items: [] });
    }
    if (path === '/api/references') {
      const b = await loadBundle();
      return jsonResp(b.legacyReferences);
    }
    if (path === '/api/history') {
      return jsonResp([]);
    }

    if (path === '/tts' && method === 'POST') {
      const b = await loadBundle();
      const body = JSON.parse(init.body || '{}');
      const match = b.directorReferences.find(r => r.audioUrl && (r.lumState === body.emotion || r.text === body.text))
        || b.directorReferences.find(r => r.audioUrl);
      const mp3Res = await realFetch(match.audioUrl);
      return mp3Res;
    }
    if (path === '/api/base-voice-tests' && method === 'POST') {
      const body = JSON.parse(init.body || '{}');
      return jsonResp({ ...body, voiceName: body.voiceName || '元气少女', testTextId: body.testTextId || 'test_1' }, 201);
    }
    if (path === '/api/lum-base-voice' && method === 'POST') {
      const body = JSON.parse(init.body || '{}');
      return jsonResp(body, 200);
    }
    return realFetch(input, init);
  };
})();
