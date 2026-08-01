import { IMG_CDN_URL } from "../utils/constants";

const MovieCard = ({ posterPath, movieTitle, showTitle = false }) => {
  return (
    <div className="w-32 sm:w-40 md:w-48 shrink-0">
      <img alt={movieTitle} src={IMG_CDN_URL + posterPath} />

      {showTitle && (
        <p className="text-white text-center text-sm md:text-base font-semibold mt-2 md:mt-4">
          {movieTitle}
        </p>
      )}
    </div>
  );
};

export default MovieCard;
