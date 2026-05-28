import { midiNoteToFrequency } from "./scales";

let audioContext: AudioContext | null = null;
let masterGain: GainNode | null = null;
let compressor: DynamicsCompressorNode | null = null;

export function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new AudioContext();
    masterGain = audioContext.createGain();
    masterGain.gain.setValueAtTime(0.8, audioContext.currentTime);
    compressor = audioContext.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-24, audioContext.currentTime);
    compressor.knee.setValueAtTime(30, audioContext.currentTime);
    compressor.ratio.setValueAtTime(12, audioContext.currentTime);
    compressor.attack.setValueAtTime(0.003, audioContext.currentTime);
    compressor.release.setValueAtTime(0.25, audioContext.currentTime);
    masterGain.connect(compressor);
    compressor.connect(audioContext.destination);
  }
  return audioContext;
}

export function getMasterGain(): GainNode | null {
  return masterGain;
}

export function setMasterVolume(volume: number): void {
  if (masterGain && audioContext) {
    masterGain.gain.setTargetAtTime(
      Math.max(0, Math.min(1, volume)),
      audioContext.currentTime,
      0.02
    );
  }
}

export async function resumeAudio(): Promise<void> {
  const ctx = getAudioContext();
  if (ctx.state === "suspended") {
    await ctx.resume();
  }
}

export function playNote(
  midiNote: number,
  waveform: OscillatorType,
  volume: number,
  duration = 0.15
): void {
  const ctx = getAudioContext();
  if (!masterGain || ctx.state !== "running") return;

  const osc = ctx.createOscillator();
  const gainNode = ctx.createGain();

  osc.type = waveform;
  osc.frequency.setValueAtTime(midiNoteToFrequency(midiNote), ctx.currentTime);

  const peakVolume = Math.max(0, Math.min(1, volume)) * 0.3;
  gainNode.gain.setValueAtTime(0, ctx.currentTime);
  gainNode.gain.linearRampToValueAtTime(peakVolume, ctx.currentTime + 0.005);
  gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

  // Add subtle reverb via second oscillator (detuned)
  const osc2 = ctx.createOscillator();
  osc2.type = waveform;
  osc2.frequency.setValueAtTime(midiNoteToFrequency(midiNote) * 1.002, ctx.currentTime);
  const gain2 = ctx.createGain();
  gain2.gain.setValueAtTime(0, ctx.currentTime);
  gain2.gain.linearRampToValueAtTime(peakVolume * 0.3, ctx.currentTime + 0.01);
  gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration * 1.5);

  osc.connect(gainNode);
  gainNode.connect(masterGain);
  osc2.connect(gain2);
  gain2.connect(masterGain);

  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + duration + 0.05);
  osc2.start(ctx.currentTime);
  osc2.stop(ctx.currentTime + duration * 1.5 + 0.05);
}
