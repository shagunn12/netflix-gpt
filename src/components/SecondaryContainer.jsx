import { useSelector } from "react-redux";
import MovieList from "./MovieList";

const SecondaryContainer = () => {
  const movies = useSelector((store) => store.movies);

  return (
    <div className="bg-black">
      <div className="-mt-24 pl-12 relative z-50">
        <MovieList listTitle="Now Playing" movies={movies.nowPlayingMovies} />
        <MovieList listTitle="Top Rated" movies={movies.topRatedMovies} />
        <MovieList listTitle="Upcoming Movies" movies={movies.upcomingMovies} />
        <MovieList listTitle="Trending" movies={movies.nowPlayingMovies} />
        <MovieList listTitle="Popular" movies={movies.popularMovies} />
      </div>
    </div>
  );
};

export default SecondaryContainer;
