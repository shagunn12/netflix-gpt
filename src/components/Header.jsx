import { useState, useEffect } from "react";
import UserDropDown from "./UserDropDown";
import { useSelector } from "react-redux";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../utils/firebase";
import { useDispatch } from "react-redux";
import { addUser, removeUser } from "../utils/userSlice";
import { useNavigate } from "react-router-dom";
import { LOGO_URL, USERICON_URL } from "../utils/constants";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const user = useSelector((store) => store.user);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const toggleDropDownMenu = () => {
    setIsOpen(!isOpen);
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
    <div className="flex justify-between w-screen items-center absolute px-8 py-2 bg-linear-to-b from-black z-10">
      <img className="w-40" src={LOGO_URL} alt="logo" />

      {user && (
        <div className="flex items-center relative m-5">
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
