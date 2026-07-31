function Experience() {
  const jobs = [
    {
      role: "Systems Administrator & Head of Operations",
      company: "Buck Press Limited",
      location: "Ghana – Liberia",
      period: "2022 – 2025",
      points: [
        "Managed IT infrastructure and operations across cross-border sites in Ghana and Liberia",
        "Administered systems, networks, and Oracle databases supporting business operations",
      ],
    },
    {
      role: "IT Officer & Post Training Manager",
      company: "Okuafopa Agribusiness Training Centre",
      location: "",
      period: "2020 – 2022",
      points: [
        "Managed IT support and systems for the training centre",
        "Oversaw post-training coordination and reporting",
      ],
    },
    {
      role: "Assistant IT Officer",
      company: "CANR, KNUST",
      location: "",
      period: "2019 – 2020",
      points: [
        "Provided IT support within the College of Agriculture and Natural Resources",
      ],
    },
  ]

  return (
    <section id="experience" className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-white transition-colors px-6 py-24">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-10">Experience</h2>
        <div className="space-y-8">
          {jobs.map((job) => (
            <div key={job.role + job.period} className="border-l-2 border-slate-300 dark:border-slate-700 pl-6">
              <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">{job.role}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-3">
                {job.company}{job.location ? ` — ${job.location}` : ""} · {job.period}
              </p>
              <ul className="text-slate-600 dark:text-slate-400 text-sm space-y-1 list-disc list-inside">
                {job.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience