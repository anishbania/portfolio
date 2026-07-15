import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, Github,
  GraduationCap, Linkedin, Mail, MapPin, TerminalSquare,
} from "lucide-react";
import ContactForm from "@/components/ContactForm";
import Header from "@/components/Header";
import HeroSceneLoader from "@/components/three/HeroSceneLoader";
import MagneticLink from "@/components/ui/MagneticLink";
import ProjectCaseStudy from "@/components/ProjectCaseStudy";
import SmoothExperience from "@/components/SmoothExperience";
import TrajectorySection from "@/components/sections/TrajectorySection";
import { principles, profile, projects, roles, skillGroups } from "./content";

const navSections = ["about", "skills", "trajectory", "experience", "work", "education", "contact"];

export default function Home() {
  return <>
    <SmoothExperience />
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Header />
    <main id="main-content">
      <section className="hero shell" id="top" aria-labelledby="hero-title">
        <div className="hero-content">
          <p className="availability"><i /> Senior .NET Backend Engineer · Kathmandu, Nepal</p>
          <p className="hero-kicker">Anish Baniya / Software Engineer</p>
          <h1 id="hero-title">Backend depth.<br />Built toward<br /><em>intelligent systems.</em></h1>
          <p className="hero-copy">Senior .NET backend engineer building secure, observable production systems—now carrying that engineering discipline into AI and LLM application development.</p>
          <div className="hero-actions">
            <MagneticLink className="button button-primary" href="#work">View work <ArrowRight aria-hidden="true" /></MagneticLink>
            <MagneticLink className="button button-quiet" href={profile.resume} target="_blank" rel="noreferrer">Download CV <ArrowDown aria-hidden="true" /></MagneticLink>
            <a className="text-action" href="#contact">Contact <ArrowRight aria-hidden="true" /></a>
          </div>
        </div>
        <div className="hero-visual">
          <HeroSceneLoader />
          <div className="system-label label-gateway"><span>01</span> API gateway</div>
          <div className="system-label label-worker"><span>02</span> Background workers</div>
          <div className="system-label label-data"><span>03</span> Data layer</div>
          <div className="visual-caption"><TerminalSquare aria-hidden="true" /><span>Systems → intelligence</span><strong>scroll to transform</strong></div>
        </div>
        <a className="scroll-cue" href="#about"><span>Scroll to inspect</span><ArrowDown aria-hidden="true" /></a>
      </section>

      <section className="proof-strip" aria-label="Career highlights">
        <div className="shell proof-grid">
          <p><span>Experience</span><strong>3+ years</strong></p>
          <p><span>Measured impact</span><strong>~25–35% faster</strong></p>
          <p><span>Core domain</span><strong>.NET / SQL / Azure</strong></p>
          <p><span>Ownership</span><strong>Design → production</strong></p>
        </div>
      </section>

      <section className="section shell about-section" id="about" aria-labelledby="about-title">
        <SectionIntro number="01" label="About" />
        <div className="about-grid">
          <h2 id="about-title" data-reveal>I make difficult backend problems <em>understandable.</em></h2>
          <div className="about-copy" data-reveal>
            <p>For more than three years, I have built backend systems in C# and .NET—from legacy 4.x applications to modern .NET 6–9 services. My work centers on RESTful APIs, Clean Architecture, Repository patterns, and MSSQL performance.</p>
            <p>I care about the full production path: contracts, validation, tests, deployment, observability, and the query that becomes expensive under load. I am now extending that systems foundation toward AI engineering.</p>
          </div>
        </div>
        <div className="principle-grid">
          {principles.map(({ icon: Icon, title, copy }, index) => <article key={title} data-reveal><span>0{index + 1}</span><Icon aria-hidden="true" /><h3>{title}</h3><p>{copy}</p></article>)}
        </div>
      </section>

      <section className="section section-ruled" id="skills" aria-labelledby="skills-title">
        <div className="shell">
          <div className="section-heading" data-reveal><div><SectionIntro number="02" label="Technical range" /><h2 id="skills-title">A focused toolkit for<br /><em>production systems.</em></h2></div><p>Grouped by engineering responsibility so the signal is visible in seconds.</p></div>
          <div className="skills-grid">
            {skillGroups.map(({ title, icon: Icon, items }, index) => <article className="skill-group" key={title} data-reveal>
              <div className="skill-heading"><span>0{index + 1}</span><Icon aria-hidden="true" /></div><h3>{title}</h3><ul>{items.map((item) => <li key={item}><i />{item}</li>)}</ul>
            </article>)}
          </div>
        </div>
      </section>

      <TrajectorySection />

      <section className="section shell" id="experience" aria-labelledby="experience-title">
        <div className="section-heading" data-reveal><div><SectionIntro number="04" label="Experience" /><h2 id="experience-title">Shipping software with<br /><em>real consequences.</em></h2></div><p>Production ownership across performance, security, integrations, deployment, and reliability.</p></div>
        <div className="experience-timeline">
          <div className="timeline-progress" data-line-reveal />
          {roles.map((role, index) => <article className="experience-role" key={role.company} data-reveal>
            <div className="role-marker"><i /><span>0{index + 1}</span></div>
            <div className="role-meta"><p>{role.period}</p><span><MapPin aria-hidden="true" />{role.location}</span></div>
            <div className="role-content"><div className="role-title"><div><p>{role.company}</p><h3>{role.role}</h3></div>{index === 0 && <span className="current-role">Current</span>}</div><p className="role-summary">{role.summary}</p><ul>{role.bullets.map((bullet) => <li key={bullet}><Check aria-hidden="true" />{bullet}</li>)}</ul></div>
          </article>)}
        </div>
      </section>

      <section className="section section-ruled work-section" id="work" aria-labelledby="work-title">
        <div className="shell">
          <div className="section-heading" data-reveal><div><SectionIntro number="05" label="Featured systems" /><h2 id="work-title">Case studies in<br /><em>backend judgment.</em></h2></div><p>Architecture, responsibilities, and engineering outcomes—not a gallery of screenshots.</p></div>
          <div className="case-list">{projects.map(({ icon: _Icon, ...project }) => <ProjectCaseStudy key={project.name} project={project} />)}</div>
        </div>
      </section>

      <section className="section shell education-section" id="education" aria-labelledby="education-title">
        <SectionIntro number="06" label="Education" />
        <div className="education-card" data-reveal>
          <div className="education-icon"><GraduationCap aria-hidden="true" /></div>
          <div><p>Tribhuvan University</p><h2 id="education-title">Bachelor of Science in<br />Computer Science & IT</h2><span>November 2019 — July 2023</span></div>
          <div className="education-place"><MapPin aria-hidden="true" /><div><span>Samriddhi College</span><strong>Lokanthali, Bhaktapur</strong></div><a href="https://www.google.com/maps/search/?api=1&query=Samriddhi+College+Lokanthali" target="_blank" rel="noreferrer" aria-label="Open Samriddhi College in Google Maps">View map <ArrowUpRight /></a></div>
        </div>
      </section>

      <section className="section contact-section" id="contact" aria-labelledby="contact-title">
        <div className="shell contact-grid">
          <div className="contact-copy" data-reveal><SectionIntro number="07" label="Contact" /><h2 id="contact-title">Let’s build something<br /><em>dependable.</em></h2><p>If your product needs thoughtful backend engineering, send a short note. I’m especially interested in systems with meaningful scale, business complexity, or reliability challenges.</p>
            <div className="direct-links"><a href={`mailto:${profile.email}`}><Mail aria-hidden="true" /><span>Email<strong>{profile.email}</strong></span></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin aria-hidden="true" /><span>LinkedIn<strong>/in/anish-baniya</strong></span></a><a href={profile.github} target="_blank" rel="noreferrer"><Github aria-hidden="true" /><span>GitHub<strong>@anishbania</strong></span></a></div>
          </div>
          <div data-reveal><ContactForm /></div>
        </div>
      </section>
    </main>
    <footer className="site-footer"><div className="shell"><a className="brand" href="#top"><span>AB</span><i /></a><p>Senior .NET Backend Engineer · Kathmandu, Nepal</p><div>{navSections.slice(-3).map((id) => <a key={id} href={`#${id}`}>{id}</a>)}</div></div></footer>
  </>;
}

function SectionIntro({ number, label }: { number: string; label: string }) {
  return <p className="section-intro"><span>{number}</span>{label}</p>;
}
