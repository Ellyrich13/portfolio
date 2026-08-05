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
              progressive experience leading enterprise technology operations, infrastructure
              modernization, and Oracle database administration across Ghana and Liberia. I've directed
              IT operations across 10+ locations, supervised technical teams, and managed enterprise
              backup, disaster recovery, and cybersecurity initiatives.
            </p>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mt-4">
              Alongside my core infrastructure work, I've spent recent months building hands-on
              full-stack development skills — independently designing, building, and deploying three
              live web applications, complete with real API integration, form validation, automated
              testing, and mock authentication flows.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-3 text-slate-700 dark:text-slate-200">Education</h3>
            <ul className="text-slate-600 dark:text-slate-400 space-y-2">
              <li>MSc Computing & Information Systems — Liverpool John Moores University (results pending July 2026)</li>
              <li>BSc Information Technology — Ghana Technology University College (2020, Second Class Upper)</li>
            </ul>
            <h3 className="text-xl font-semibold mb-3 mt-6 text-slate-700 dark:text-slate-200">Certifications</h3>
            <ul className="text-slate-600 dark:text-slate-400 space-y-2">
              <li>Certified Network Security Specialist (CNSS) — ICSI, UK</li>
              <li>Information Systems Auditing, Controls & Assurance — HKUST</li>
              <li>Google IT Support Professional Certificate</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About