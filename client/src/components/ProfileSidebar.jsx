import React, { useState } from "react";
import { RiArrowDropDownLine, RiArrowDropUpLine, profile } from "../assets";
import { useAuth } from "../context/AuthContext";
import usericon1 from '../../src/assets/svgs/usericon1.svg';
import picture from '../../src/assets/svgs/picture.svg';


export default function ProfileSidebar() {
  const { user, logout } = useAuth();

  const colapseFieldValues = [
    {
      title: "Name",
      value: user.username,
    },
    {
      title: "Email",
      value: user.email,
    },
  ];

  const [isColapsed, setIsColapsed] = useState(false);

  return (
    <div className="w-[380px] font-sans md:w-screen h-full px-6 py-4">
      <div>
        <div className="flex justify-between">
          <h1 className="text-black font-semibold text-lg dark:text-white">
            My Profile
          </h1>

          <div
            onClick={logout}
            className="text-red-500 cursor-pointer text-md font-medium"
          >
            Log out
          </div>
        </div>

        <div className="group w-full flex flex-col items-center justify-center gap-3 my-10 relative cursor-pointer">
          <img
            className="size-32 rounded-full object-cover profile-pic transition-transform duration-300 hover:scale-110 hover:bg-white"
            src={user.avatarUrl}
            alt={user.username}
          />
           <div
            class="absolute top-0 left-50 w-[126px] h-[128px] rounded-full flex flex-col justify-center items-center hover:bg-black opacity-0 group-hover:opacity-70">
            <h1 class="text-sm text-center justify-center text-white focus:text-white"><span className="justify-center items-center text-center flex opacity-95 invert"><img src={picture} width={20} height={20}/></span>Change profile photo</h1>
            {/* <a class="mt-5 px-5 py-3 rounded-full bg-amber-400 hover:bg-amber-600 duration-300" href="#">Continue
                Shopping</a> */}
        </div>
          <p className="text-black font-medium text-xl dark:text-white">
            {user.username}
          </p>

          <p className="text-left text-gray-500 text-base">
            {user.bio || "no bio"}
          </p>
        </div>

        <div className="about ">
          <div
            className="about-card flex items-center justify-between py-2 px-4 rounded-sm cursor-pointer dark:bg-backgroundDark3  dark:text-white"
            // onClick={() => setIsColapsed(!isColapsed)}
          >
            <div className="text-md font-medium">About</div>
            {/* <div className="text-2xl ">
              {isColapsed ? <RiArrowDropUpLine /> : <RiArrowDropDownLine />}
            </div> */}
          </div>
          <div
          // colapse
            className="py-4 px-4 bg-white flex flex-col justify-between gap-2 rounded-sm dark:bg-backgroundDark3 dark:text-white"
            //     className={`py-2 px-4 bg-white rounded-sm dark:bg-backgroundDark3 dark:text-white ${
            //   isColapsed ? "block h-fit" : "hidden h-0"
            // }`}
          >
            {colapseFieldValues.map(({ title, value }, index) => (
              <div className="mb-8">
                <p className="text-base text-gray-600 font-semibold mb-2">{title}</p>
                <h5 className="text-lg flex justify-between">{value}<span className="cursor-pointer"><img src={usericon1} width={20} height={20}/></span></h5>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
