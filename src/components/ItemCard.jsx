//---ItemCard:title at year
const ItemCard = ({ title, year, image }) => {
  return (
    <div className="shrink-0 basis-[116px]">
      <div className="w-[116px] h-[120px] bg-[#2b2b2b] overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover" />
      </div>
      <p className="mt-1.5 text-white text-xs font-bold leading-[1.15] tracking-[0.03em] line-clamp-3 font-['Josefin_Sans']">
        {title}
        <br />({year})
      </p>
    </div>
  )
}

export default ItemCard