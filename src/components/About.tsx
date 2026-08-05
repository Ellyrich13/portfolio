function About() {
  return (
    <section id="about" className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors px-6 py-24">
      <div className="max-w-4xl mx-auto text-center md:text-left">
        <h2 className="text-3xl md:text-4xl font-bold mb-2 tracking-tight">About Me</h2>
        <div className="w-12 h-1 bg-teal-500 rounded-full mx-auto md:mx-0 mb-8" />
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h3 className="text-xl font-semibold mb-3 text-slate-700 dark:text-slate-200">Who I Am</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              I'm an IT Infrastructure & Operations Manager based in Accra, Ghana, with six years of
              progressive experience leading enterprise technology, systems administration,
              and Oracle database administration across Ghana and Liberia. I'm also actively
              expanding into full-stack web development through self-directed projects like this site.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-3 text-slate-700 dark:text-slate-200">Education</h3>
            <ul className="text-slate-600 dark:text-slate-400 space-y-2">
              <li>MSc Computing & Information Systems — Liverpool John Moores University</li>
              <li>BSc Information Technology — Ghana Technology University College</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About