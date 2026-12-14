import {EMPTY_PATROL_CONFIG} from './empty-patrol-config.mjs';
export const SCENES={greeting:'开放式招呼',solicitation:'主动揽客',failure:'揽客失败',safety:'通行安全提醒'};
export class EmptyPatrolScheduler{
 constructor({config=EMPTY_PATROL_CONFIG,random=Math.random}={}){this.config=config;this.random=random;this.running=false;this.current=null;this.recent=[];this.lastScene=null;this.sceneRun=0;this.lastEnded=-Infinity;this.sceneEnded={};}
 seconds(min,max){return min+this.random()*(max-min);}
 start(now){this.running=true;this.current=null;this.normalDue=Math.max(now,this.lastEnded+this.config.absoluteMinGap);this.safetyDue=now+this.seconds(this.config.safetyIntervalMin,this.config.safetyIntervalMax);this.followup=null;}
 stop(){this.running=false;this.followup=null;}
 eligible(row,now){const c=this.config;if(row.expressionCompatible===false||row.needsRegenerate||row.staleAudio||row.eligibleForPlayback!==true||this.recent.includes(row.assetId)||row.scene===this.lastScene&&this.sceneRun>=2)return false;
 const cooldown=({[SCENES.greeting]:c.greetingCooldown,[SCENES.solicitation]:c.solicitationCooldown,[SCENES.failure]:c.recruitFailCooldown})[row.scene]??0;
 return now-(this.sceneEnded[row.scene]??-Infinity)>=cooldown;}
 next(now,items){if(!this.running||this.current||now<this.lastEnded+this.config.absoluteMinGap)return null;
 const choose=scene=>{const rows=items.filter(r=>this.eligible(r,now)&&(scene?r.scene===scene:![SCENES.failure,SCENES.safety].includes(r.scene)));if(!rows.length)return null;if(scene)return rows[Math.floor(this.random()*rows.length)];const groups=[...new Set(rows.map(r=>r.scene))].map(name=>({name,weight:this.config.sceneWeights?.[name]??0})).filter(g=>g.weight>0);if(!groups.length)return null;let pick=this.random()*groups.reduce((sum,g)=>sum+g.weight,0);const selected=groups.find(g=>(pick-=g.weight)<0)??groups.at(-1);const choices=rows.filter(r=>r.scene===selected.name);return choices[Math.floor(this.random()*choices.length)];};
 let row;if(now>=this.safetyDue)row=choose(SCENES.safety);
 if(!row&&this.followup){if(now<this.followup.due)return null;row=choose(SCENES.failure);this.followup=null;}
 if(!row&&now>=this.normalDue)row=choose(null);
 if(!row)return null;this.current=row;return row;}
 ended(now){const row=this.current;if(!row)return;this.current=null;this.lastEnded=now;this.sceneEnded[row.scene]=now;this.sceneRun=row.scene===this.lastScene?this.sceneRun+1:1;this.lastScene=row.scene;this.recent.push(row.assetId);this.recent=this.recent.slice(-this.config.recentAssetHistorySize);
 this.normalDue=now+this.seconds(this.config.normalIntervalMin,this.config.normalIntervalMax);
 if(row.scene===SCENES.safety)this.safetyDue=now+this.seconds(this.config.safetyIntervalMin,this.config.safetyIntervalMax);
 if(row.scene===SCENES.solicitation&&this.running&&now-(this.sceneEnded[SCENES.failure]??-Infinity)>=this.config.recruitFailCooldown&&this.random()<this.config.recruitFailProbability)this.followup={due:now+this.seconds(this.config.recruitFailDelayMin,this.config.recruitFailDelayMax)};
 else this.followup=null;
 }
}
