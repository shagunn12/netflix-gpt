import { useSelector } from "react-redux";
import MovieList from "./MovieList";

const SecondaryContainer = () => {
  const movies = useSelector((store) => store.movies);

  return (
    <div className="bg-black">
      <div className="-mt-12 sm:-mt-16 md:-mt-24 pl-2 sm:pl-4 md:pl-12 relative z-50">
        <MovieList listTitle="Now Playing" movies={movies.nowPlayingMovies} />
        <MovieList listTitle="Top Rated" movies={movies.topRatedMovies} />
        <MovieList listTitle="Upcoming Movies" movies={movies.upcomingMovies} />
        <MovieList listTitle="Popular" movies={movies.popularMovies} />
      </div>
    </div>
  );
};

export default SecondaryContainer;
