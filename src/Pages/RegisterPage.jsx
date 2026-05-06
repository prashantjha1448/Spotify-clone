import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import {useDispatch} from "react-redux"
import { registerSuccess } from "../features/Authslice";


const RegisterPage = () => {
  let navigate = useNavigate();
  let dispatch = useDispatch()

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm({ mode: "onChange" });


  const handleForm = (data) => {
    dispatch(registerSuccess(data))
    navigate('/')
  };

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
          Sign up to Spotify
        </h2>

        {/* Social Buttons */}
        <div className="space-y-3 mb-6">
          <button className="w-full border border-gray-600 py-2 rounded-full hover:border-white transition">
            Sign up with Google
          </button>
          <button className="w-full border border-gray-600 py-2 rounded-full hover:border-white transition">
            Sign up with Facebook
          </button>
          <button className="w-full border border-gray-600 py-2 rounded-full hover:border-white transition">
            Sign up with Apple
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-2 mb-6">
          <div className="flex-1 h-[1px] bg-gray-700"></div>
          <span className="text-sm text-gray-400">or</span>
          <div className="flex-1 h-[1px] bg-gray-700"></div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(handleForm)} className="space-y-4">
          {/* Username */}
          <div>
            <label className="text-sm font-semibold">Username</label>
            <input
              {...register("username", {
                required: "Please enter your username",
                minLength: {
                  value: 3,
                  message: "Username must be at least 3 characters",
                },
              })}
              type="text"
              placeholder="Enter your username"
              className="w-full mt-1 p-3 rounded bg-black border border-gray-700 focus:outline-none focus:border-white"
            />
            {errors.username && (
              <p className="text-red-500 text-sm">{errors.username.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="text-sm font-semibold">Email</label>
            <input
              {...register("email", {
                required: "Please enter your email",
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}$/,
                  message: "Enter a valid email address",
                },
              })}
              type="email"
              placeholder="Enter your email"
              className="w-full mt-1 p-3 rounded bg-black border border-gray-700 focus:outline-none focus:border-white"
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="text-sm font-semibold">Password</label>
            <input
              {...register("password", {
                required: "Please create a password",
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/,
                  message:
                    "Use 8+ chars with uppercase, lowercase, number & symbol",
                },
              })}
              type="password"
              placeholder="Create a password"
              className="w-full mt-1 p-3 rounded bg-black border border-gray-700 focus:outline-none focus:border-white"
            />
            {errors.password && (
              <p className="text-red-500 text-sm">{errors.password.message}</p>
            )}
          </div>
          {/* Confirm Password (NEW but UI same style) */}
          <div>
            <label className="text-sm font-semibold">Confirm Password</label>
            <input
              {...register("confirmPassword", {
                required: "Please confirm your password",
                validate: (value) =>
                  value === watch("password") || "Passwords do not match",
              })}
              type="password"
              placeholder="Confirm your password"
              className="w-full mt-1 p-3 rounded bg-black border border-gray-700 focus:outline-none focus:border-white"
            />
            {errors.confirmPassword && (
              <p className="text-red-500 text-sm">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* Terms */}
          <div className="text-sm text-gray-400">
            By signing up, you agree to our{" "}
            <span className="underline cursor-pointer text-white">
              Terms & Conditions
            </span>
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={!isValid}
            className="w-full bg-green-500 text-black font-bold py-3 rounded-full hover:scale-105 transition disabled:bg-gray-600 disabled:text-gray-300"
          >
            Sign Up
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-sm text-gray-400 mt-6">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/auth/login")}
            className="text-white underline cursor-pointer"
          >
            Log in
          </span>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
