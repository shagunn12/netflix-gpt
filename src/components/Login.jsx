import { useState, useRef } from "react";
import Header from "./Header";
import { checkValidData } from "../utils/validation";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { auth } from "../utils/firebase";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { BG_URL } from "../utils/constants";

const Login = () => {
  const [isSignInForm, setIsSignForm] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const dispatch = useDispatch();

  const email = useRef(null);
  const password = useRef(null);
  const name = useRef(null);

  const toggleSignInForm = () => {
    setIsSignForm(!isSignInForm);
  };

  const handleButtonClick = () => {
    const message = checkValidData(
      isSignInForm,
      email.current.value,
      password.current.value,
      name.current ? name.current.value : "",
    );
    setErrorMessage(message);
    if (message) return;

    if (!isSignInForm) {
      // Sign Up Logic
      createUserWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value,
      )
        .then((userCredential) => {
          const user = userCredential.user;

          // Update after Login
          updateProfile(user, {
            displayName: name.current.value,
          })
            .then(() => {
              // Profile updated!
              const { uid, email, displayName } = auth.currentUser;
              dispatch(
                addUser({
                  uid: uid,
                  email: email,
                  displayName: displayName,
                }),
              );
            })
            .catch((error) => {
              // An error occurred
              setErrorMessage(error.message);
            });
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(errorCode + "-" + errorMessage);
        });
    } else {
      // Sign In Logic
      signInWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value,
      )
        .then((userCredential) => {
          const user = userCredential.user;
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(errorCode + "-" + errorMessage);
        });
    }
  };

  return (
    <div className="relative h-screen w-screen">
      <Header />

      <div className="absolute top-0 left-0 h-full w-full -z-10">
        <img className="w-full h-full object-cover" src={BG_URL} alt="bg" />
      </div>

      <form
        onSubmit={(e) => e.preventDefault()}
        className="w-10/12 sm:w-7/12 md:w-5/12 lg:w-4/12 xl:w-3/12 absolute p-6 sm:p-8 lg:p-12 bg-black/80 my-32 sm:my-28 lg:my-40 mx-auto right-0 left-0 text-white rounded-lg"
      >
        <h1 className="text-bold text-3xl py-4">
          {isSignInForm ? "Sign In" : "Sign Up"}
        </h1>

        {!isSignInForm && (
          <input
            ref={name}
            type="text"
            placeholder="Full Name"
            className="my-4 p-3 bg-gray-700 w-full"
          ></input>
        )}

        <input
          ref={email}
          type="text"
          placeholder="Email Address"
          className="my-4 p-3 bg-gray-700 w-full"
        ></input>

        <input
          ref={password}
          type="password"
          placeholder="Password"
          className="my-4 p-3 bg-gray-700 w-full"
        ></input>

        <p className="text-red-600 text-lg font-bold py-2">{errorMessage}</p>

        <button
          className="my-6 p-3 cursor-pointer bg-red-600 w-full rounded-lg"
          onClick={handleButtonClick}
        >
          {isSignInForm ? "Sign In" : "Sign Up"}
        </button>

        <p className="py-4 cursor-pointer" onClick={toggleSignInForm}>
          {isSignInForm
            ? "New to Netflix? Sign Up Now"
            : "Already Registered? Sign In Now"}
        </p>
      </form>
    </div>
  );
};

export default Login;
