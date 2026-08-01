import { useState, useEffect } from "react";
import UserDropDown from "./UserDropDown";
import { useSelector } from "react-redux";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../utils/firebase";
import { useDispatch } from "react-redux";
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

      // Unsubscribe when component unmount
      return () => unsubscribe();
    });
  }, []);

  return (
    <div className="flex justify-between w-screen items-center absolute px-8 py-2 bg-linear-to-b from-black z-50">
      <img
        className="w-40"
        src={isGptSearchPage ? netflixGptLogo : LOGO_URL}
        alt="logo"
      />

      {user && (
        <div className="flex items-center relative m-5">
          {isGptSearchPage && (
            <select
              onChange={handleLanguageChange}
              className="px-2 py-1.5 m-4 bg-[#bd1c1c] text-white font-semibold rounded-lg cursor-pointer hover:bg-[#0a48ad]/80"
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.identifier} value={lang.identifier}>
                  {lang.name}
                </option>
              ))}
            </select>
          )}
          <button
            className="px-2 py-1 m-4 bg-[#0a48ad] text-white font-semibold rounded-lg cursor-pointer hover:bg-[#0a48ad]/80"
            onClick={handleGptSearchClick}
          >
            {isGptSearchPage ? "Home Page" : "GPT Search"}
          </button>
          <h1 className="font-bold text-white mr-2">{user.displayName}</h1>
          <img
            className="w-12 h-12 rounded-2xl cursor-pointer"
            src={USERICON_URL}
            alt="userIcon"
            onClick={toggleDropDownMenu}
          />
          {isOpen && <UserDropDown />}
        </div>
      )}
    </div>
  );
};

export default Header;
