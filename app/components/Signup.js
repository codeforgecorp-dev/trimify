"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import GoogleLoginButton from "../components/GoogleButton";
import Image from "next/image";
import { useForm } from "react-hook-form";
import Loader from "../components/Loader";
import { useRouter } from "next/navigation";
import { toast, ToastContainer } from "react-toastify";
import { useSession } from "next-auth/react";
import { Sparkles, Eye, EyeOff, UserPlus, CheckCircle2 } from "lucide-react";
import { useTheme } from "./ThemeContext";

const Signup = () => {
  const { isClassic } = useTheme();
  const [show1stPassword, setshow1stPassword] = useState(false);
  const [loading, setloading] = useState(false);
  const router = useRouter();
  const { data: session, status } = useSession();

  useEffect(() => {
    if (status === "authenticated") {
      let email = session?.user?.email;
      if (email) {
        let username = email.split("@")[0].toLowerCase();
        router.push(`/user/${username}/dashboard`);
        toast.success("Redirecting to your Dashboard...", {
          position: "top-right",
          autoClose: 1000,
        });
      }
    }
  }, [session, status, router]);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setloading(true);
    try {
      let a = await fetch("/api/sign-up", {
        method: "POST",
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" },
      });
      const res = await a.json();
      if (res.success === false) {
        toast.error(res.error || "Sign-up failed", {
          position: "top-right",
          autoClose: 2000,
        });
      } else {
        toast.success("Account created! Redirecting to login...", {
          position: "top-right",
          autoClose: 1500,
        });
        setTimeout(() => {
          router.push(`/login`);
        }, 1500);
      }
    } catch {
      toast.error("An error occurred. Please try again later.", {
        position: "top-right",
        autoClose: 2000,
      });
    } finally {
      setloading(false);
    }
  };

  if (isClassic) {
    return (
      <>
        <ToastContainer className={"mt-12"} />
        <div
          className="hero roboto-semi w-full p-2 md:p-4 flex justify-center items-center"
          style={{ minHeight: "calc(100vh - 142px)", height: "full" }}
        >
          <div className="border-2 border-gray-800 bg-white p-6 rounded-2xl shadow-2xl w-full max-w-[65vh] h-auto">
            <h1 className="text-gray-800 bree-bold font-bold text-3xl text-center mt-5">
              Sign up to Trimify
            </h1>
            <form id="submitForm" onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 mt-10">
              <div className="flex gap-2 w-full">
                <input
                  title="Enter your first name"
                  autoComplete="given-name"
                  className="text-gray-800 bg-white border border-gray-300 rounded-md py-3 p-2 focus:scale-102 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-300 ease-in-out w-[160%]"
                  type="text"
                  {...register("FirstName", { required: true })}
                  id="FirstName"
                  placeholder="Enter First Name"
                />
                <input
                  title="Enter your last name"
                  className="text-gray-800 bg-white border border-gray-300 rounded-md py-3 p-2 focus:scale-102 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-300 ease-in-out w-full sm:w-[130%]"
                  autoComplete="family-name"
                  type="text"
                  {...register("LastName", { required: true })}
                  placeholder="Enter Last Name"
                />
              </div>

              <input
                title="Enter email or mobile number"
                value={watch("Email") || ""}
                autoComplete="email"
                className="text-gray-800 bg-white border border-gray-300 rounded-md py-3 p-2 focus:scale-102 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-300 ease-in-out"
                id="Email/Mobile Number"
                type="email"
                {...register("Email", { required: true })}
                placeholder="Enter Email or Mobile Number"
              />

              <input
                title="Enter your new username"
                className="text-gray-800 bg-white border border-gray-300 rounded-md py-3 p-2 focus:scale-102 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-300 ease-in-out"
                autoComplete="additional-name webauthn"
                type="text"
                placeholder="Enter your new username"
                {...register("Username", {
                  required: true,
                  validate: (value) => !/\s/.test(value) || "Username cannot contain spaces",
                })}
              />
              {errors.Username && (
                <div className="mt-[-10px] font-bold text-red-600">{errors.Username.message}</div>
              )}

              <div className="relative w-full">
                <input
                  title="Enter your new password"
                  {...register("password", {
                    required: "Password is required and it should be 8+ characters",
                    pattern: {
                      value: /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&^_-])[A-Za-z\d@$!%*#?&^_-]{8,}$/,
                      message: "Password must be 8+ characters and include letters, numbers, and special characters",
                    },
                  })}
                  id="Password"
                  type={show1stPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Enter your password"
                  className="text-gray-800 bg-white border border-gray-300 rounded-md py-3 p-2 focus:scale-102 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-300 ease-in-out w-full"
                />
                <Image
                  priority={true}
                  title={show1stPassword ? "Hide password" : "Show password"}
                  onClick={() => setshow1stPassword(!show1stPassword)}
                  alt="toggle visibility"
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
                  width={28}
                  height={28}
                  src={show1stPassword ? "/hide.png" : "/show.png"}
                />
              </div>
              {errors.password && (
                <div className="mt-[-10px] font-bold text-red-600">{errors.password.message}</div>
              )}

              <label htmlFor="form" className="text-gray-800 text-xs md:text-sm flex items-center gap-1">
                <input type="checkbox" className="cursor-pointer" required aria-label="Agree to terms and policies" />
                <span>
                  By checking it you agree to our{" "}
                  <Link href="/terms-and-services" className="underline text-green-500">
                    Terms and Policies
                  </Link>
                </span>
              </label>

              <button
                title="Create your account"
                aria-label="Create your account"
                type="submit"
                className={
                  loading
                    ? "transition-all ease-in-out duration-300 font-bold bg-green-400 text-black w-full p-4 hover:scale-100 rounded-[3px] cursor-not-allowed roboto-bold"
                    : "cursor-pointer transition-all ease-in-out duration-300 font-bold hover:bg-green-400 hover:text-black w-full p-4 bg-green-500 text-white rounded-[3px] hover:scale-101 inter-bold"
                }
                disabled={loading}
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>
            </form>

            {loading && <Loader style={{ marginTop: "10px" }} />}

            <div className="flex gap-[2px] items-center justify-end">
              <p className="text-gray-800 mt-3">Already have an account?</p>
              <span title="If you already have trimify account then login" className="underline mt-3 text-green-500">
                <Link href="/login">Login</Link>
              </span>
            </div>

            <p className="font-extrabold text-xl text-gray-800 text-center">or</p>

            <div className="flex justify-center mt-2 cursor-pointer">
              <div title="Sign up using your google account" className="w-full bg-gray-50 rounded-lg border-1 border-black">
                <GoogleLoginButton width={300} />
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <ToastContainer className="pt-16" />
      <div className="min-h-[calc(100vh-142px)] w-full bg-halftone-warm flex flex-col justify-center items-center p-4 sm:p-6 select-none">
        <div className="relative w-full max-w-lg bg-white border-4 border-black shadow-[8px_8px_0px_#000] p-6 sm:p-8 flex flex-col items-center gap-5">
          {/* Top Tag Sticker */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FACC15] text-black font-bungee text-xs uppercase border-2 border-black shadow-[2px_2px_0px_#000] rotate-[-2deg]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>100% FREE SIGNUP</span>
          </div>

          {/* Heading */}
          <div className="text-center">
            <h1 className="font-bungee text-2xl sm:text-3xl text-black tracking-tight drop-shadow-[2px_2px_0px_#FACC15]">
              CREATE AN ACCOUNT
            </h1>
            <p className="font-space text-xs sm:text-sm font-bold text-black/70 mt-1">
              Start shortening, tracking, and styling links in seconds.
            </p>
          </div>

          {/* Sign-up form */}
          <form
            id="submitForm"
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-4 w-full"
          >
            {/* Names row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bungee text-[11px] text-black uppercase mb-1">
                  First Name:
                </label>
                <input
                  autoComplete="given-name"
                  className="w-full p-3 bg-[#FFFDF0] border-2 border-black font-bold text-black text-sm placeholder:text-black/40 focus:bg-white focus:outline-none shadow-[inset_1px_1px_0px_rgba(0,0,0,0.08)]"
                  type="text"
                  placeholder="First Name"
                  {...register("FirstName", { required: true })}
                />
              </div>

              <div>
                <label className="block font-bungee text-[11px] text-black uppercase mb-1">
                  Last Name:
                </label>
                <input
                  autoComplete="family-name"
                  className="w-full p-3 bg-[#FFFDF0] border-2 border-black font-bold text-black text-sm placeholder:text-black/40 focus:bg-white focus:outline-none shadow-[inset_1px_1px_0px_rgba(0,0,0,0.08)]"
                  type="text"
                  placeholder="Last Name"
                  {...register("LastName", { required: true })}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block font-bungee text-[11px] text-black uppercase mb-1">
                Email Address:
              </label>
              <input
                autoComplete="email"
                className="w-full p-3 bg-[#FFFDF0] border-2 border-black font-bold text-black text-sm placeholder:text-black/40 focus:bg-white focus:outline-none shadow-[inset_1px_1px_0px_rgba(0,0,0,0.08)]"
                type="email"
                placeholder="alex@example.com"
                {...register("Email", { required: true })}
              />
            </div>

            {/* Username */}
            <div>
              <label className="block font-bungee text-[11px] text-black uppercase mb-1">
                Username:
              </label>
              <input
                autoComplete="username"
                type="text"
                placeholder="Choose username (no spaces)"
                className="w-full p-3 bg-[#FFFDF0] border-2 border-black font-bold text-black text-sm placeholder:text-black/40 focus:bg-white focus:outline-none shadow-[inset_1px_1px_0px_rgba(0,0,0,0.08)]"
                {...register("Username", {
                  required: true,
                  validate: (value) =>
                    !/\s/.test(value) || "Username cannot contain spaces",
                })}
              />
              {errors.Username && (
                <div className="mt-1 font-bold text-xs text-[#DC2626]">
                  {errors.Username.message}
                </div>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block font-bungee text-[11px] text-black uppercase mb-1">
                Password:
              </label>
              <div className="relative">
                <input
                  {...register("password", {
                    required:
                      "Password is required and must be 8+ characters",
                    pattern: {
                      value:
                        /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&^_-])[A-Za-z\d@$!%*#?&^_-]{8,}$/,
                      message:
                        "Include letters, numbers, and a special character",
                    },
                  })}
                  type={show1stPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Min 8 chars, 1 number, 1 special"
                  className="w-full p-3 pr-10 bg-[#FFFDF0] border-2 border-black font-bold text-black text-sm placeholder:text-black/40 focus:bg-white focus:outline-none shadow-[inset_1px_1px_0px_rgba(0,0,0,0.08)]"
                />
                <button
                  type="button"
                  onClick={() => setshow1stPassword(!show1stPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-black/60 hover:text-black cursor-pointer"
                  title={show1stPassword ? "Hide password" : "Show password"}
                >
                  {show1stPassword ? (
                    <EyeOff className="w-4 h-4 stroke-[2.5]" />
                  ) : (
                    <Eye className="w-4 h-4 stroke-[2.5]" />
                  )}
                </button>
              </div>
              {errors.password && (
                <div className="mt-1 font-bold text-xs text-[#DC2626]">
                  {errors.password.message}
                </div>
              )}
            </div>

            {/* Terms checkbox */}
            <label className="flex items-start gap-2 pt-1 cursor-pointer font-space text-xs font-bold text-black/85">
              <input
                type="checkbox"
                required
                className="mt-0.5 w-4 h-4 accent-[#EF4444] cursor-pointer"
              />
              <span>
                I agree to Trimify's{" "}
                <Link
                  href="/terms-and-services"
                  className="font-bungee text-[#EF4444] underline hover:text-black"
                >
                  Terms & Policies
                </Link>
              </span>
            </label>

            {/* Submit button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full brutal-btn brutal-btn-red py-3.5 font-bungee text-sm sm:text-base tracking-wider flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <span>{loading ? "CREATING ACCOUNT..." : "CREATE ACCOUNT ⚡"}</span>
            </button>
          </form>

          {loading && <Loader />}

          {/* Divider */}
          <div className="w-full flex items-center gap-3 my-1">
            <div className="flex-1 h-0.5 bg-black/20" />
            <span className="font-bungee text-xs text-black/50 px-2 py-0.5 bg-[#FFFBEB] border border-black/30 rotate-[1deg]">
              OR
            </span>
            <div className="flex-1 h-0.5 bg-black/20" />
          </div>

          {/* Google Sign-in */}
          <div className="w-full">
            <GoogleLoginButton width={380} />
          </div>

          {/* Login prompt */}
          <div className="text-center pt-2 font-space text-xs sm:text-sm font-bold text-black/80">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-bungee text-[#EF4444] underline hover:text-black ml-1"
            >
              LOG IN NOW →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Signup;
