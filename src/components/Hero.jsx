import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-transparent flex items-center relative"
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* Left */}
        <div>
          <p className="text-cyan-400 text-lg mb-3">
            👋 Hello, I'm
          </p>

          <h1 className="text-6xl lg:text-7xl font-extrabold leading-tight">
            <span className="text-white">Noura</span>
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              El-Hoseny
            </span>
          </h1>

          <h2 className="text-2xl text-slate-300 mt-6">
            Frontend React Developer
          </h2>

          <p className="text-slate-400 mt-6 leading-8 max-w-lg">
            Passionate Frontend Developer specializing in React,
            JavaScript, Tailwind CSS, and creating modern,
            responsive web applications with beautiful user experiences.
          </p>

          {/* Buttons */}
          <div className="flex gap-4 mt-8">
            <a
              href="#projects"
              className="px-7 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-semibold transition duration-300 shadow-lg hover:shadow-cyan-500/40"
            >
              View Projects
            </a>

            <a
              href="/cv.pdf"
              download
              className="px-7 py-3 rounded-xl border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white transition duration-300"
            >
              Download CV
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex gap-5 mt-8">
            <a
              href="https://github.com/nouraelhoseny13-blip"
              target="_blank"
              rel="noreferrer"
              className="w-12 h-12 rounded-full border border-slate-600 flex items-center justify-center text-white hover:bg-cyan-500 hover:border-cyan-500 transition duration-300"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="https://www.linkedin.com/in/noura-elhoseny-ba59212aa/"
              target="_blank"
              rel="noreferrer"
              className="w-12 h-12 rounded-full border border-slate-600 flex items-center justify-center text-white hover:bg-cyan-500 hover:border-cyan-500 transition duration-300"
            >
              <FaLinkedin size={22} />
            </a>
          </div>
        </div>

        {/* Right */}
        <div className="flex justify-center">
          <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-cyan-400 shadow-2xl shadow-cyan-500/30">
            <motion.img
              src="/girl.png"
              alt="Noura"
              className="w-full h-full object-cover"
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;