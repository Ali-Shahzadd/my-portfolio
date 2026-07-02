"use client";
import HeroBackground from "./HeroBackground";
import { motion } from "framer-motion";
import Image from "next/image";

const stats = [
  { value: "15+", label: "AI Projects" },
  { value: "4+", label: "AI Products" },
  { value: "7+", label: "Core Technologies" },
  { value: "Open", label: "Worldwide" },
];

const tech = [
  "Python",
  "TensorFlow",
  "FastAPI",
  "LLMs",
  "RAG",
  "Next.js",
  "Ollama",
  "ChromaDB",
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden px-6 pt-24">
  <HeroBackground />

  <div className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-20 items-center">
        {/* LEFT */}

        <div>

          {/* Badge */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="
              inline-flex
              items-center
              gap-2

              rounded-full

              border
              border-cyan-500/20

              bg-cyan-500/10

              px-5
              py-2

              text-cyan-300
              text-sm

              mb-8
            "
          >
             Available for AI Freelance Projects
          </motion.div>

          {/* Heading */}

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="
              text-5xl
              md:text-7xl

              font-black

              leading-[1.05]

              tracking-tight

              mb-8
            "
          >
            AI Engineer
            <br />

            Building

            <span
              className="
                block

                bg-gradient-to-r

                from-cyan-400

                via-blue-400

                to-purple-400

                bg-clip-text

                text-transparent
              "
            >
              Intelligent Software
            </span>

            with LLMs & AI
          </motion.h1>

          {/* Description */}

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="
              text-lg

              text-gray-400

              leading-8

              max-w-2xl

              mb-10
            "
          >
            I build AI-powered applications using
            Large Language Models, Retrieval-Augmented
            Generation, Computer Vision,
            TensorFlow and modern Full-Stack technologies.

            From intelligent document assistants to
            AI workspaces, I create software that
            solves real business problems.
          </motion.p>

          {/* Buttons */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <a
              href="#projects"
              className="
                rounded-full

                bg-gradient-to-r

                from-cyan-500

                to-purple-500

                px-8
                py-4

                font-semibold

                transition-all

                hover:scale-105

                hover:shadow-[0_0_40px_rgba(34,211,238,0.4)]
              "
            >
              Explore Projects →
            </a>

            <a
              href="#contact"
              className="
                rounded-full

                border
                border-white/10

                bg-white/5

                px-8
                py-4

                backdrop-blur-xl

                transition-all

                hover:border-cyan-400/40
              "
            >
              Hire Me
            </a>
          </motion.div>

          {/* Stats */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10"
          >
            {stats.map((item) => (
              <div
                key={item.label}
                className="
                  rounded-2xl

                  border
                  border-white/10

                  bg-white/5

                  backdrop-blur-xl

                  p-5
                "
              >
                <h3 className="text-3xl font-bold text-cyan-400">
                  {item.value}
                </h3>

                <p className="mt-2 text-sm text-gray-400">
                  {item.label}
                </p>
              </div>
            ))}
          </motion.div>

          {/* Tech */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65 }}
            className="flex flex-wrap gap-3"
          >
            {tech.map((item) => (
              <span
                key={item}
                className="
flex
items-center
gap-2

rounded-full

border
border-white/10

bg-white/5

px-4
py-2

text-sm

text-gray-300

transition

hover:border-cyan-400/40

hover:text-white
"
              >
                <>
  <span className="h-2 w-2 rounded-full bg-cyan-400" />
  {item}
</>
              </span>
            ))}
          </motion.div>
        </div>

      {/* RIGHT */}

<motion.div
  initial={{ opacity: 0, scale: 0.9 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ delay: 0.4 }}
  className="relative flex justify-center"
>
  <div className="relative w-[460px] h-[460px]">

    {/* Glow */}

    <div className="absolute inset-0 rounded-full bg-cyan-500/20 blur-[130px]" />

    {/* Outer Ring */}

<div
  className="absolute inset-0 rounded-full border border-cyan-400/20 animate-spin"
  style={{
    animationDuration: "18s",
  }}
/>

{/* Inner Ring */}

<div
  className="absolute inset-6 rounded-full border border-purple-500/20 animate-spin"
  style={{
    animationDuration: "28s",
    animationDirection: "reverse",
  }}
/>

    {/* Image */}

    <div
      className="
        absolute

        left-1/2
        top-1/2

        -translate-x-1/2
        -translate-y-1/2

        w-80
        h-80

        rounded-full

        overflow-hidden

        border

        border-white/10

        bg-white/5

        backdrop-blur-xl

        shadow-[0_0_80px_rgba(0,255,255,0.15)]
      "
    >
      <Image
  src="/ali2.jpg"
  alt="Ali Hassan"
  fill
  priority
  sizes="320px"
  className="object-cover"
/>
    </div>

    {/* Floating Cards */}

    {[
      {
        text: "TensorFlow",
        className: "top-2 left-28",
      },
      {
        text: "FastAPI",
        className: "top-32 -left-8",
      },
      {
        text: "RAG",
        className: "top-32 right-0",
      },
      {
        text: "Next.js",
        className: "bottom-28 left-0",
      },
      {
        text: "Ollama",
        className: "bottom-24 right-4",
      },
      {
        text: "ChromaDB",
        className: "bottom-2 left-32",
      },
    ].map((item, i) => (
      <motion.div
        key={item.text}
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 4 + i,
          repeat: Infinity,
        }}
        className={`
          absolute

          ${item.className}

          px-4
          py-2

          rounded-full

          border

          border-white/10

          bg-[#0B1220]/70
          shadow-[0_0_25px_rgba(0,255,255,.08)]

          backdrop-blur-xl

          text-sm

          text-gray-200
        `}
      >
        {item.text}
      </motion.div>
    ))}

    {/* Current Project */}

    <motion.div
      animate={{
        y: [0, -6, 0],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
      }}
      className="
        absolute

        -bottom-6

        left-1/2

        -translate-x-1/2

        px-6
        py-4

        rounded-2xl

        border

        border-cyan-400/20

        bg-black/50

        backdrop-blur-xl
      "
    >
      <p className="text-xs text-gray-400">
        CURRENTLY BUILDING
      </p>

      <h4 className="font-semibold text-cyan-300">
        NexusAI Workspace
      </h4>
    </motion.div>

  </div>
</motion.div>

      </div>
    </section>
    
  );
}