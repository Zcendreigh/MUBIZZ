import { useState } from "react"
import Navbar from "./components/Navbar"
import Incoming from "./components/Incoming"
import Hero from "./components/Hero"
import GenreRow from "./components/GenreRow"
import Footer from "./components/Footer"
import { incoming, featured, rows } from "./data/movies"

const App = () => {
  //---States
  const [search, setSearch] = useState("")
  const [inList, setInList] = useState(false)

  //---Functions---
  // Toggle ng My List button
  const toggleList = () => {
    setInList(!inList)
  }

  //---Filter ng movies base sa sinearch
  const filteredRows = rows
    .map((row) => ({
      ...row,
      movies: row.movies.filter((movie) =>
        movie.title.toLowerCase().includes(search.toLowerCase())
      ),
    }))
    .filter((row) => row.movies.length > 0)

  return (
    <div className="flex justify-center items-center h-screen overflow-hidden bg-black">
      <main className="relative w-full max-w-[393px] h-full max-h-[852px] bg-[#111] overflow-hidden">
        <div className="h-full overflow-y-auto pb-[110px] no-scrollbar">
          <Navbar search={search} setSearch={setSearch} />
          <Incoming slides={incoming} />
          <Hero
            title={featured.title}
            image={featured.image}
            inList={inList}
            toggleList={toggleList}
          />

          {/* ---Dito gagamitin yung .map() para sa mga rows */}
          {filteredRows.map((row) => (
            <GenreRow key={row.id} name={row.name} movies={row.movies} />
          ))}

          {filteredRows.length === 0 && (
            <p className="mt-10 text-center text-white">No movies found.</p>
          )}
        </div>

        <Footer />
      </main>
    </div>
  )
}

export default App