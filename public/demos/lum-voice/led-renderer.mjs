export const LED_WIDTH=160,LED_HEIGHT=32,CELL_SIZE=20;
export const LED_DEFAULTS={fill:.75,brightness:1,bloom:.15,distance:'medium',grid:false};
// Each input pixel produces exactly one cell at the same integer grid coordinate.
export function paintCells(ctx,rgba,{fill,brightness,bloom,grid},glow=false){
 const radius=CELL_SIZE*fill/2;
 ctx.shadowBlur=glow?CELL_SIZE*bloom:0;
 for(let y=0;y<LED_HEIGHT;y++)for(let x=0;x<LED_WIDTH;x++){
  const i=(y*LED_WIDTH+x)*4,a=rgba[i+3]/255;
  const rgb=[0,1,2].map(k=>Math.min(255,Math.round(rgba[i+k]*a*brightness)));
  if(!rgb.some(Boolean))continue;
  const color=`rgb(${rgb.join(',')})`;ctx.fillStyle=color;ctx.shadowColor=color;
  ctx.beginPath();ctx.arc((x+.5)*CELL_SIZE,(y+.5)*CELL_SIZE,radius,0,Math.PI*2);ctx.fill();
 }
 ctx.shadowBlur=0;
 if(grid&&!glow){ctx.strokeStyle='rgba(180,180,180,.4)';ctx.lineWidth=1;ctx.beginPath();
  for(let x=0;x<=LED_WIDTH;x++){ctx.moveTo(x*CELL_SIZE,0);ctx.lineTo(x*CELL_SIZE,LED_HEIGHT*CELL_SIZE);}
  for(let y=0;y<=LED_HEIGHT;y++){ctx.moveTo(0,y*CELL_SIZE);ctx.lineTo(LED_WIDTH*CELL_SIZE,y*CELL_SIZE);}ctx.stroke();}
}
export class LedRenderer{
 constructor(canvas){
  this.canvas=canvas;canvas.width=LED_WIDTH*CELL_SIZE;canvas.height=LED_HEIGHT*CELL_SIZE;
  this.ctx=canvas.getContext('2d');this.source=document.createElement('canvas');
  this.source.width=LED_WIDTH;this.source.height=LED_HEIGHT;
  this.sourceContext=this.source.getContext('2d',{willReadFrequently:true});this.sourceContext.imageSmoothingEnabled=false;
 }
 render(emotion,speaking,options){
  const key=JSON.stringify([emotion?.src,speaking?.src,options]);if(key===this.key)return;this.key=key;
  const source=this.sourceContext;source.clearRect(0,0,LED_WIDTH,LED_HEIGHT);
  // Native-size rasterization only: no scaling, interpolation or source blur.
  if(emotion)source.drawImage(emotion,0,0);
  if(speaking)source.drawImage(speaking,0,0);
  const rgba=source.getImageData(0,0,LED_WIDTH,LED_HEIGHT).data,ctx=this.ctx;
  ctx.fillStyle='#000';ctx.fillRect(0,0,this.canvas.width,this.canvas.height);
  if(options.bloom>0)paintCells(ctx,rgba,options,true);
  paintCells(ctx,rgba,options);
 }
}
