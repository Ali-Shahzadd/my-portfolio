export default function Contact() {
  const links = [
    {
      title: "Email",
      value: "alihassanone154@gmail.com", // Replace with your email
      href: "mailto:alihassanone154@gmail.com",
    },
    {
      title: "GitHub",
      value: "github.com/Ali-Shahzadd",
      href: "https://github.com/Ali-Shahzadd",
    },
    {
      title: "LinkedIn",
      value: "https://www.linkedin.com/in/ali-hassan-3952a2290/", // Replace with your LinkedIn
      href: "https://www.linkedin.com/in/ali-hassan-3952a2290/",
    },
  ];

  return (
    <section
      id="contact"
      className="py-32 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <div
          className="
            rounded-[40px]
            border
            border-white/10
            bg-white/5
            backdrop-blur-2xl
            overflow-hidden
            relative
          "
        >
          {/* Glow */}

          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[160px]" />

          <div className="relative z-10 p-12 md:p-20">

            {/* Heading */}

            <div className="text-center mb-16">

              <p className="uppercase tracking-[0.3em] text-cyan-400 text-sm mb-4">
                LET'S CONNECT
              </p>

              <h2 className="text-5xl md:text-6xl font-bold leading-tight mb-8">
                Let's Build the Next
                <br />

                <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  AI Product Together
                </span>
              </h2>

              <p className="text-lg text-gray-400 max-w-3xl mx-auto leading-8">
                Whether you're building an AI startup,
                integrating Large Language Models,
                creating intelligent automation,
                or developing a modern web application,
                I'd love to help turn your idea into reality.
              </p>

            </div>

            {/* Availability */}

            <div className="flex justify-center mb-16">

              <div
                className="
                  rounded-full
                  border
                  border-emerald-500/30
                  bg-emerald-500/10
                  px-6
                  py-3
                  text-emerald-400
                  font-medium
                "
              >
                ● Available for Freelance & Remote Opportunities
              </div>

            </div>

            {/* Contact Cards */}

            <div className="grid md:grid-cols-3 gap-6 mb-16">

              {links.map((item) => (

                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    group

                    rounded-3xl

                    border
                    border-white/10

                    bg-black/20

                    backdrop-blur-xl

                    p-8

                    transition-all
                    duration-300

                    hover:-translate-y-2

                    hover:border-cyan-400/30

                    hover:shadow-[0_0_40px_rgba(0,255,255,0.12)]
                  "
                >

                  <p className="text-cyan-400 text-sm uppercase tracking-widest mb-3">
                    {item.title}
                  </p>

                  <p className="text-white break-all">
                    {item.value}
                  </p>

                </a>

              ))}

            </div>

            {/* CTA Buttons */}

            <div className="flex flex-wrap justify-center gap-4">

              <a
                href="mailto:alihassanone154@gmail.com"
                className="
                  px-8
                  py-4

                  rounded-full

                  bg-gradient-to-r

                  from-cyan-500

                  to-purple-500

                  font-semibold

                  transition-all

                  hover:scale-105

                  hover:shadow-[0_0_40px_rgba(0,255,255,0.3)]
                "
              >
                Contact →
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                className="
                  px-8
                  py-4

                  rounded-full

                  border
                  border-white/10

                  bg-white/5

                  backdrop-blur-xl

                  transition-all

                  hover:border-cyan-400/30
                "
              >
                Download Resume
              </a>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}