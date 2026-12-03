"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

const STORAGE_KEY = "tutto-bgm-volume";
const DEFAULT_VOLUME = 0.4;

export default function BgmPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(DEFAULT_VOLUME);
  const [muted, setMuted] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored !== null) {
      const parsed = Number.parseFloat(stored);
      if (!Number.isNaN(parsed)) {
        setVolume(Math.min(1, Math.max(0, parsed)));
      }
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = muted ? 0 : volume;
    }
    if (loaded) {
      window.localStorage.setItem(STORAGE_KEY, String(volume));
    }
  }, [volume, muted, loaded]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
    } else {
      void audio.play().catch(() => setPlaying(false));
    }
  };

  const toggleMute = () => setMuted((prev) => !prev);

  const onVolumeChange = (value: number) => {
    setVolume(value);
    if (value > 0) setMuted(false);
  };

  return (
    <div className="fixed bottom-5 left-5 z-40 flex items-center gap-3 rounded-button border border-border bg-surface px-3 py-2 shadow-card">
      <audio
        ref={audioRef}
        src="/audio/tutto-bgm.mp3"
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/bgm-jacket.jpg"
        alt="BGMジャケット"
        width={44}
        height={44}
        className="h-11 w-11 shrink-0 rounded-button border border-border object-cover"
      />
      <button
        type="button"
        onClick={togglePlay}
        aria-label={playing ? "BGMを停止" : "BGMを再生"}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-button border border-primary text-primary transition hover:bg-[rgba(59,130,246,0.12)]"
      >
        {playing ? <Pause size={16} strokeWidth={1.8} /> : <Play size={16} strokeWidth={1.8} />}
      </button>
      <span className="text-xs font-black uppercase tracking-[0.18em] text-text-primary">BGM</span>
      <button
        type="button"
        onClick={toggleMute}
        aria-label={muted ? "ミュートを解除" : "ミュート"}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-button text-text-secondary transition hover:text-text-primary"
      >
        {muted || volume === 0 ? <VolumeX size={18} strokeWidth={1.8} /> : <Volume2 size={18} strokeWidth={1.8} />}
      </button>
      <input
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={muted ? 0 : volume}
        onChange={(event) => onVolumeChange(Number.parseFloat(event.target.value))}
        aria-label="BGMの音量"
        className="h-1 w-20 cursor-pointer accent-primary sm:w-24"
      />
    </div>
  );
}
