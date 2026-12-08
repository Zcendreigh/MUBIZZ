//---Hero: malaking banner na may Play at My List
const Hero = ({ title, image, inList, toggleList }) => {
  return (
    <section className="relative mt-[25px] h-[210px] bg-[#2b2b2b] overflow-hidden">
      <img src={image} alt={title} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent"></div>

      <div className="absolute left-5 bottom-3.5 flex gap-2 z-10">
        <button
          type="button"
          className="h-6 px-3.5 bg-[#787878]/90 text-white text-[11px] font-bold tracking-[0.04em] hover:bg-[#969696]"
        >
          Play
        </button>
        <button
          type="button"
          onClick={toggleList}
          className="h-6 px-3.5 bg-[#787878]/90 text-white text-[11px] font-bold tracking-[0.04em] hover:bg-[#969696]"
        >
          {inList ? "In List" : "My List"}
        </button>
      </div>
    </section>
  )
}

export default Hero