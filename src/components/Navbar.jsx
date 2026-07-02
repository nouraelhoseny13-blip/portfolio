function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-slate-900/80 backdrop-blur-md z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-2xl font-bold text-cyan-400">
          Noura
        </h1>

        <ul className="flex gap-8 text-white">

          <li>
            <a href="#home" className="hover:text-cyan-400 transition scroll-smooth">
              Home
            </a>
          </li>

          <li>
            <a href="#about" className="hover:text-cyan-400 transition scroll-smooth">
              About
            </a>
          </li>

          <li>
            <a href="#skills" className="hover:text-cyan-400 transition scroll-smooth">
              Skills
            </a>
          </li>

          <li>
            <a href="#projects" className="hover:text-cyan-400 transition scroll-smooth">
              Projects
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-cyan-400 transition scroll-smooth">
              Contact
            </a>
          </li>

        </ul>

      </div>
    </nav>
  );
}

export default Navbar;