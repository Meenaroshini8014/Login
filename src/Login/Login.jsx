import React, { useState } from "react";
import assets from "../assets/assets";

const Login = ({ setShowLogin }) => {
  const [currState, setCurrState] = useState("Login");

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center">
      <form className="relative bg-white text-gray-700 flex flex-col gap-5 p-8 rounded-2xl shadow-lg w-[90%] max-w-sm animate-fadeIn">
        
        {/* Close button */}
        <img
          onClick={() => setShowLogin(false)}
          src={assets.cross_icon}
          alt="close"
          className="absolute top-4 right-4 w-5 h-5 cursor-pointer hover:opacity-75"
        />

        {/* Title */}
        <h2 className="text-2xl font-semibold text-center text-gray-800">
          {currState}
        </h2>

        {/* Input fields */}
        <div className="flex flex-col gap-3">
          {currState === "sign up" && (
            <input
              type="text"
              placeholder="Enter your name"
              className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 focus:outline-none"
              required
            />
          )}
          <input
            type="email"
            placeholder="Enter your email"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 focus:outline-none"
            required
          />
          <input
            type="password"
            placeholder="Enter your password"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 focus:outline-none"
            required
          />
        </div>

        {/* Main button */}
        <button
          type="submit"
          className="bg-orange-500 hover:bg-orange-600 text-white rounded-lg py-2 font-medium transition"
        >
          {currState === "sign up" ? "Create Account" : "Login"}
        </button>

        {/* Terms and conditions */}
        <div className="flex items-start gap-2 text-sm text-gray-600">
          <input type="checkbox" className="mt-1" required />
          <p>
            By continuing, I agree to the{" "}
            <span className="text-orange-500">terms of use</span> &{" "}
            <span className="text-orange-500">privacy policy</span>.
          </p>
        </div>

        {/* Switch link */}
        <div className="text-center text-sm">
          {currState === "Login" ? (
            <p>
              Create new account?{" "}
              <span
                onClick={() => setCurrState("sign up")}
                className="text-orange-500 font-medium cursor-pointer hover:underline"
              >
                Click here
              </span>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <span
                onClick={() => setCurrState("Login")}
                className="text-orange-500 font-medium cursor-pointer hover:underline"
              >
                Login
              </span>
            </p>
          )}
        </div>
      </form>
    </div>
  );
};

export default Login;

