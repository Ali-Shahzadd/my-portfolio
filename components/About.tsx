export default function About() {
  const cards = [
    {
      icon: "🧠",
      title: "AI Engineering",
      desc: "Building intelligent applications using Large Language Models, Retrieval-Augmented Generation (RAG), TensorFlow, PyTorch, and modern AI workflows.",
    },
    {
      icon: "⚡",
      title: "Full-Stack AI",
      desc: "Developing complete AI products with FastAPI, Next.js, React, TypeScript, Python, and Streamlit—from backend APIs to polished user interfaces.",
    },
    {
      icon: "📄",
      title: "Document Intelligence",
      desc: "Creating AI assistants that understand PDFs, websites, and knowledge bases using semantic search, embeddings, conversational memory, and local LLMs.",
    },
    {
      icon: "👁️",
      title: "Computer Vision",
      desc: "Building deep learning solutions for image classification, object detection, face mask detection, and computer vision applications.",
    },
  ];

  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-20">
          <p className="uppercase tracking-[0.3em] text-cyan-400 text-sm mb-4">
            ABOUT ME
          </p>

          <h2 className="text-5xl md:text-6xl font-bold mb-8">
            Turning{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              AI Ideas
            </span>{" "}
            into Production-Ready Software
          </h2>

          <p className="max-w-4xl mx-auto text-gray-400 text-lg leading-8">
            I'm <span className="text-white font-semibold">Ali Hassan</span>,
            an Artificial Intelligence undergraduate passionate about building
            AI-powered applications using Large Language Models, RAG,
            Computer Vision, Deep Learning, and modern Full-Stack technologies.
            My focus is creating intelligent software that solves real business
            problems with scalable, user-friendly experiences.
          </p>
        </div>

        {/* Expertise Cards */}

        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {cards.map((card) => (
            <div
              key={card.title}
              className="
                group
                rounded-3xl
                border
                border-white/10
                bg-white/5
                backdrop-blur-xl
                p-8
                transition-all
                duration-300
                hover:-translate-y-2
                hover:border-cyan-400/30
                hover:shadow-[0_0_40px_rgba(0,255,255,0.12)]
              "
            >
              <div className="text-5xl mb-6">{card.icon}</div>

              <h3 className="text-2xl font-semibold mb-4">
                {card.title}
              </h3>

              <p className="text-gray-400 leading-7">
                {card.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Section */}

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Education */}

          {/* <div
            className="
              rounded-3xl
              border
              border-white/10
              bg-white/5
              backdrop-blur-xl
              p-8
            "
          >
            <p className="text-cyan-400 uppercase tracking-[0.25em] text-sm mb-4">
              EDUCATION
            </p>

            <h3 className="text-3xl font-bold mb-4">
              BS Artificial Intelligence
            </h3>

            <p className="text-gray-400 leading-8">
              The Islamia University of Bahawalpur
              <br />
              7th Semester
              <br />
              CGPA: 3.30
            </p>
          </div> */}

          {/* Current Focus */}

          <div
            className="
              rounded-3xl
              border
              border-cyan-500/20
              bg-gradient-to-br
              from-cyan-500/10
              to-purple-500/10
              backdrop-blur-xl
              p-8
            "
          >
            <p className="text-cyan-400 uppercase tracking-[0.25em] text-sm mb-4">
              CURRENTLY BUILDING
            </p>

            <h3 className="text-3xl font-bold mb-4">
              NexusAI Workspace
            </h3>

            <p className="text-gray-300 leading-8 mb-6">
              An AI Knowledge Workspace combining LLMs,
              Retrieval-Augmented Generation, document intelligence,
              web research, AI report generation, presentation generation,
              and persistent AI memory into one intelligent platform.
            </p>

            <div className="flex flex-wrap gap-3">
              {[
                "LLMs",
                "RAG",
                "FastAPI",
                "Streamlit",
                "ChromaDB",
                "Ollama",
              ].map((tech) => (
                <span
                  key={tech}
                  className="
                    px-4
                    py-2
                    rounded-full
                    bg-black/30
                    border
                    border-white/10
                    text-sm
                  "
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}