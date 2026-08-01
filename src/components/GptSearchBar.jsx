import { useSelector, useDispatch } from "react-redux";
import lang from "../utils/languageConstants";
import { useRef } from "react";
import groq from "../utils/groq";
import { API_OPTIONS } from "../utils/constants";
import { addGptMovieResult, setGptLoading } from "../utils/gptSlice";

const GptSearchBar = () => {
  const dispatch = useDispatch();
  const langKey = useSelector((store) => store.config.language);
  const searchText = useRef(null);

  // Search movie in TMDB
  const searchMovieTMDB = async (movie) => {
    const data = await fetch(
      "https://api.themoviedb.org/3/search/movie?query=" +
        movie +
        "&include_adult=false&language=en-US&page=1",
      API_OPTIONS,
    );

    const json = await data.json();

    return json.results[0];
  };

  const handleGptSearchClick = async () => {
    dispatch(setGptLoading(true));
    try {
      const response = await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "system",
            content:
              "You are a movie recommendation assistant. Return only the movie names separated by commas.",
          },
          {
            role: "user",
            content: searchText.current.value,
          },
        ],
      });

      const gptMovies = response.choices[0].message.content.split(",");

      const promiseArray = gptMovies.map((movie) => searchMovieTMDB(movie));
      const tmdbResults = await Promise.all(promiseArray);
      dispatch(
        addGptMovieResult({ movieNames: gptMovies, movieResults: tmdbResults }),
      );
    } catch (error) {
      console.error(error);
    } finally {
      dispatch(setGptLoading(false));
    }
  };

  return (
    <div className="pt-[35%] md:pt-[10%] flex justify-center px-4 md:px-0">
      <form
        className="w-full md:w-1/2 bg-black grid grid-cols-12 rounded-2xl ring-2 ring-blue-400/50"
        onSubmit={(e) => e.preventDefault()}
      >
        <input
          ref={searchText}
          type="text"
          className="p-3 m-2 md:m-4 bg-white col-span-8 md:col-span-9 rounded-lg min-w-0"
          placeholder={lang[langKey].gptSearchPlaceholder}
        ></input>
        <button
          className="col-span-4 md:col-span-3 px-2 md:px-4 cursor-pointer m-2 md:m-4 bg-red-700 hover:bg-red-700/90 text-white rounded-lg text-sm md:text-base"
          onClick={handleGptSearchClick}
        >
          {lang[langKey].search}
        </button>
      </form>
    </div>
  );
};

export default GptSearchBar;
