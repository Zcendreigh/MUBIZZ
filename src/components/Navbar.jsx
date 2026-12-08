//---Navbar: logo, bell at search bar
const Navbar = ({ search, setSearch }) => {
  return (
    <div>
      <header className="flex justify-between items-center pt-[62px] pr-[18px] pl-[15px]">
        <h1 className="m-0 text-white text-[32px] font-extrabold tracking-[0.08em]">
          MUBIZZ
        </h1>
        <button type="button" className="text-white text-[26px] leading-none">
          <i className="bi bi-bell-fill"></i>
        </button>
      </header>

      {/* ---Search bar */}
      <div className="flex items-center gap-2.5 w-[78%] h-8 mt-[22px] ml-[15px] px-2.5 bg-[#6e6e6e] text-white">
        <i className="bi bi-search text-[15px]"></i>
        <input
          type="text"
          placeholder="Search Movies,Series..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 min-w-0 bg-transparent outline-none text-white text-[13px] font-bold tracking-[0.03em] placeholder:text-white"
        />
      </div>
    </div>
  )
}

export default Navbar