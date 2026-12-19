"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/** Silent looping hero film. Visitors who prefer reduced motion see the still frame until they press play. */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) ref.current?.play().catch(() => {});
  }, []);

  const toggle = () => (ref.current?.paused ? ref.current.play() : ref.current?.pause());

  return (
    <>
      <video
        ref={ref}
        src="/videos/hero.mp4"
        poster="/videos/hero-poster.jpg"
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label="Walkthrough of a gym floor with squat racks, benches and treadmills"
        className="absolute inset-0 size-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause video" : "Play video"}
        className="absolute top-4 right-4 grid size-11 cursor-pointer place-content-center rounded-full bg-black/55 text-white transition-colors hover:bg-black"
      >
        {playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
      </button>
    </>
  );
}
