import MovieCard from "./MovieCard";

const MovieList = ({ listTitle, movies, showTitle = false }) => {
  if (!movies) return;

  return (
    <div className="px-6">
      {listTitle && (
        <h1 className="text-2xl py-4 text-white font-semibold">{listTitle}</h1>
      )}

      <div className="flex overflow-x-scroll pb-6">
        <div className="flex gap-8">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              posterPath={movie.poster_path}
              movieTitle={movie.title}
              showTitle={showTitle}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
export default MovieList;
