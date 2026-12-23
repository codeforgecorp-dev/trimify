"use client";
import { useTheme } from "./ThemeContext";

// Loader.js
export default function Loader() {
  const { isClassic } = useTheme();
  if (isClassic) {
    return (
      <div className="flex justify-center items-center mt-2 ">
        <div className="w-12 h-12  border-4 border-t-4 border-t-blue-500 border-r-blue-500 border-b-blue-500 border-l-white rounded-full animate-spin"></div>
      </div>
    );
  }
  return (
    <div className="flex justify-center items-center my-3">
      <div className="w-10 h-10 border-4 border-black border-t-[#FACC15] border-r-[#EF4444] rounded-full animate-spin"></div>
    </div>
  );
}
