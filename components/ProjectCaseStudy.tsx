"use client";

import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ArrowRight, Check, ChevronDown, GitBranch, ShieldCheck } from "lucide-react";
import { type MouseEvent, useState } from "react";
import type { projects } from "@/app/content";

type Project = Omit<(typeof projects)[number], "icon">;

export default function ProjectCaseStudy({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false);
  const reduced = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), { stiffness: 180, damping: 24 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 180, damping: 24 });
  const Icon = project.number === "01" ? ShieldCheck : GitBranch;
  const panelId = `case-study-${project.number}`;

  const tilt = (event: MouseEvent<HTMLElement>) => {
    if (reduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    rotateY.set(((event.clientX - rect.left) / rect.width - 0.5) * 2.2);
    rotateX.set(-((event.clientY - rect.top) / rect.height - 0.5) * 1.7);
  };

  return <motion.article className="case-study" data-reveal onMouseMove={tilt} onMouseLeave={() => { rotateX.set(0); rotateY.set(0); }} style={{ rotateX, rotateY, transformPerspective: 1400 }}>
    <div className="case-index"><span>{project.number}</span><Icon aria-hidden="true" /></div>
    <div className="case-main">
      <p className="case-label">{project.label}</p>
      <h3>{project.name}</h3>
      <p className="case-summary">{project.summary}</p>
      <div className="architecture-flow" aria-label={`${project.name} architecture`}>
        {project.architecture.map((item, index) => <div key={item}><span>{item}</span>{index < project.architecture.length - 1 && <ArrowRight aria-hidden="true" />}</div>)}
      </div>
      <div className="case-outcome"><span>Engineering outcome</span><strong>{project.outcome}</strong></div>
      <button className="case-toggle" onClick={() => setExpanded(!expanded)} aria-expanded={expanded} aria-controls={panelId}>{expanded ? "Hide engineering details" : `View all ${project.contributions.length} engineering details`}<ChevronDown className={expanded ? "rotated" : ""} /></button>
      <AnimatePresence initial={false}>{expanded && <motion.div id={panelId} className="case-details" initial={reduced ? false : { opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
        {project.contributions.map((item) => <p key={item}><Check aria-hidden="true" />{item}</p>)}
      </motion.div>}</AnimatePresence>
      <div className="stack-list" aria-label="Technology stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
    </div>
  </motion.article>;
}
