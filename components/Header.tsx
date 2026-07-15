"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowDownToLine, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/app/content";
import ThemeToggle from "@/components/ui/ThemeToggle";

const links = [["About", "about"], ["Skills", "skills"], ["Trajectory", "trajectory"], ["Experience", "experience"], ["Work", "work"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  return <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
    <div className="shell header-inner">
      <a className="brand" href="#top" aria-label="Anish Baniya, home"><span>AB</span><i /></a>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {links.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
      </nav>
      <div className="header-actions"><ThemeToggle /><a className="resume-nav" href={profile.resume} target="_blank" rel="noreferrer"><ArrowDownToLine aria-hidden="true" /> Resume</a></div>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}>{open ? <X /> : <Menu />}</button>
    </div>
    <AnimatePresence>{open && <motion.nav id="mobile-menu" className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}>
      {links.map(([label, id], index) => <motion.a key={id} href={`#${id}`} onClick={() => setOpen(false)} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.04 }}>{label}<span>0{index + 1}</span></motion.a>)}
      <a href={profile.resume} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>Download resume<ArrowDownToLine /></a>
    </motion.nav>}</AnimatePresence>
  </header>;
}
