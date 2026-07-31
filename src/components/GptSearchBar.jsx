import { useSelector } from "react-redux";
import lang from "../utils/languageConstants";

const GptSearchBar = () => {
  const langKey = useSelector((store) => store.config.language);

  return (
    <div className="pt-[10%] flex justify-center">
      <form className="w-1/2  bg-black grid grid-cols-12">
        <input
          type="text"
          className="p-3 m-4 bg-white col-span-9 rounded-lg"
          placeholder={lang[langKey].gptSearchPlaceholder}
        ></input>
        <button className="col-span-3 px-4 cursor-pointer m-4 bg-red-700 hover:bg-red-700/90 text-white rounded-lg">
          {lang[langKey].search}
        </button>
      </form>
    </div>
  );
};

export default GptSearchBar;
