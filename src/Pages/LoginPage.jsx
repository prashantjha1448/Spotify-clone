import React from "react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";          
import  loginSuccess  from "../features/Authslice";

const LoginPage = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isValid, errors },
  } = useForm({ mode: "onChange" });
  
  let navigate = useNavigate()

  let dispatch = useDispatch()
  
  const handleForm = (data)=>{
    dispatch(loginSuccess(data))
    reset();
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center text-white">
      <div className="w-full max-w-md bg-[#121212] p-8 rounded-lg shadow-lg">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg"
            alt="Spotify"
            className="w-10"
          />
        </div>

        {/* Heading */}
        <h2 className="text-2xl font-bold text-center mb-6">
          Log in to Spotify
        </h2>

        {/* Social Buttons */}
        <div className="space-y-3 mb-6">
          <button className="w-full border border-gray-600 py-2 rounded-full hover:border-white transition">
            Continue with Google
          </button>
          <button className="w-full border border-gray-600 py-2 rounded-full hover:border-white transition">
            Continue with Facebook
          </button>
          <button className="w-full border border-gray-600 py-2 rounded-full hover:border-white transition">
            Continue with Apple
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-2 mb-6">
          <div className="flex-1 h-[1px] bg-gray-700"></div>
          <span className="text-sm text-gray-400">or</span>
          <div className="flex-1 h-[1px] bg-gray-700"></div>
        </div>

        {/* Form */}
        <form 
        onSubmit={handleSubmit(handleForm)}
        className="space-y-4">
          <div>
            <label className="text-sm font-semibold">Email or username</label>
            <input
              {...register("emailOrUsername", {
                required: "This field is required",
                pattern: {
                  value:
                    /^([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}|[a-zA-Z0-9_]{3,})$/,
                  message:
                    "Enter a valid email or username (min 3 characters, no spaces)",
                },
              })}
              type="text"
              placeholder="Email or username"
              className="w-full mt-1 p-3 rounded bg-black border border-gray-700 focus:outline-none focus:border-white"
            />
            {errors.emailOrUsername && <p className="text-red-500 text-sm">{errors.emailOrUsername.message}</p>}
          </div>

          <div>
            <label className="text-sm font-semibold">Password</label>
            <input
              {...register("password", {
                required: "enter passowrd",
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/,
                  message: "Use 8+ chars with uppercase, lowercase, number & symbol",
                },
              })}
              type="password"
              placeholder="Password"
              className="w-full mt-1 p-3 rounded bg-black border border-gray-700 focus:outline-none focus:border-white"
            />
            {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
          </div>

          {/* Login Button */}
          <button
          disabled={!isValid}
            type="submit"
            className="w-full bg-green-500 text-black font-bold py-3 rounded-full hover:scale-105 transition"
          >
            Log In
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-sm text-gray-400 mt-6">
          Don’t have an account?{" "}
          <span
          onClick={()=>navigate('/auth/register')}
           className="text-white underline cursor-pointer">
            Sign up for Spotify
          </span>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
