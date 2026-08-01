import { useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";

const UserDropDown = ({ user }) => {
  const [isSignOut, setIsSignOut] = useState(false);
  const navigate = useNavigate();

  const handleSignOut = () => {
    signOut(auth)
      .then(() => {})
      .catch(() => {
        navigate("/error");
      });
    setIsSignOut(!isSignOut);
  };

  return (
    <div className="absolute right-0 top-full font-semibold mt-2 text-white z-50">
      <ul className="w-44 md:w-56 bg-[#1f1f1f] rounded-xl py-2 text-left text-sm md:text-base shadow-xl">
        <li className="md:hidden m-2 px-1 py-2 font-bold text-gray-400">
          {user.displayName}
        </li>
        <li className="m-2 px-1 py-2 whitespace-nowrap cursor-pointer hover:bg-gray-700 rounded-lg">
          Manage Profiles
        </li>
        <li className="m-2 px-1 py-2 whitespace-nowrap cursor-pointer hover:bg-gray-700 rounded-lg">
          Transfer Profile
        </li>
        <li className="m-2 px-1 py-2 whitespace-nowrap cursor-pointer hover:bg-gray-700 rounded-lg">
          Account
        </li>
        <li className="m-2 px-1 py-2 whitespace-nowrap cursor-pointer hover:bg-gray-700 rounded-lg">
          Help Centre
        </li>
        <hr className="mt-2 mb-0 px-1 py-2 border-gray-600 my-2" />
        <li
          className="ml-2 mt-1 px-1 py-2 whitespace-nowrap cursor-pointer hover:bg-gray-700 rounded-lg"
          onClick={handleSignOut}
        >
          Sign out of Netflix
        </li>
      </ul>
    </div>
  );
};

export default UserDropDown;
