const VideoTitle = ({ title, overview }) => {
  return (
    <div className="absolute top-0 left-0 z-20 w-screen aspect-video pt-[65%] md:pt-[25%] px-4 md:px-24 bg-linear-to-r from-black/50 text-white">
      <h1 className="text-2xl sm:text-3xl md:text-6xl font-bold">{title}</h1>
      <p className="py-2 md:py-6 text-xs sm:text-sm md:text-base w-2/3 md:w-1/3">
        {overview}
      </p>

      <div className="flex">
        <button className="flex items-center gap-1 md:gap-2 text-black rounded-full font-semibold cursor-pointer hover:bg-white/80 bg-white text-sm md:text-lg px-3 md:px-6 py-1.5 md:py-2.5 my-2 mx-1 md:mx-2">
          ▶ Play
        </button>
        <button className="flex items-center gap-1 md:gap-2 text-white rounded-full font-semibold cursor-pointer bg-gray-600/50 hover:bg-gray-600/40 text-sm md:text-lg px-3 md:px-6 py-1.5 md:py-2.5 my-2 mx-1 md:mx-2">
          More Info
        </button>
      </div>
    </div>
  );
};

export default VideoTitle;
