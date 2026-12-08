import { useState } from 'react'

function Carousel({ slides }) {
  const [index, setIndex] = useState(0)
  const slide = slides[index]

  const next = () => setIndex((index + 1) % slides.length)
  const prev = () => setIndex((index - 1 + slides.length) % slides.length)

  return (
    <div className="px-4 pt-3">
      <div className={`relative flex h-36 flex-col items-center justify-center rounded-2xl bg-linear-to-r ${slide.colors} text-white`}>
        <p className="text-3xl font-extrabold">{slide.title}</p>
        <p className="text-sm">{slide.subtitle}</p>
        <button onClick={prev} className="absolute left-2 rounded-full bg-black/30 px-2 text-xl">‹</button>
        <button onClick={next} className="absolute right-2 rounded-full bg-black/30 px-2 text-xl">›</button>
      </div>
    </div>
  )
}

export default Carousel
