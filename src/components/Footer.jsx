//---Footer: floating navigation below
const Footer = () => {
  return (
    <nav className="absolute left-1/2 bottom-[18px] -translate-x-1/2 w-[calc(100%-32px)] h-[54px] bg-[#d9d9d9] rounded-[30px] flex justify-around items-center z-10 text-black text-[26px] leading-none">
      <button type="button"><i className="bi bi-house-fill"></i></button>
      <button type="button"><i className="bi bi-compass-fill"></i></button>
      <button type="button"><i className="bi bi-plus-circle"></i></button>
      <button type="button"><i className="bi bi-download"></i></button>
      <button type="button"><i className="bi bi-person-circle"></i></button>
    </nav>
  )
}

export default Footer