const Shimmer = () => {
  return (
    <div className="flex gap-8 px-6 overflow-hidden pb-6">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="w-48 shrink-0 animate-pulse">
          <div className="w-full aspect-2/3 bg-[#1f1f1f] rounded-lg"></div>

          <div className="h-4 bg-[#1f1f1f] rounded mt-3"></div>
        </div>
      ))}
    </div>
  );
};

export default Shimmer;
