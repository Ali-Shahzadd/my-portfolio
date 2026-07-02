"use client";

import { useEffect, useState } from "react";

export default function HeroBackground() {
  const [mouse, setMouse] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener("mousemove", move);

    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      {/* Grid */}

      <div
        className="
          absolute
          inset-0
          opacity-[0.03]
          pointer-events-none
        "
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.2) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.2) 1px, transparent 1px)
          `,
          backgroundSize: "70px 70px",
        }}
      />

      {/* Aurora */}

      <div
        className="
          absolute
          -top-40
          -left-40
          w-[700px]
          h-[700px]
          rounded-full
          blur-[170px]
          opacity-25
          animate-pulse
        "
        style={{
          background:
            "radial-gradient(circle,#06b6d4,transparent 70%)",
        }}
      />

      <div
        className="
          absolute
          bottom-0
          right-0
          w-[600px]
          h-[600px]
          rounded-full
          blur-[170px]
          opacity-20
          animate-pulse
        "
        style={{
          animationDelay: "2s",
          background:
            "radial-gradient(circle,#8b5cf6,transparent 70%)",
        }}
      />

      {/* Mouse Glow */}

      <div
        className="
          absolute
          w-[350px]
          h-[350px]
          rounded-full
          blur-[120px]
          opacity-20
          pointer-events-none
          transition-all
          duration-300
        "
        style={{
          left: `calc(${mouse.x}% - 175px)`,
          top: `calc(${mouse.y}% - 175px)`,
          background:
            "radial-gradient(circle,#22d3ee,transparent 70%)",
        }}
      />
    </>
  );
}