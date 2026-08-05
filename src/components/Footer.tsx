function Footer() {
  return (
    <footer className="bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400 text-center py-8 px-6 transition-colors border-t border-slate-200 dark:border-slate-800">
      <p className="text-sm">
        © {new Date().getFullYear()} Elliot Ashietey Hammond. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer