"use client";

import { useRef } from "react";
import { PlayCircle } from "lucide-react";

export default function TopVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlay = () => {
    // サイトのBGMと動画の音が重ならないよう、BGM側を止める
    document.querySelectorAll("audio").forEach((audio) => {
      if (!audio.paused) audio.pause();
    });
  };

  return (
    <section className="container-page py-10 sm:py-14">
      <div
        className="card overflow-hidden p-6 sm:p-10"
        style={{
          borderWidth: "1px",
          borderColor: "rgba(59, 130, 246, 0.45)",
          background:
            "linear-gradient(125deg, rgba(59,130,246,0.16), #0b1020 46%, #030a1c 100%)",
          boxShadow: "0 24px 60px -32px rgba(59, 130, 246, 0.45)",
        }}
      >
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-14">
          <div className="min-w-0">
            <p className="eyebrow">
              <PlayCircle size={14} strokeWidth={1.8} /> TUTTO — 90 Seconds
            </p>
            <h2 className="mt-4 text-3xl font-black leading-snug text-text-primary sm:text-4xl sm:leading-snug">
              みんなが、浮かれている。
              <br />
              歪みは、チャートに現れる。
              <br />
              <span className="text-primary">全てはチャートから！</span>
            </h2>
            <p className="mt-6 max-w-xl text-[15px] leading-8 text-text-secondary">
              市場が熱狂しているときほど、構造の歪みは静かに広がっていく。TUTTOは予測ではなく、チャートに現れた構造を観測します。
            </p>
            <p className="mt-6 font-display text-lg font-black tracking-wide text-text-primary">
              すべての人に、資産を。
            </p>
            <p className="mt-3 text-xs leading-6 text-text-secondary">
              音声付き90秒のショートムービーです。再生ボタンで始まります。
            </p>
          </div>

          <div className="mx-auto w-full max-w-[320px] sm:max-w-[360px] lg:mx-0">
            <div
              className="overflow-hidden rounded-[28px] border border-primary/40 bg-black"
              style={{ boxShadow: "0 30px 70px -30px rgba(59, 130, 246, 0.55)" }}
            >
              <video
                ref={videoRef}
                className="block aspect-[9/16] w-full"
                src="/video/tutto-top-90s.mp4"
                poster="/images/tutto-top-cover.jpg"
                controls
                playsInline
                preload="metadata"
                onPlay={handlePlay}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
