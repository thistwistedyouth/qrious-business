// C4 Qrious Fruity: the sound. Copied from qrious-fruity public/sound.js (save 55adc6d, docs/SOURCES.md): the notes, the hiss,
// the reel tick, the thunk as a reel stops, the payout chime and the long chime. Every sound is made here, in the browser: no files.
// WHAT WAS CHANGED: nothing is remembered (the mute lasts only while the cartridge is in); no coin sound, because nothing is taken;
// no buzz; it is a small module the cartridge owns, started by a pull and closed when the cartridge is changed.

export function makeSound() {
  let ctx = null, master = null, noise = null, muted = false, ticker = 0;
  const VOL = 0.22;

  // Started by a pull only (a press of the lever, Space or Enter), so the browser allows it.
  function wake() {
    if (muted) return false;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      try { ctx = new AC(); } catch (e) { ctx = null; return false; }
      master = ctx.createGain();
      master.gain.value = VOL;
      master.connect(ctx.destination);
      const len = Math.round(ctx.sampleRate * 0.05), buf = ctx.createBuffer(1, len, ctx.sampleRate), data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      noise = buf;
    }
    if (ctx.state === 'suspended' && !document.hidden) ctx.resume();
    return true;
  }
  const live = () => ctx && !muted && ctx.state !== 'closed';

  // one note: a wave from f0 (gliding to f1), rising over `att` and dying away over `dec` seconds
  function tone(type, f0, f1, at, att, dec, vol) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, at);
    if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, at + att + dec);
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(vol, at + att);
    g.gain.exponentialRampToValueAtTime(0.0001, at + att + dec);
    o.connect(g); g.connect(master);
    o.start(at); o.stop(at + att + dec + 0.05);
  }
  // a short burst of hiss through a filter: the click of a reel
  function hiss(at, freq, q, dec, vol, kind) {
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noise;
    f.type = kind || 'bandpass'; f.frequency.value = freq; f.Q.value = q;
    g.gain.setValueAtTime(vol, at);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dec);
    s.connect(f); f.connect(g); g.connect(master);
    s.start(at); s.stop(at + dec + 0.02);
  }
  const SOUNDS = {
    tick() { hiss(ctx.currentTime, 3200, 2.5, 0.025, 0.12); },
    stop() { const t = ctx.currentTime; tone('sine', 190, 70, t, 0.005, 0.16, 0.55); hiss(t, 900, 0.8, 0.06, 0.25, 'lowpass'); },
    chime() { const t = ctx.currentTime + 0.05; [1047, 1319, 1568, 2093].forEach((f, i) => tone('triangle', f, 0, t + i * 0.09, 0.008, 0.55, 0.13)); },
    jackpot() {
      const t = ctx.currentTime + 0.05;
      [523, 659, 784, 1047, 1319, 1568, 2093].forEach((f, i) => tone('triangle', f, 0, t + i * 0.075, 0.008, 0.5, 0.12));
      [1047, 1319, 1568].forEach((f) => tone('sine', f, 0, t + 0.6, 0.06, 1.5, 0.08));
    }
  };
  function play(name) { if (live()) { try { SOUNDS[name](); } catch (e) { /* a sound that fails is skipped */ } } }

  return {
    pull() { wake(); this.ticks(true); },
    ticks(on) { clearInterval(ticker); ticker = on ? setInterval(() => play('tick'), 70) : 0; },
    land() { play('stop'); },
    win(big) { this.ticks(false); play(big ? 'jackpot' : 'chime'); },
    mute(on) {
      muted = on;
      if (ctx && master) master.gain.setTargetAtTime(muted ? 0 : VOL, ctx.currentTime, 0.05);
      if (ctx && !muted && ctx.state === 'suspended' && !document.hidden) ctx.resume();
    },
    muted: () => muted,
    hide(isHidden) { this.ticks(false); if (!ctx) return; if (isHidden) ctx.suspend(); else if (!muted) ctx.resume(); },
    close() { this.ticks(false); if (ctx) { try { ctx.close(); } catch (e) { /* already closed */ } } ctx = null; }
  };
}
