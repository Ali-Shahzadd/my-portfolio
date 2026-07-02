"use client";

import FeaturedProject from "./FeaturedProject";
import ProjectCard from "./ProjectCard";
import { projects } from "./projectData";

export default function Projects() {
  const featuredProject = projects.find(
    (project) => project.featured
  );

  const otherProjects = projects.filter(
    (project) => !project.featured
  );

  return (
    <section
      id="projects"
      className="relative py-32 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-24">

          <span
            className="
              inline-block

              px-5
              py-2

              rounded-full

              bg-cyan-500/10

              border
              border-cyan-500/20

              text-cyan-300

              uppercase

              tracking-[0.3em]

              text-xs

              mb-6
            "
          >
            FEATURED WORK
          </span>

          <h2
            className="
              text-5xl
              md:text-6xl
              font-bold
              mb-6
            "
          >
            Selected{" "}

            <span
              className="
                bg-gradient-to-r
                from-cyan-400
                via-blue-400
                to-purple-400

                bg-clip-text

                text-transparent
              "
            >
              Projects
            </span>
          </h2>

          <p
            className="
              text-gray-400

              text-lg

              max-w-3xl

              mx-auto

              leading-8
            "
          >
            A collection of AI products focused on
            document intelligence, Retrieval-Augmented
            Generation, Large Language Models,
            automation, and intelligent knowledge
            systems.
          </p>

        </div>

        {/* Featured Project */}

        {featuredProject && (
          <FeaturedProject
            project={featuredProject}
          />
        )}

        {/* Other Projects */}

        <div className="mt-24">

          <div
            className="
              flex

              items-center

              justify-between

              mb-10

              flex-wrap

              gap-4
            "
          >
            <div>

              <h3
                className="
                  text-3xl

                  font-bold
                "
              >
                More Projects
              </h3>

              <p
                className="
                  text-gray-400

                  mt-2
                "
              >
                AI tools, assistants and intelligent
                applications.
              </p>

            </div>

            <div
              className="
                text-sm

                text-cyan-400

                border

                border-cyan-500/20

                px-4

                py-2

                rounded-full
              "
            >
              {otherProjects.length} Projects
            </div>

          </div>

          <div
            className="
              grid

              lg:grid-cols-2

              gap-8
            "
          >
            {otherProjects.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}