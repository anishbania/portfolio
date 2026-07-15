"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowDownToLine, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/app/content";
import ThemeToggle from "@/components/ui/ThemeToggle";

const links = [["Work", "work"], ["Experience", "experience"], ["Capabilities", "skills"], ["Profile", "about"], ["Contact", "contact"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
      progressRef.current?.style.setProperty("--scroll-progress", `${Math.min(1, progress)}`);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = ["about", "work", "experience", "skills", "contact"]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: "-28% 0px -58%", threshold: [0, 0.15, 0.4] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  return <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
    <div className="shell header-inner">
      <a className="brand" href="#top" aria-label="Anish Baniya, home"><span>AB</span><i /></a>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {links.map(([label, id]) => <a key={id} href={`#${id}`} className={activeSection === id ? "is-active" : ""} aria-current={activeSection === id ? "location" : undefined}>{label}</a>)}
      </nav>
      <div className="header-actions"><ThemeToggle /><a className="resume-nav" href={profile.resume} target="_blank" rel="noreferrer"><ArrowDownToLine aria-hidden="true" /> Resume</a></div>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}>{open ? <X /> : <Menu />}</button>
    </div>
    <AnimatePresence>{open && <motion.nav id="mobile-menu" className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}>
      {links.map(([label, id], index) => <motion.a key={id} href={`#${id}`} onClick={() => setOpen(false)} aria-current={activeSection === id ? "location" : undefined} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.04 }}>{label}<span>0{index + 1}</span></motion.a>)}
      <a href={profile.resume} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>Download resume<ArrowDownToLine /></a>
    </motion.nav>}</AnimatePresence>
    <div className="reading-progress" ref={progressRef} aria-hidden="true" />
  </header>;
}
