// Pure 250ms state machine: each tick advances exactly one original frame.
export class ExpressionPlayer {
  constructor(config, idle = false) { this.config = config; this.idle = idle; this.reset(); }
  reset() { this.frame = 1; this.phase = 'Neutral'; this.ended = false; }
  start() { this.frame = 1; this.phase = this.idle ? 'Loop' : 'Entry'; this.ended = false; }
  endAudio() { this.ended = true; }
  tick() {
    const {loopStart, loopEnd, frames} = this.config;
    if (this.phase === 'Neutral') return;
    if (this.phase === 'Entry') {
      if (this.frame < loopStart - 1) this.frame++;
      else { this.frame = loopStart; this.phase = 'Loop'; }
    } else if (this.phase === 'Loop') {
      if (this.frame < loopEnd) this.frame++;
      else if (this.idle || !this.ended) this.frame = loopStart;
      else if (loopEnd < frames.length) { this.frame = loopEnd + 1; this.phase = 'Exit'; }
      else this.reset();
    } else if (this.frame < frames.length) this.frame++;
    else this.reset();
  }
}
