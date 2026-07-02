export default function Footer() {
  const links = [
    {
      name: "GitHub",
      href: "https://github.com/Ali-Shahzadd",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/ali-hassan-3952a2290/",
    },
    {
      name: "Email",
      href: "mailto:alihassanone154@gmail.com",
    },
    {
      name: "Resume",
      href: "/resume.pdf",
    },
  ];

  return (
    <footer className="relative border-t border-white/10 mt-20">

      {/* Glow */}

      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left */}

          <div>

            <h2 className="text-3xl font-bold mb-4">

              Ali{" "}

              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Hassan
              </span>

            </h2>

            <p className="text-cyan-400 mb-4">
              AI Engineer • Full-Stack AI Developer
            </p>

            <p className="text-gray-400 leading-8 max-w-xl">
              Building intelligent software with Large Language Models,
              Retrieval-Augmented Generation, Machine Learning,
              Computer Vision, and modern web technologies.
            </p>

          </div>

          {/* Right */}

          <div className="flex lg:justify-end">

            <div>

              <h3 className="text-lg font-semibold mb-6">
                Connect
              </h3>

              <div className="flex flex-col gap-4">

                {links.map((link) => (

                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      text-gray-400

                      hover:text-cyan-400

                      transition

                      w-fit
                    "
                  >
                    {link.name} →
                  </a>

                ))}

              </div>

            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Ali Hassan.
            All rights reserved.
          </p>

          <p className="text-gray-500 text-sm">
            Designed & Built with  using Next.js, TypeScript & Tailwind CSS.
          </p>

        </div>

      </div>

    </footer>
  );
}