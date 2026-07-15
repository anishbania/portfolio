"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect } from "react";

export default function SmoothExperience() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 0.9 });
    const update = (time: number) => lenis.raf(time * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    ScrollTrigger.scrollerProxy(document.documentElement, {
      scrollTop(value?: number) {
        if (typeof value === "number") lenis.scrollTo(value, { immediate: true });
        return window.scrollY;
      },
      getBoundingClientRect: () => ({ top: 0, left: 0, width: window.innerWidth, height: window.innerHeight }),
      pinType: "fixed",
    });

    const context = gsap.context(() => {
      gsap.from(".hero-content > *", {
        autoAlpha: 0,
        y: 24,
        duration: 0.72,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity,visibility",
      });
      gsap.from(".hero-visual", {
        autoAlpha: 0,
        scale: 0.96,
        duration: 1.1,
        delay: 0.18,
        ease: "power3.out",
        clearProps: "transform,opacity,visibility",
      });
      gsap.to(".system-label", {
        y: -6,
        duration: 2.4,
        stagger: 0.3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.from(".proof-grid > p", {
        autoAlpha: 0,
        y: 18,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: { trigger: ".proof-strip", start: "top 88%", once: true },
      });

      const scrollState = { progress: 0 };
      gsap.to(scrollState, {
        progress: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "#top",
          start: "top top",
          end: "+=1100",
          scrub: true,
          onUpdate: (self) => { window.__portfolioScrollProgress = self.progress; },
        },
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(element, { autoAlpha: 0, y: 34 }, {
          autoAlpha: 1,
          y: 0,
          duration: 0.58,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 86%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-line-reveal]").forEach((element) => {
        gsap.fromTo(element, { scaleY: 0 }, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: element.parentElement, start: "top 75%", end: "bottom 75%", scrub: 0.5 },
        });
      });
    });

    ScrollTrigger.refresh();
    return () => {
      context.revert();
      gsap.ticker.remove(update);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return null;
}
