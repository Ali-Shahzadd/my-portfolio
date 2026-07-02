"use client";

import ProjectPreview from "./ProjectPreview";

interface Project {
  title: string;
  subtitle: string;
  category: string;
  description: string;
  image: string;
  video?: string;
  github: string;
  tech: string[];
  highlights: string[];
}

interface Props {
  project: Project;
}

export default function ProjectCard({ project }: Props) {
  return (
    <div
      className="
        group

        rounded-[28px]

        overflow-hidden

        bg-white/5

        border
        border-white/10

        backdrop-blur-2xl

        transition-all
        duration-500

        hover:-translate-y-2
        hover:border-cyan-400/30

        hover:shadow-[0_0_50px_rgba(0,255,255,0.12)]
      "
    >
      <ProjectPreview
        image={project.image}
        video={project.video}
        title={project.title}
      />

      <div className="p-7">

        <p
          className="
            text-cyan-400

            uppercase

            tracking-[0.25em]

            text-xs

            mb-3
          "
        >
          {project.category}
        </p>

        <h3
          className="
            text-3xl

            font-bold

            mb-2
          "
        >
          {project.title}
        </h3>

        <p
          className="
            text-purple-300

            mb-5
          "
        >
          {project.subtitle}
        </p>

        <p
          className="
            text-gray-400

            leading-7

            mb-7
          "
        >
          {project.description}
        </p>

        {/* Features */}

        <div
          className="
            flex
            flex-wrap
            gap-2

            mb-8
          "
        >
          {project.highlights
            .slice(0, 4)
            .map((feature) => (
              <span
                key={feature}
                className="
                  px-3
                  py-2

                  rounded-full

                  bg-cyan-500/10

                  border
                  border-cyan-400/20

                  text-xs

                  text-cyan-300
                "
              >
                {feature}
              </span>
            ))}
        </div>

        {/* Tech */}

        <div
          className="
            flex
            flex-wrap
            gap-2

            mb-8
          "
        >
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="
                px-3
                py-2

                rounded-full

                border
                border-white/10

                bg-white/5

                text-xs

                text-gray-300
              "
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Buttons */}

        <div className="flex gap-3">

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="
              flex-1

              text-center

              py-3

              rounded-xl

              border
              border-white/10

              hover:border-cyan-400/30

              transition
            "
          >
            GitHub
          </a>

          

        </div>

      </div>
    </div>
  );
}