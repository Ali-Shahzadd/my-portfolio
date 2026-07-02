"use client";

import { motion } from "framer-motion";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 0.7,
        ease: "easeOut",
      }}
      className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl"
    >
      <nav
        className="
          flex
          items-center
          justify-between

          rounded-2xl

          border
          border-white/10

          bg-black/40

          backdrop-blur-2xl

          px-8
          py-4

          shadow-[0_0_40px_rgba(0,255,255,0.08)]
        "
      >
        {/* Logo */}

        <a href="#home" className="group">
          <h1
            className="
              text-2xl
              font-black
              tracking-tight

              bg-gradient-to-r
              from-cyan-400
              via-blue-400
              to-purple-400

              bg-clip-text
              text-transparent
            "
          >
            Ali Hassan
          </h1>

          <p
            className="
              text-[11px]
              uppercase
              tracking-[0.35em]

              text-gray-500

              group-hover:text-cyan-400

              transition
            "
          >
            AI Engineer
          </p>
        </a>

        {/* Navigation */}

        <div className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="
                relative

                text-gray-300

                transition

                hover:text-white

                after:absolute
                after:left-0
                after:-bottom-2

                after:h-[2px]
                after:w-0

                after:bg-cyan-400

                after:transition-all
                after:duration-300

                hover:after:w-full
              "
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Resume Button */}

        <a
          href="/resume.pdf"
          target="_blank"
          className="
            hidden
            md:flex

            items-center
            justify-center

            rounded-xl

            bg-gradient-to-r

            from-cyan-500

            to-purple-500

            px-6
            py-3

            font-semibold

            transition-all

            hover:scale-105

            hover:shadow-[0_0_35px_rgba(0,255,255,0.25)]
          "
        >
          Resume ↗
        </a>
      </nav>
    </motion.header>
  );
}