import { useState } from "react"

//---Incoming: trailer strip na may dots
const Incoming = ({ slides }) => {
  const [current, setCurrent] = useState(0)

  //---Kunin yung slide na naka-show ngayon
  const { title, image } = slides[current]

  return (
    <div className="relative mt-3 mx-[15px] h-[110px] border-2 border-[#1e88ff] bg-[#2b2b2b] overflow-hidden">
      <img src={image} alt={title} className="w-full h-full object-cover" />

      <span className="absolute left-2 bottom-1.5 text-white text-[13px] font-bold tracking-[0.08em]">
        INCOMING
      </span>

      {/* ---Dots, pwedeng pindutin */}
      <div className="absolute right-2 bottom-1.5 flex gap-1">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setCurrent(index)}
            className={`w-3.5 h-[3px] ${index === current ? "bg-white" : "bg-white/40"}`}
          ></button>
        ))}
      </div>
    </div>
  )
}

export default Incoming