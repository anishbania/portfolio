"use client";

import { Moon, Sun } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

type Theme = "dark" | "light";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const current = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    setTheme(current);
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("portfolio-theme", next);
    setTheme(next);
  };

  return <motion.button
    className="theme-toggle"
    type="button"
    onClick={toggle}
    whileTap={{ scale: 0.9 }}
    aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
    title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
  >
    {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
  </motion.button>;
}
