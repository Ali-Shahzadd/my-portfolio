"use client";

import ProjectPreview from "./ProjectPreview";

interface FeaturedProjectProps {
  project: {
    title: string;
    subtitle: string;
    category: string;
    description: string;
    image: string;
    video?: string;
    github: string;
    tech: string[];
    highlights: string[];
  };
}

export default function FeaturedProject({
  project,
}: FeaturedProjectProps) {
  return (
    <section className="mb-20">

      {/* Section Label */}

      <div className="flex justify-center mb-8">
        <span
          className="
            px-4
            py-2
            rounded-full

            bg-gradient-to-r
            from-cyan-500/20
            to-purple-500/20

            border
            border-cyan-400/20

            text-cyan-300
            text-sm
            tracking-[0.2em]
            uppercase
          "
        >
          ★ Flagship Project
        </span>
      </div>

      <div
        className="
          grid
          lg:grid-cols-2
          gap-12

          items-center

          rounded-[32px]

          border
          border-white/10

          bg-white/5

          backdrop-blur-2xl

          overflow-hidden

          p-8

          hover:border-cyan-400/30

          transition-all
          duration-500

          hover:shadow-[0_0_70px_rgba(0,255,255,0.15)]
        "
      >
        {/* Left */}

        <ProjectPreview
          image={project.image}
          video={project.video}
          title={project.title}
          featured
        />

        {/* Right */}

        <div>

          <p
            className="
              text-cyan-400

              uppercase

              tracking-[0.3em]

              text-xs

              mb-4
            "
          >
            {project.category}
          </p>

          <h2
            className="
              text-5xl

              font-bold

              mb-3
            "
          >
            {project.title}
          </h2>

          <p
            className="
              text-xl

              text-purple-300

              mb-6
            "
          >
            {project.subtitle}
          </p>

          <p
            className="
              text-gray-400

              leading-8

              mb-8
            "
          >
            {project.description}
          </p>

          {/* Features */}

          <div
            className="
              grid
              grid-cols-2
              gap-3
              mb-8
            "
          >
            {project.highlights.map((item) => (
              <div
                key={item}
                className="
                  flex
                  items-center
                  gap-2

                  text-gray-300
                "
              >
                <div
                  className="
                    w-2
                    h-2
                    rounded-full

                    bg-cyan-400
                  "
                />

                {item}
              </div>
            ))}
          </div>

          {/* Tech */}

          <div
            className="
              flex
              flex-wrap
              gap-3

              mb-10
            "
          >
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="
                  px-4
                  py-2

                  rounded-full

                  bg-white/5

                  border
                  border-white/10

                  text-sm

                  hover:border-cyan-400/30

                  transition
                "
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Buttons */}

          <div
            className="
              flex
              gap-4
              flex-wrap
            "
          >
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="
                px-7
                py-4

                rounded-2xl

                border
                border-white/10

                hover:border-cyan-400/30

                transition
              "
            >
              Currently Working
            </a>

            
          </div>

        </div>

      </div>

    </section>
  );
}