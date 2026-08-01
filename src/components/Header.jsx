import { useState, useEffect } from "react";
import UserDropDown from "./UserDropDown";
import { useSelector, useDispatch } from "react-redux";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../utils/firebase";
import { addUser, removeUser } from "../utils/userSlice";
import { useNavigate } from "react-router-dom";
import {
  LOGO_URL,
  SUPPORTED_LANGUAGES,
  USERICON_URL,
} from "../utils/constants";
import { toggleGptSearchView } from "../utils/gptSlice";
import { changeLanguage } from "../utils/configSlice";
import netflixGptLogo from "../assets/netflixGPTLogo.png";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const user = useSelector((store) => store.user);
  const isGptSearchPage = useSelector((store) => store.gpt.showGptSearch);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const toggleDropDownMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleGptSearchClick = () => {
    dispatch(toggleGptSearchView());
  };

  const handleLanguageChange = (e) => {
    dispatch(changeLanguage(e.target.value));
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        // Sign In
        const { uid, email, displayName } = user;
        dispatch(
          addUser({
            uid: uid,
            email: email,
            displayName: displayName,
          }),
        );
        navigate("/browse");
      } else {
        // Sign Out
        dispatch(removeUser());
        navigate("/");
      }
    });

    // Unsubscribe when component unmount
    return () => unsubscribe();
  }, []);

  return (
    <div className="absolute z-50 w-full flex flex-row items-center justify-between px-3 sm:px-4 md:px-8 pt-4 pb-2 bg-linear-to-b from-black">
      <img
        className="w-24 sm:w-28 md:w-40 h-10 sm:h-12 md:h-16 object-contain shrink-0"
        src={isGptSearchPage ? netflixGptLogo : LOGO_URL}
        alt="logo"
      />

      {user && (
        <div className="flex h-10 sm:h-12 md:h-16 items-center justify-end relative gap-1.5 sm:gap-2 md:gap-4">
          {isGptSearchPage && (
            <select
              onChange={handleLanguageChange}
              className="h-8 sm:h-9 max-w-20 sm:max-w-none px-1 sm:px-2 bg-[#bd1c1c] text-white text-xs sm:text-sm font-semibold rounded-lg cursor-pointer"
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.identifier} value={lang.identifier}>
                  {lang.name}
                </option>
              ))}
            </select>
          )}

          <button
            className="h-8 sm:h-9 px-2 bg-[#0a48ad] text-white text-xs sm:text-sm font-semibold rounded-lg cursor-pointer hover:bg-[#0a48ad]/80 whitespace-nowrap"
            onClick={handleGptSearchClick}
          >
            {isGptSearchPage ? "Home Page" : "GPT Search"}
          </button>

          <h1 className="hidden md:block font-bold text-white">
            {user.displayName}
          </h1>

          <div className="relative shrink-0">
            <img
              className="w-8 h-8 sm:w-9 sm:h-9 md:w-12 md:h-12 rounded-xl cursor-pointer"
              src={USERICON_URL}
              alt="userIcon"
              onClick={toggleDropDownMenu}
            />

            {isOpen && <UserDropDown user={user} />}
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;
