"use client";
import { useTheme } from "./ThemeContext";

export default function ThemeSwitch({ retro, classic }) {
  const { isClassic } = useTheme();
  return isClassic ? classic : retro;
}
