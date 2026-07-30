// import { useSelector } from "react-redux";
import useMovieVideos from "../hooks/useMovieVideos";

const VideoBackground = ({ movieId }) => {
  // const trailerVideo = useSelector((store) => store.movies?.trailerVideo);

  useMovieVideos(movieId);

  return (
    <div className="w-screen aspect-video">
      <video
        src="/trailerVideo/supergirlTrailer.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="w-screen aspect-v object-cover"
      />
    </div>
  );
};

export default VideoBackground;
