function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-transparent flex items-center relative"
    >
      <div className="max-w-4xl mx-auto px-6 w-full">
        <h2 className="text-5xl font-bold text-cyan-400 text-center mb-12">
          Contact Me
        </h2>

        <form className="space-y-6">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-4 rounded-xl bg-slate-800/70 backdrop-blur-md text-white border border-slate-700 focus:border-cyan-400 outline-none"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-4 rounded-xl bg-slate-800/70 backdrop-blur-md text-white border border-slate-700 focus:border-cyan-400 outline-none"
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            className="w-full p-4 rounded-xl bg-slate-800/70 backdrop-blur-md text-white border border-slate-700 focus:border-cyan-400 outline-none"
          ></textarea>

          <button
            className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-3 rounded-xl font-semibold transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;