import { IMG_CDN_URL } from "../utils/constants";

const MovieCard = ({ posterPath, movieTitle, showTitle = false }) => {
  return (
    <div className="w-48 shrink-0">
      <img alt={movieTitle} src={IMG_CDN_URL + posterPath} />

      {showTitle && (
        <p className="text-white text-center font-semibold mt-4">
          {movieTitle}
        </p>
      )}
    </div>
  );
};

export default MovieCard;
