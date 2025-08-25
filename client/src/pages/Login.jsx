"use client"

import { RefObject, useRef } from "react";
import { BiCoffee, BsFillChatRightTextFill } from "../assets";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const userIdRef = useRef();
  const passwordRef = useRef();

  const { login, authError } = useAuth();

  const formFields = [
    {
      type: "userId",
      placeholder: "Enter your email or username",
      ref: userIdRef,
    },

    {
      type: "password",
      placeholder: "Enter your password",
      ref: passwordRef,
    },
  ];

  // handle user login
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const user = {
      userId: userIdRef.current.value,
      password: passwordRef.current.value,
    };

    // login hook
    await login(user);
  };

  return (
    <div className="login font-helvetica w-full h-screen bg-[#fff6ea] flex items-center justify-center mx-auto">
      <div className="l-wrapper w-[400px] flex items-center flex-col gap-3">
        <div className="flex items-center gap-3">
          <div className="text-primary text-3xl">
            <BsFillChatRightTextFill />
          </div>
          <h1 className="text-4xl font-helvetica dark:text-slate-200">NeuroLinkOS</h1>
        </div>

        <div className="flex flex-col items-center gap-1">
          <h3 className="font-medium text-2xl dark:text-slate-200 mb-1">Sign In</h3>
          <p className="text-gray-500 mb-5">
             Sign in your account
          </p>
        </div>

        <form
          onSubmit={handleFormSubmit}
          className="form-container flex font-normal w-[800px] h-[450px] bg-white text-text_dark_primary flex-col 
          items-center p-5 rounded-2xl mb-5"
        >
          {authError && <p className="text-red-500 text-center">{authError}</p>}
          {formFields.map((field, index) => (
            <input key={index}
              type={field.type}
              required
              placeholder={field.placeholder}
              ref={field.ref}
              className="w-5/12 p-4 rounded-full bg-transparent focus:outline-none sign-up mt-3"
            />
          ))}
          <div className="mt-12">
            <button
              type="submit"
              className="w-full p-4 rounded-full transition-transform focus:outline-none 
              text-white bg-secondary font-helvetica text-sm mb-16 py-3"
            >
              Sign In
            </button>
          </div>
           <div>
          <p className="text-center dark:text-slate-300">
            Have an account already ?{" "}
            <Link
              className="text-primary cursor-pointer underline"
              to={"/register"}
            >
              Sign Up
              <span></span>
            </Link>
            <br />
          </p>
        </div>
        </form>
      </div>
    </div>
  );
}
