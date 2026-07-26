import React, { useState } from "react";
import Header from "./Header";

const Login = () => {
  const [isSignInForm, setIsSignForm] = useState(true);

  const toggleSignInForm = () => {
    setIsSignForm(!isSignInForm);
  };

  return (
    <div className="relative h-screen w-screen">
      <Header />

      <div className="absolute top-0 left-0 h-full w-full -z-10">
        <img
          className="w-full h-full object-cover"
          src="https://cdn.mos.cms.futurecdn.net/rDJegQJaCyGaYysj2g5XWY.jpg"
          alt="bg"
        />
      </div>

      <form className="w-3/12 absolute p-12 bg-black/80 my-36 mx-auto right-0 left-0 text-white rounded-lg">
        <h1 className="text-bold text-3xl py-4">
          {isSignInForm ? "Sign In" : "Sign Up"}
        </h1>

        {!isSignInForm && (
          <input
            type="text"
            placeholder="Full Name"
            className="my-4 p-3 bg-gray-700 w-full"
          ></input>
        )}
        <input
          type="text"
          placeholder="Email Address"
          className="my-4 p-3 bg-gray-700 w-full"
        ></input>
        <input
          type="password"
          placeholder="Password"
          className="my-4 p-3 bg-gray-700 w-full"
        ></input>
        <button className="my-6 p-3 cursor-pointer bg-red-600 w-full rounded-lg">
          {isSignInForm ? "Sign In" : "Sign Up"}
        </button>
        <p className="py-4 cursor-pointer" onClick={() => toggleSignInForm()}>
          {isSignInForm
            ? "New to Netflix? Sign Up Now"
            : "Already Registered? Sign In Now"}
        </p>
      </form>
    </div>
  );
};

export default Login;
