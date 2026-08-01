import GptMovieSuggestions from "./GptMovieSuggestions";
import GptSearchBar from "./GptSearchBar";
import { GPT_BG_URL } from "../utils/constants";

const GptSearch = () => {
  return (
    <div className="relative min-h-screen">
      <img
        className="fixed inset-0 -z-10 h-full w-full object-cover"
        src={GPT_BG_URL}
        alt="gpt-bg"
      />

      <GptSearchBar />
      <GptMovieSuggestions />
    </div>
  );
};

export default GptSearch;
