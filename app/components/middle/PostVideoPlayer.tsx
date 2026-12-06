import type { PostVideo } from "@/app/interfaces/Thread";
import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function PostVideoPlayer({
  media,
  label,
  controls = false,
  paused = false,
}: {
  media: PostVideo;
  label: string;
  controls?: boolean;
  paused?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isInView = useInView(videoRef);
  const prefersReducedMotion = useReducedMotion();
  const [usingFallback, setUsingFallback] = useState(false);
  const source = usingFallback && media.fallbackSrc ? media.fallbackSrc : media.src;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (paused || !isInView || prefersReducedMotion) {
      if (!controls || paused) video.pause();
      return;
    }

    // Keep the preview poster-only until it enters the viewport.
    if (video.getAttribute("src") !== source) video.src = source;
    void video.play().catch(() => {
      // If autoplay is blocked, the expanded player offers manual playback.
    });
  }, [controls, isInView, paused, prefersReducedMotion, source]);

  return (
    <video
      ref={videoRef}
      src={controls ? source : undefined}
      onError={() => {
        if (!usingFallback && media.fallbackSrc) setUsingFallback(true);
      }}
      poster={media.poster}
      width={media.width}
      height={media.height}
      aria-label={label}
      className={
        controls
          ? "block h-auto max-h-[80vh] w-full rounded-[12px] object-contain"
          : "block h-full w-full object-cover"
      }
      preload="none"
      muted
      loop
      playsInline
      controls={controls}
    />
  );
}
