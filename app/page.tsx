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

const footerLinks = ["work", "experience", "contact"];

export default function Home() {
  return <>
    <SmoothExperience />
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Header />
    <main id="main-content">
      <section className="hero shell" id="top" aria-labelledby="hero-title">
        <div className="hero-content">
          <p className="availability"><i /> Software Engineer · Kathmandu, Nepal</p>
          <p className="hero-kicker">.NET / Cloud / Applied AI</p>
          <h1 id="hero-title">Backend depth.<br />Product thinking.<br /><em>Built for what’s next.</em></h1>
          <p className="hero-copy">I design dependable software—from high-performance APIs and real-time platforms to cloud systems prepared for intelligent experiences.</p>
          <div className="hero-actions">
            <MagneticLink className="button button-primary" href="#work">Explore selected work <ArrowRight aria-hidden="true" /></MagneticLink>
            <MagneticLink className="button button-quiet" href={profile.resume} target="_blank" rel="noreferrer">Download CV <ArrowDown aria-hidden="true" /></MagneticLink>
            <a className="text-action" href="#contact">Start a conversation <ArrowRight aria-hidden="true" /></a>
          </div>
        </div>
        <div className="hero-visual">
          <HeroSceneLoader />
          <div className="system-label label-gateway"><span>01</span> API gateway</div>
          <div className="system-label label-worker"><span>02</span> Async workers</div>
          <div className="system-label label-data"><span>03</span> Data layer</div>
          <div className="visual-caption"><TerminalSquare aria-hidden="true" /><span>Systems → intelligence</span><strong>scroll to transform</strong></div>
        </div>
        <a className="scroll-cue" href="#about"><span>Scroll to inspect</span><ArrowDown aria-hidden="true" /></a>
      </section>

      <section className="proof-strip" aria-label="Career highlights">
        <div className="shell proof-grid">
          <p><span>Production experience</span><strong>3+ years</strong></p>
          <p><span>Performance impact</span><strong>25–35% faster</strong></p>
          <p><span>Core toolkit</span><strong>.NET / SQL / Azure</strong></p>
          <p><span>Delivery scope</span><strong>Design → production</strong></p>
        </div>
      </section>

      <section className="section shell about-section" id="about" aria-labelledby="about-title">
        <SectionIntro number="01" label="Profile" />
        <div className="about-grid">
          <h2 id="about-title" data-reveal>I turn complex systems into <em>clear outcomes.</em></h2>
          <div className="about-copy" data-reveal>
            <p>I’m a software engineer focused on the full production path: thoughtful contracts, secure implementation, fast data access, automated delivery, and observable operation. My foundation is C# and .NET; my direction includes cloud-native and AI-enabled products.</p>
          </div>
        </div>
        <div className="principle-grid">
          {principles.map(({ icon: Icon, title, copy }, index) => <article key={title} data-reveal><span>0{index + 1}</span><Icon aria-hidden="true" /><h3>{title}</h3><p>{copy}</p></article>)}
        </div>
      </section>

      <section className="section section-ruled work-section" id="work" aria-labelledby="work-title">
        <div className="shell">
          <div className="section-heading" data-reveal><div><SectionIntro number="02" label="Selected work" /><h2 id="work-title">Proof through<br /><em>real systems.</em></h2></div><p>Two concise case studies showing architecture, judgment, and measurable engineering value.</p></div>
          <div className="case-list">{projects.map(({ icon: _Icon, ...project }) => <ProjectCaseStudy key={project.name} project={project} />)}</div>
        </div>
      </section>

      <section className="section shell" id="experience" aria-labelledby="experience-title">
        <div className="section-heading" data-reveal><div><SectionIntro number="03" label="Experience" /><h2 id="experience-title">Ownership from<br /><em>idea to operation.</em></h2></div><p>A compact view of the responsibilities and outcomes most relevant to a hiring team.</p></div>
        <div className="experience-timeline">
          <div className="timeline-progress" data-line-reveal />
          {roles.map((role, index) => <article className="experience-role" key={role.company} data-reveal>
            <div className="role-marker"><i /><span>0{index + 1}</span></div>
            <div className="role-meta"><p>{role.period}</p><span><MapPin aria-hidden="true" />{role.location}</span></div>
            <div className="role-content"><div className="role-title"><div><p>{role.company}</p><h3>{role.role}</h3></div>{index === 0 && <span className="current-role">Current</span>}</div><p className="role-summary">{role.summary}</p><ul>{role.bullets.map((bullet) => <li key={bullet}><Check aria-hidden="true" />{bullet}</li>)}</ul></div>
          </article>)}
        </div>
      </section>

      <section className="section section-ruled" id="skills" aria-labelledby="skills-title">
        <div className="shell">
          <div className="section-heading" data-reveal><div><SectionIntro number="04" label="Capabilities" /><h2 id="skills-title">A focused toolkit for<br /><em>production systems.</em></h2></div><p>Grouped by responsibility so technical fit is visible in seconds.</p></div>
          <div className="skills-grid">
            {skillGroups.map(({ title, icon: Icon, items }, index) => <article className="skill-group" key={title} data-reveal>
              <div className="skill-heading"><span>0{index + 1}</span><Icon aria-hidden="true" /></div><h3>{title}</h3><ul>{items.map((item) => <li key={item}><i />{item}</li>)}</ul>
            </article>)}
          </div>
        </div>
      </section>

      <TrajectorySection />

      <section className="section shell education-section" id="education" aria-labelledby="education-title">
        <SectionIntro number="06" label="Education" />
        <div className="education-card" data-reveal>
          <div className="education-icon"><GraduationCap aria-hidden="true" /></div>
          <div><p>Tribhuvan University</p><h2 id="education-title">BSc Computer Science<br />& Information Technology</h2><span>November 2019 — July 2023</span></div>
          <div className="education-place"><MapPin aria-hidden="true" /><div><span>Samriddhi College</span><strong>Lokanthali, Bhaktapur</strong></div><a href="https://www.google.com/maps/search/?api=1&query=Samriddhi+College+Lokanthali" target="_blank" rel="noreferrer" aria-label="Open Samriddhi College in Google Maps">View map <ArrowUpRight /></a></div>
        </div>
      </section>

      <section className="section contact-section" id="contact" aria-labelledby="contact-title">
        <div className="shell contact-grid">
          <div className="contact-copy" data-reveal><SectionIntro number="07" label="Contact" /><h2 id="contact-title">Have a meaningful<br /><em>problem to solve?</em></h2><p>Tell me what you’re building, what is getting in the way, and where thoughtful engineering could make the difference.</p>
            <div className="direct-links"><a href={`mailto:${profile.email}`}><Mail aria-hidden="true" /><span>Email<strong>{profile.email}</strong></span></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin aria-hidden="true" /><span>LinkedIn<strong>/in/anish-baniya</strong></span></a><a href={profile.github} target="_blank" rel="noreferrer"><Github aria-hidden="true" /><span>GitHub<strong>@anishbania</strong></span></a></div>
          </div>
          <div data-reveal><ContactForm /></div>
        </div>
      </section>
    </main>
    <footer className="site-footer"><div className="shell"><a className="brand" href="#top" aria-label="Back to top"><span>AB</span><i /></a><p>Designed and developed in Kathmandu, Nepal.</p><div>{footerLinks.map((id) => <a key={id} href={`#${id}`}>{id}</a>)}</div></div></footer>
  </>;
}

function SectionIntro({ number, label }: { number: string; label: string }) {
  return <p className="section-intro"><span>{number}</span>{label}</p>;
}
