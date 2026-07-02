export default function Skills() {
  const categories = [
    {
      title: "🤖 Large Language Models",
      subtitle: "Building intelligent AI applications",
      color: "from-cyan-500 to-blue-500",
      skills: [
        "LLMs",
        "Retrieval-Augmented Generation (RAG)",
        "AI Agents",
        "Prompt Engineering",
        "Semantic Search",
        "Embeddings",
        "Document Intelligence",
        "Conversational AI",
      ],
    },

    {
      title: "🧠 AI & Machine Learning",
      subtitle: "Designing intelligent systems",
      color: "from-purple-500 to-pink-500",
      skills: [
        "TensorFlow",
        "PyTorch",
        "Machine Learning",
        "Deep Learning",
        "Computer Vision",
        "CNNs",
        "OpenCV",
        "Scikit-Learn",
      ],
    },

    {
      title: "⚡ Backend & AI Infrastructure",
      subtitle: "Production-ready AI systems",
      color: "from-emerald-500 to-cyan-500",
      skills: [
        "Python",
        "FastAPI",
        "Flask",
        "Django",
        "REST APIs",
        "ChromaDB",
        "FAISS",
        "Ollama",
      ],
    },

    {
      title: "🌐 Frontend & Developer Tools",
      subtitle: "Modern user experiences",
      color: "from-orange-500 to-red-500",
      skills: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Framer Motion",
        "Git",
        "GitHub",
        "Docker",
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="py-32 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-20">

          <p className="uppercase tracking-[0.35em] text-cyan-400 text-sm mb-4">
            TECHNICAL EXPERTISE
          </p>

          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Building AI with{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Modern Technologies
            </span>
          </h2>

          <p className="text-lg text-gray-400 leading-8 max-w-3xl mx-auto">
            My expertise spans Large Language Models,
            Retrieval-Augmented Generation,
            Machine Learning,
            Full-Stack Development,
            and production-ready AI systems.
          </p>

        </div>

        {/* Cards */}

        <div className="grid lg:grid-cols-2 gap-8">

          {categories.map((category) => (

            <div
              key={category.title}
              className="
                group

                relative

                overflow-hidden

                rounded-3xl

                border
                border-white/10

                bg-white/5

                backdrop-blur-xl

                p-8

                transition-all
                duration-500

                hover:-translate-y-2

                hover:border-cyan-400/30

                hover:shadow-[0_0_50px_rgba(0,255,255,0.12)]
              "
            >

              {/* Gradient */}

              <div
                className={`
                  absolute

                  inset-0

                  opacity-0

                  group-hover:opacity-100

                  transition

                  duration-500

                  bg-gradient-to-br

                  ${category.color}

                  blur-[140px]
                `}
              />

              <div className="relative z-10">

                <div
                  className={`
                    inline-block

                    rounded-full

                    bg-gradient-to-r

                    ${category.color}

                    px-5
                    py-2

                    font-semibold

                    text-white

                    mb-4
                  `}
                >
                  {category.title}
                </div>

                <p className="text-gray-400 mb-8">
                  {category.subtitle}
                </p>

                <div className="flex flex-wrap gap-3">

                  {category.skills.map((skill) => (

                    <span
                      key={skill}
                      className="
                        flex
                        items-center
                        gap-2

                        rounded-full

                        border
                        border-white/10

                        bg-black/20

                        px-4
                        py-2

                        text-sm

                        text-gray-300

                        transition-all
                        duration-300

                        hover:bg-cyan-500/10

                        hover:border-cyan-400/40

                        hover:text-white
                      "
                    >
                      <span className="w-2 h-2 rounded-full bg-cyan-400" />

                      {skill}

                    </span>

                  ))}

                </div>

              </div>

            </div>

          ))}

        </div>

        {/* Bottom Stats */}

        <div className="grid md:grid-cols-4 gap-6 mt-20">

          {[
            {
              value: "15+",
              label: "Projects Built",
            },
            
            {
              value: "20+",
              label: "Technologies",
            },
            {
              value: "∞",
              label: "Learning Mindset",
            },
          ].map((item) => (

            <div
              key={item.label}
              className="
                rounded-3xl

                border
                border-white/10

                bg-white/5

                backdrop-blur-xl

                p-8

                text-center

                transition

                hover:border-cyan-400/30
              "
            >

              <h3 className="text-4xl font-bold text-cyan-400 mb-3">
                {item.value}
              </h3>

              <p className="text-gray-400">
                {item.label}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}