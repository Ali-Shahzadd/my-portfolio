"use client";

import { useEffect, useRef } from "react";

export default function Background() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let currentX = mouseX;
    let currentY = mouseY;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener("mousemove", handleMove);

    let frameId: number;

    const animate = () => {
      currentX += (mouseX - currentX) * 0.05;
      currentY += (mouseY - currentY) * 0.05;

      if (glowRef.current) {
        glowRef.current.style.transform = `
          translate(
            ${currentX - 350}px,
            ${currentY - 350}px
          )
        `;
      }

      frameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener(
        "mousemove",
        handleMove
      );

      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#050816]">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#050816_0%,#0b1020_35%,#120b2f_70%,#050816_100%)]" />

      {/* Ambient Glow */}
      <div
        ref={glowRef}
        className="
          absolute
          w-[700px]
          h-[700px]
          rounded-full
          blur-[180px]
          opacity-30
          pointer-events-none
        "
        style={{
          background:
            "radial-gradient(circle, rgba(0,229,255,0.9) 0%, rgba(124,58,237,0.6) 45%, transparent 75%)",
        }}
      />

      {/* Top Glow */}
      <div
        className="
          absolute
          top-[-300px]
          left-1/2
          -translate-x-1/2
          w-[900px]
          h-[900px]
          rounded-full
          blur-[220px]
          opacity-20
        "
        style={{
          background:
            "radial-gradient(circle, #7c3aed 0%, transparent 70%)",
        }}
      />

      {/* Bottom Glow */}
      <div
        className="
          absolute
          bottom-[-400px]
          right-[-200px]
          w-[800px]
          h-[800px]
          rounded-full
          blur-[220px]
          opacity-15
        "
        style={{
          background:
            "radial-gradient(circle, #00e5ff 0%, transparent 70%)",
        }}
      />

      {/* Center Vignette */}
      <div
        className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03),transparent_60%)]
        "
      />

      {/* Grid Overlay */}
      <div
        className="
          absolute
          inset-0
          opacity-[0.04]
        "
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />
    </div>
  );
}