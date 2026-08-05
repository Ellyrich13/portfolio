import { Server, Database, ShieldCheck, Wrench, Code2, TestTube2 } from 'lucide-react'
import { skillCategories } from '../data/skills'

const icons = [Server, Database, ShieldCheck, Wrench, Code2, TestTube2]

function Skills() {
  return (
    <section id="skills" className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-white transition-colors px-6 py-24">
      <div className="max-w-4xl mx-auto text-center md:text-left">
        <h2 className="text-3xl md:text-4xl font-bold mb-2 tracking-tight">Skills</h2>
        <div className="w-12 h-1 bg-teal-500 rounded-full mx-auto md:mx-0 mb-10" />
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((cat, i) => {
            const Icon = icons[i % icons.length]
            return (
              <div key={cat.title} className="bg-slate-100 dark:bg-slate-800 rounded-lg p-6 transition-colors">
                <div className="flex items-center gap-2 mb-4">
                  <Icon size={20} className="text-teal-600 dark:text-teal-400" />
                  <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-200">{cat.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm px-3 py-1 rounded-full transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills