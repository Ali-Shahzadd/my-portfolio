"use client";

import Image from "next/image";
import { useRef, useState } from "react";

interface ProjectPreviewProps {
  image: string;
  video?: string;
  title: string;
  featured?: boolean;
}

export default function ProjectPreview({
  image,
  video,
  title,
  featured = false,
}: ProjectPreviewProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const [hovered, setHovered] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const playVideo = async () => {
    const player = videoRef.current;

    if (!player || !video) return;

    try {
      player.load();
      player.currentTime = 0;

      await player.play();

      setLoaded(true);
    } catch (err) {
      console.error(err);
    }
  };

  const stopVideo = () => {
    const player = videoRef.current;

    if (!player) return;

    player.pause();
    player.currentTime = 0;

    setLoaded(false);
  };

  return (
    <div
      onMouseEnter={() => {
        setHovered(true);
        playVideo();
      }}
      onMouseLeave={() => {
        setHovered(false);
        stopVideo();
      }}
      className={`
        group
        relative
        overflow-hidden
        rounded-3xl
        bg-[#0B1220]
        border border-white/10
        ${featured ? "h-[430px]" : "h-[250px]"}
      `}
    >
      {/* IMAGE */}

      <Image
        src={image}
        alt={title}
        fill
        priority={featured}
        sizes={featured ? "100vw" : "(max-width:1024px) 50vw, 33vw"}
        className={`
          object-cover
          transition-all
          duration-700

          ${
            hovered && loaded
              ? "opacity-0 scale-105"
              : "opacity-100 scale-100"
          }
        `}
      />

      {/* VIDEO */}

      {video && (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="metadata"
          onLoadedData={() => setLoaded(true)}
          onError={(e) =>
            console.error("Video Error", e.currentTarget.error)
          }
          className={`
            absolute
            inset-0

            h-full
            w-full

            object-cover

            transition-opacity
            duration-700

            ${
              hovered && loaded
                ? "opacity-100"
                : "opacity-0"
            }
          `}
        >
          <source src={video} type="video/mp4" />
        </video>
      )}

      {/* Overlay */}

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

      {/* Badge */}

      <div
        className={`
          absolute
          top-5
          right-5

          rounded-full

          border
          border-white/10

          bg-black/50

          px-4
          py-2

          text-xs
          tracking-[0.2em]

          backdrop-blur-xl

          transition-all
          duration-500

          ${
            hovered
              ? "translate-y-0 opacity-100"
              : "-translate-y-4 opacity-0"
          }
        `}
      >
        ▶ LIVE PREVIEW
      </div>

      {/* Bottom Glow */}

      <div className="absolute -bottom-20 left-1/2 h-28 w-[70%] -translate-x-1/2 rounded-full bg-cyan-400/20 blur-3xl" />
    </div>
  );
}