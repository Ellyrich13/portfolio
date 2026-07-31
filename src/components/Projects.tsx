function Projects() {
  const projects = [
    {
      title: "Professional Portfolio Website",
      description: "This site — built to showcase my IT infrastructure and systems background to recruiters.",
      tech: ["React", "TypeScript", "Tailwind CSS", "Vite"],
      status: "Live",
    },
    {
      title: "IT Operations Management Dashboard",
      description: "A frontend interface for IT support workflows — ticket management, asset inventory, and system alerts, drawing on real IT operations experience.",
      tech: ["React", "TypeScript", "Tailwind", "React Router", "Charts"],
      status: "In Progress",
    },
    {
      title: "CloudSecure — SaaS Landing Page",
      description: "A marketing site for a fictional cybersecurity SaaS company, focused on responsive layout and polished UI.",
      tech: ["React", "TypeScript", "Tailwind"],
      status: "Planned",
    },
    {
      title: "Business Inventory Management System",
      description: "A stock and sales tracking tool for small businesses — product management, supplier info, and reporting.",
      tech: ["React", "TypeScript", "Tailwind"],
      status: "Planned",
    },
    {
      title: "E-commerce Application",
      description: "A full shopping experience — product listings, cart, checkout, and authentication.",
      tech: ["React", "TypeScript", "Tailwind", "API Integration"],
      status: "Planned",
    },
    {
      title: "Healthcare Management Dashboard",
      description: "A dashboard for patient records, appointment scheduling, and analytics, using fictional data only.",
      tech: ["React", "TypeScript", "Tailwind"],
      status: "Planned",
    },
  ]

  return (
    <section id="projects" className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors px-6 py-24">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-10">Projects</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((proj) => (
            <div
              key={proj.title}
              className="block bg-white dark:bg-slate-800 rounded-lg p-6 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer border border-slate-200 dark:border-transparent"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">{proj.title}</h3>
                <span className="text-xs px-2 py-1 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400 whitespace-nowrap ml-2">
                  {proj.status}
                </span>
              </div>
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">{proj.description}</p>
              <div className="flex flex-wrap gap-2">
                {proj.tech.map((t) => (
                  <span key={t} className="bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs px-2 py-1 rounded-full">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects