const VideoTitle = ({ title, overview }) => {
  return (
    <div className="absolute top-0 left-0 z-20 w-screen aspect-video pt-[25%] px-24 bg-linear-to-r from-black/50 text-white">
      <h1 className="text-6xl font-bold">{title}</h1>
      <p className="py-6 text-base w-1/3">{overview}</p>

      <div className="flex">
        <button className="flex items-center gap-2 text-black rounded-full font-semibold cursor-pointer hover:bg-white/80 bg-white text-lg px-6 py-2.5 my-2 mx-2">
          ▶ Play
        </button>
        <button className="flex items-center gap-2 text-white rounded-full font-semibold cursor-pointer bg-gray-600/50 hover:bg-gray-600/40 text-lg px-6 py-2.5 my-2 mx-2">
          More Info
        </button>
      </div>
    </div>
  );
};

export default VideoTitle;
