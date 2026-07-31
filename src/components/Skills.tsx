function Skills() {
  const categories = [
    {
      title: "Systems & Infrastructure",
      items: ["Windows Server", "Active Directory", "Linux", "Hyper-V", "VMware"],
    },
    {
      title: "Databases",
      items: ["Oracle 11g/19c", "MySQL", "MS SQL Server"],
    },
    {
      title: "Security & Networking",
      items: ["Cisco ASA", "FortiGate"],
    },
    {
      title: "Tools & Scripting",
      items: ["PowerShell", "Python (basic)", "TeamViewer", "AnyDesk", "Microsoft 365"],
    },
  ]

  return (
    <section id="skills" className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-white transition-colors px-6 py-24">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-10">Skills</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {categories.map((cat) => (
            <div key={cat.title} className="bg-slate-100 dark:bg-slate-800 rounded-lg p-6 transition-colors">
              <h3 className="text-lg font-semibold mb-4 text-slate-700 dark:text-slate-200">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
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
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills