import { FaGithub, FaExternalLinkAlt, FaCode } from "react-icons/fa";

function Projects() {
  const projects = [
    {
      title: "SaaS Landing Page",
      description:
        "A modern responsive landing page built with React and Tailwind CSS.",
      image: "/saas.png",
      github: "https://github.com/nouraelhoseny13-blip/saas-landing-page",
      live: "https://saas-landing-page-umber-kappa.vercel.app",
      coming: false,
    },
    {
      title: "Portfolio Website",
      description:
        "My personal portfolio built with React, Tailwind CSS and Framer Motion.",
      image: "/portfolio.png",
      github: "https://github.com/nouraelhoseny13-blip/portfolio",
      live: "https://portfolio-gray-two-gkmk006nhr.vercel.app",
      coming: false,
    },
    {
      title: "Next Project",
      description:
        "Currently working on exciting frontend projects using React, APIs and modern UI design.",
      github: "https://github.com/nouraelhoseny13-blip",
      live: "",
      coming: true,
    },
  ];

  return (
    <section
      id="projects"
      className="bg-transparent py-28 scroll-mt-20 relative"
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-cyan-400 text-center mb-16">
          My Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {projects.map((project, i) => (
            <div
              key={i}
              className="bg-slate-900/80 backdrop-blur-md rounded-2xl overflow-hidden border border-slate-700 hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300 shadow-xl flex flex-col"
            >

              {project.coming ? (
                <div className="h-52 flex flex-col items-center justify-center bg-gradient-to-br from-cyan-600 via-blue-600 to-indigo-700 text-white">
                  <FaCode className="text-6xl mb-4 animate-pulse" />
                  <h3 className="text-2xl font-bold">Coming Soon</h3>
                </div>
              ) : (
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-52 object-cover"
                />
              )}

              <div className="p-6 flex flex-col flex-1">

                <h3 className="text-2xl font-bold text-white">
                  {project.title}
                </h3>

                <p className="text-slate-400 mt-4 mb-6 flex-1 leading-7">
                  {project.description}
                </p>

                <div className="flex gap-3 mt-auto">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-5 py-3 bg-cyan-500 rounded-lg text-white hover:bg-cyan-600 transition"
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  {!project.coming && project.live ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 px-5 py-3 border border-cyan-500 rounded-lg text-cyan-400 hover:bg-cyan-500 hover:text-white transition"
                    >
                      <FaExternalLinkAlt />
                      Live Demo
                    </a>
                  ) : (
                    <button
                      disabled
                      className="flex-1 px-5 py-3 rounded-lg border border-slate-600 text-slate-500 cursor-not-allowed"
                    >
                      No Live Yet
                    </button>
                  )}

                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;