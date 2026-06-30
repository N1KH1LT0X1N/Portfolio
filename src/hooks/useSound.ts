import { useCallback, useRef, useEffect, useState } from "react";

type SoundType = "tick" | "snare" | "cymbal" | "rimshot";

// Generate tiny sounds using Web Audio API - no external files needed
const createSound = (ctx: AudioContext, type: SoundType) => {
  return () => {
    const now = ctx.currentTime;

    if (type === "tick") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.exponentialRampToValueAtTime(400, now + 0.05);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.05);
    }

    if (type === "snare") {
      // Noise burst
      const bufferSize = ctx.sampleRate * 0.08;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * 0.3;
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.06, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      const filter = ctx.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.value = 2000;
      noise.connect(filter).connect(noiseGain).connect(ctx.destination);
      noise.start(now);
      noise.stop(now + 0.08);
    }

    if (type === "cymbal") {
      const bufferSize = ctx.sampleRate * 0.4;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1);
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 8000;
      filter.Q.value = 0.5;
      noise.connect(filter).connect(gain).connect(ctx.destination);
      noise.start(now);
      noise.stop(now + 0.4);
    }

    if (type === "rimshot") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(400, now);
      osc.frequency.exponentialRampToValueAtTime(100, now + 0.04);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.04);
    }
  };
};

export const useSound = () => {
  const [enabled, setEnabled] = useState(() => {
    try {
      return localStorage.getItem("portfolio-sound") === "true";
    } catch {
      return false;
    }
  });
  const ctxRef = useRef<AudioContext | null>(null);
  const soundsRef = useRef<Record<SoundType, (() => void) | null>>({ tick: null, snare: null, cymbal: null, rimshot: null });

  useEffect(() => {
    localStorage.setItem("portfolio-sound", String(enabled));
  }, [enabled]);

  const initAudio = useCallback(() => {
    if (ctxRef.current) return;
    const ctx = new AudioContext();
    ctxRef.current = ctx;
    soundsRef.current = {
      tick: createSound(ctx, "tick"),
      snare: createSound(ctx, "snare"),
      cymbal: createSound(ctx, "cymbal"),
      rimshot: createSound(ctx, "rimshot"),
    };
  }, []);

  const play = useCallback((type: SoundType) => {
    if (!enabled) return;
    if (!ctxRef.current) initAudio();
    if (ctxRef.current?.state === "suspended") ctxRef.current.resume();
    soundsRef.current[type]?.();
  }, [enabled, initAudio]);

  const toggle = useCallback(() => {
    if (!ctxRef.current) initAudio();
    setEnabled(prev => !prev);
  }, [initAudio]);

  return { play, toggle, enabled };
};
