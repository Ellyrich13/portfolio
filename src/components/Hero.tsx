function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-slate-900 text-slate-900 dark:text-white transition-colors px-6">
      <img
        src="/profile.jpg"
        alt="Elliot Ashietey Hammond"
        className="w-32 h-32 rounded-full object-cover object-top mb-6 border-4 border-slate-200 dark:border-slate-700"
      />
      <h1 className="text-5xl font-bold mb-4">Elliot Ashietey Hammond</h1>
      <p className="text-xl text-slate-600 dark:text-slate-300 mb-8">
        Systems Administrator & IT Infrastructure Specialist
      </p>
      <p className="text-slate-500 dark:text-slate-400 max-w-xl text-center mb-8">
        Six years of experience across systems administration, IT infrastructure,
        and Oracle database administration in Ghana and Liberia.
      </p>
      <a
        href="/resume.pdf"
        download
        className="bg-slate-800 dark:bg-white text-white dark:text-slate-900 px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition"
      >
        Download Resume
      </a>
    </section>
  )
}

export default Hero