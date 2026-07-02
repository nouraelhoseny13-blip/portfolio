function Experience() {
  return (
    <section
      id="experience"
      className="bg-transparent py-24 relative"
    >
      <div className="max-w-5xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-cyan-400 mb-16">
          Experience
        </h2>

        <div className="relative border-l-4 border-cyan-500 pl-8 space-y-12">

          {/* Experience 1 */}
          <div className="relative bg-slate-900/80 backdrop-blur-md p-6 rounded-xl shadow-lg">
            <span className="absolute -left-[42px] top-8 w-5 h-5 rounded-full bg-cyan-400 border-4 border-slate-900"></span>

            <h3 className="text-2xl font-bold text-white">
              Frontend React Developer
            </h3>

            <p className="text-cyan-400 mt-2">
              Self Learning • 2025 - Present
            </p>

            <p className="text-slate-400 mt-4 leading-8">
              Building responsive web applications using React,
              Tailwind CSS, JavaScript, APIs and Framer Motion
              while focusing on clean UI and reusable components.
            </p>
          </div>

          {/* Experience 2 */}
          <div className="relative bg-slate-900/80 backdrop-blur-md p-6 rounded-xl shadow-lg">
            <span className="absolute -left-[42px] top-8 w-5 h-5 rounded-full bg-cyan-400 border-4 border-slate-900"></span>

            <h3 className="text-2xl font-bold text-white">
              Frontend Projects
            </h3>

            <p className="text-cyan-400 mt-2">
              Personal Projects
            </p>

            <p className="text-slate-400 mt-4 leading-8">
              Developed multiple responsive websites including a
              SaaS Landing Page and a Personal Portfolio using
              React, Tailwind CSS, Framer Motion and responsive
              design principles.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Experience;