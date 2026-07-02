function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Tailwind CSS",
    "Git",
    "GitHub",
    "Responsive Design",
  ];

  return (
    <section
      id="skills"
      className="min-h-screen bg-transparent flex items-center relative"
    >
      <div className="max-w-6xl mx-auto px-6 w-full">

        <h2 className="text-5xl font-bold text-cyan-400 mb-10">
          My Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill) => (
            <div
              key={skill}
              className="bg-slate-800/70 backdrop-blur-md p-6 rounded-xl text-center text-white border border-cyan-500 hover:bg-cyan-500 transition duration-300"
            >
              {skill}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;