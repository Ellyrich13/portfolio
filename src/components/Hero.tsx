function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-white px-6 pt-20 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=2000&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-slate-900/80" />

      <div className="relative z-10 flex flex-col items-center text-center md:text-left">
        <img
          src={`${import.meta.env.BASE_URL}profile.jpg`}
          alt="Elliot Ashietey Hammond"
          className="w-32 h-32 rounded-full object-cover object-top mb-6 border-4 border-white/20"
        />
        <h1 className="text-5xl md:text-6xl font-bold mb-3 tracking-tight">Elliot Ashietey Hammond</h1>
        <p className="text-xl text-slate-200 mb-8">
          IT Infrastructure & Operations Manager
        </p>
        <p className="text-slate-300 max-w-xl text-center mb-8">
          Six years of experience across systems administration, IT infrastructure,
          and Oracle database administration in Ghana and Liberia.
        </p>
        <a
          href={`${import.meta.env.BASE_URL}resume.pdf`}
          download
          className="bg-white text-slate-900 px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition"
        >
          Download Resume
        </a>
      </div>
    </section>
  )
}

export default Hero