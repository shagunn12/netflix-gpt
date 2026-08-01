import { useSelector } from "react-redux";
import MovieList from "../components/MovieList";
import MovieShimmer from "../components/Shimmer";

const GptMovieSuggestions = () => {
  const { movieNames, movieResults, isLoading } = useSelector(
    (store) => store.gpt,
  );

  if (!movieNames && !isLoading) return null;

  return (
    <div className="mt-32 px-8 py-6 text-white bg-black/70">
      <h1 className="text-3xl text-center font-bold tracking-tight mb-6">
        NetflixGPT Picks For You ❤️
      </h1>

      {isLoading ? (
        <MovieShimmer />
      ) : (
        <MovieList movies={movieResults} showTitle={true} />
      )}
    </div>
  );
};

export default GptMovieSuggestions;
