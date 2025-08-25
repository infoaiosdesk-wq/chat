import React from "react";
import { LuUser, PiChats, RiUserSearchLine, logo } from "../assets";
import usericon from "../../src/assets/svgs/usericon.svg";
import msearch from "../../src/assets/svgs/msearch.svg";
import messages from "../../src/assets/svgs/messages.svg";
import ThemeSwitchButton from "../components/ThemeSwitchButton";
import { useAuth } from "../context/AuthContext";

export default function SideMenu({ activeLeftSidebar, setActiveLeftSidebar }) {
  const sideMenuOptions = [
    { Icon: LuUser, name: "profile", Activeicon: usericon },
    { Icon: PiChats, name: "recentChats", Activeicon: messages },
    { Icon: RiUserSearchLine, name: "searchUser", Activeicon: msearch },
  ];

  const { logout, user } = useAuth();

  return (
    <div className="side-menu font-sans h-full md:w-full md:h-[60px] md:px-4 w-[65px] flex flex-col items-center justify-between py-5 dark:border-none border-[#1c1e2127] dark:bg-backgroundDark1 md:flex-row">
      {/* Top Section */}
      <div>
        <div className="w-7 md:w-6 mx-auto">
          <img src={logo} alt="NeuroLinkOS" className="mb-3" />
        </div>
        <div>
          <ul className="flex flex-col gap-1 md:gap-8 md:flex-row">
            {sideMenuOptions.map(({ Icon, Activeicon, name }, index) => {
              const isActive = name === activeLeftSidebar;
              return (
                <li
                  key={index}
                  className={`text-2xl cursor-pointer hover:bg-black hover:bg-opacity-10 p-2 rounded-full transition-all duration-300 ${
                    isActive ? "bg-black bg-opacity-5" : "text-slate-600"
                  }`}
                  onClick={() => setActiveLeftSidebar(name)}
                >
                  {isActive ? (
                    <img src={Activeicon} alt={`${name}-active`} className="w-6 h-6" />
                  ) : (
                    <Icon />
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col gap-5 items-center md:flex-row">
        <div className="text-2xl md:text-md font-extrabold cursor-pointer">
          <ThemeSwitchButton />
        </div>

        <div
          onClick={logout}
          className="md:hidden text-red-500 cursor-pointer text-sm font-medium"
        >
          Log out
        </div>

        <img
          className="md:hidden size-10 rounded-full object-cover cursor-pointer"
          src={user.avatarUrl}
          alt="User Avatar"
          loading="lazy"
        />
      </div>
    </div>
  );
}





