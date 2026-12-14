// Seconds. All intervals/cooldowns start at audio ended, never audio start.
export const EMPTY_PATROL_CONFIG=Object.freeze({
 normalIntervalMin:10,normalIntervalMax:20,absoluteMinGap:8,
 greetingCooldown:30,solicitationCooldown:45,
 recruitFailDelayMin:8,recruitFailDelayMax:15,recruitFailProbability:0.4,recruitFailCooldown:90,
 safetyIntervalMin:60,safetyIntervalMax:90,recentAssetHistorySize:5,
 sceneWeights:{正常巡游:25,自顾自娱乐:25,开放式招呼:15,主动揽客:15,景区小发现:15,离开当前区域:5}
});
