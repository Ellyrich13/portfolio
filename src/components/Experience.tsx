import { jobs } from '../data/experience'

function Experience() {
  return (
    <section id="experience" className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-white transition-colors px-6 py-24">
      <div className="max-w-4xl mx-auto text-center md:text-left">
        <h2 className="text-3xl md:text-4xl font-bold mb-2 tracking-tight">Experience</h2>
        <div className="w-12 h-1 bg-teal-500 rounded-full mx-auto md:mx-0 mb-10" />
        <div className="space-y-8">
          {jobs.map((job) => (
            <div key={job.role + job.period} className="border-l-2 border-slate-300 dark:border-slate-700 pl-6">
              <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">{job.role}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-3">
                {job.company}{job.location ? ` — ${job.location}` : ''} · {job.period}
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