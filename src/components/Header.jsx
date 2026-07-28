import { useState } from "react";
import UserDropDown from "./UserDropDown";
import { useSelector } from "react-redux";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const user = useSelector((store) => store.user);

  const toggleDropDownMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="flex justify-between w-screen items-center absolute px-8 py-2 bg-linear-to-b from-black z-10">
      <img
        className="w-44"
        src="https://help.nflxext.com/helpcenter/OneTrust/oneTrust_production_2026-05-14/consent/87b6a5c0-0104-4e96-a291-092c11350111/019ae4b5-d8fb-7693-90ba-7a61d24a8837/logos/dd6b162f-1a32-456a-9cfe-897231c7763c/4345ea78-053c-46d2-b11e-09adaef973dc/Netflix_Logo_PMS.png"
        alt="logo"
      />

      {user && (
        <div className="flex items-center relative m-6">
          <h1 className="font-bold text-white mr-2">({user.displayName})</h1>
          <img
            className="w-12 h-12 rounded-2xl cursor-pointer"
            src="https://occ-0-4409-3647.1.nflxso.net/dnm/api/v6/SO2HoVCx33X8phZh2pZZmQ4QgNY/AAAABaEZAmr6k9h96-doKWxdUfUcAgUKY18xnhWDruqwhaEbG2bDAYjtd6pcIXvx9NzwJLfLbSJaMkqXp5prdK3PiDPvgtFoz6EMmA.png?r=229"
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
