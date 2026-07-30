// import { useSelector } from "react-redux";
import useMovieVideos from "../hooks/useMovieVideos";

const VideoBackground = ({ movieId }) => {
  // const trailerVideo = useSelector((store) => store.movies?.trailerVideo);

  useMovieVideos(movieId);

  return (
    <div className="w-screen h-screen overflow-hidden">
      <iframe
        className="w-full h-full scale-150"
        src="https://www.youtube.com/embed/2SvwX3ux_-8?autoplay=1&mute=1&controls=0"
        allow="autoplay"
      />
    </div>
  );
};

export default VideoBackground;
