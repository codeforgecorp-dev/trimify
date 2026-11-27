"use client";
import React from "react";
import { signIn } from "next-auth/react";
import Image from "next/image";
import { useTheme } from "./ThemeContext";

export default function GoogleLoginButton({ width = 300 }) {
  const { isClassic } = useTheme();
  if (isClassic) {
    return (
      <button
        id="google-signin-button"
        type="button"
        onClick={() => signIn("google")}
        style={{
          width: width,
          padding: "10px",
          backgroundColor: "#ffffff",
          color: "black",
          borderRadius: "5px",
          fontWeight: "bold",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px",
          cursor: "pointer",
          border: "1px solid #ccc",
          marginLeft: "auto",
          marginRight: "auto",
        }}
      >
        <Image src="/google.svg" alt="Google" width={20} height={20} />
        Continue with Google
      </button>
    );
  }
  return (
    <button
      id="google-signin-button"
      type="button"
      onClick={() => signIn("google")}
      style={{ maxWidth: width }}
      className="w-full mx-auto brutal-btn bg-white hover:bg-[#FFFDF0] text-black py-3 px-4 font-bungee text-xs sm:text-sm tracking-wider flex items-center justify-center gap-2.5 cursor-pointer shadow-[3px_3px_0px_#000] hover:shadow-[5px_5px_0px_#000] transition-all"
    >
      <Image src="/google.svg" alt="Google" width={20} height={20} className="shrink-0" />
      <span>CONTINUE WITH GOOGLE</span>
    </button>
  );
}
