import { RefObject, useRef } from "react";
import { BiCoffee, BsFillChatRightTextFill } from "../assets";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
// import angle-small-right(1) from 

export default function Register() {
  const emailRef = useRef();
  const usernameRef = useRef();
  const passwordRef = useRef();

  // use the AuthHook for registration funciton
  const { register, authError } = useAuth();

  const formFields = [
    {
      type: "email",
      placeholder: "Enter your email",
      ref: emailRef,
    },
    {
      type: "text",
      placeholder: "Enter your username",
      ref: usernameRef,
    },
    {
      type: "password",
      placeholder: "Enter your password",
      ref: passwordRef,
    },
  ];

  // handle the user registration
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const user = {
      email: emailRef.current.value,
      username: usernameRef.current.value,
      password: passwordRef.current.value,
    };

    await register(user);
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
          <h3 className="font-medium text-2xl dark:text-slate-200 mb-1">Sign Up</h3>
          <p className="text-gray-500 mb-5">
            Welcome to NeuroLinkOS, create an account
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
              <img src="" />
              Sign Up
            </button>
          </div>
           <div>
          <p className="text-center dark:text-slate-300">
            Have an account already ?{" "}
            <Link
              className="text-primary cursor-pointer underline"
              to={"/login"}
            >
              Sign In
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
