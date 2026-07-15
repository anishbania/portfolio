"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const SystemsToAiScene = dynamic(() => import("./SystemsToAiScene"), {
  ssr: false,
  loading: () => <div className="scene-loader"><span>AB</span><p>Initializing system graph</p><i /></div>,
});

function StaticTopology() {
  return <div className="network-fallback" aria-hidden="true"><i className="nf-core" /><i className="nf-node nf-a" /><i className="nf-node nf-b" /><i className="nf-node nf-c" /><i className="nf-node nf-d" /><span className="nf-line line-a" /><span className="nf-line line-b" /><span className="nf-line line-c" /><span className="nf-line line-d" /></div>;
}

export default function HeroSceneLoader() {
  const host = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [lightweight, setLightweight] = useState(true);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 720px), (prefers-reduced-motion: reduce)");
    const update = () => setLightweight(media.matches || Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData));
    update();
    media.addEventListener("change", update);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "220px" });
    if (host.current) observer.observe(host.current);
    return () => { media.removeEventListener("change", update); observer.disconnect(); };
  }, []);

  return <div ref={host} className="scene-host">{lightweight ? <StaticTopology /> : visible ? <div className="hero-canvas" aria-hidden="true"><SystemsToAiScene /></div> : null}</div>;
}
