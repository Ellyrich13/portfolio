import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { slides } from '../data/gallery'

function Gallery() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="bg-white dark:bg-slate-900 transition-colors px-6 py-24">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-2 tracking-tight text-slate-900 dark:text-white">Career Highlights</h2>
        <div className="w-12 h-1 bg-teal-500 rounded-full mb-10" />
        <div className="relative rounded-xl overflow-hidden shadow-lg">
          {slides.map((slide, i) => (
            <div
              key={slide.caption}
              className={`transition-opacity duration-700 ${
                i === current ? 'opacity-100' : 'opacity-0 absolute inset-0'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.caption}
                className="w-full h-80 md:h-[28rem] object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                <p className="text-white text-lg font-semibold">{slide.caption}</p>
              </div>
            </div>
          ))}

          <button
            onClick={() => setCurrent((current - 1 + slides.length) % slides.length)}
            aria-label="Previous slide"
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white w-10 h-10 rounded-full flex items-center justify-center transition"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => setCurrent((current + 1) % slides.length)}
            aria-label="Next slide"
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white w-10 h-10 rounded-full flex items-center justify-center transition"
          >
            <ChevronRight size={20} />
          </button>

          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`w-2 h-2 rounded-full transition ${
                  i === current ? 'bg-white' : 'bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Gallery