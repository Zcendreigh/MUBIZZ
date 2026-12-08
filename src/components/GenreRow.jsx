import ItemCard from "./ItemCard"

//---GenreRow: title ng genre + mga poster
const GenreRow = ({ name, movies }) => {
  return (
    <section className="mt-[34px]">
      <h2 className="mb-2.5 ml-2.5 text-white text-[17px] font-bold tracking-[0.04em]">
        {name}
      </h2>

      <div className="flex gap-3.5 px-2.5 overflow-x-auto no-scrollbar">
        {/* ---destructuring inside the callback */}
        {movies.map((movie) => {
          const { id, title, year, image } = movie
          return <ItemCard key={id} title={title} year={year} image={image} />
        })}
      </div>
    </section>
  )
}

export default GenreRow