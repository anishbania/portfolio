import { motion, useScroll, useSpring } from 'framer-motion'
import { Activity, ArrowDownRight, ArrowUpRight, Braces, Check, ChevronRight, Cloud, Database, Github, Layers3, Linkedin, Mail, Menu, Server, ShieldCheck, X, Zap } from 'lucide-react'
import { useEffect, useState } from 'react'
import Scene from './Scene.jsx'
import SystemExplorer from './ArchitectureScene.jsx'

const skills = [
  { group: 'Core', items: ['C#', '.NET 6–9', 'ASP.NET Core', 'REST APIs', 'SignalR'] },
  { group: 'Data', items: ['SQL Server', 'EF Core', 'Dapper', 'Redis GEO', 'Query Tuning'] },
  { group: 'Architecture', items: ['Clean Architecture', 'CQRS', 'SOLID', 'Repository Pattern', 'RBAC'] },
  { group: 'Delivery', items: ['Azure', 'Docker', 'AKS', 'GitHub Actions', 'IIS'] },
]

const projects = [
  {
    index: '01', title: 'Insurance Suite', label: 'Enterprise platform', icon: Server,
    summary: 'Three production insurance applications, designed and delivered end-to-end with secure workflows and reliable financial automation.',
    result: 'Reduced manual reconciliation and operational error',
    tags: ['ASP.NET Core', 'Angular', 'SQL Server', 'Hangfire', 'Docker'],
    color: 'mint',
  },
  {
    index: '02', title: 'Ride-Sharing Engine', label: 'Real-time infrastructure', icon: Zap,
    summary: 'A high-concurrency backend for live driver matching, deterministic pricing, billing, and geo-aware dispatch at low latency.',
    result: 'Real-time matching built for horizontal scale',
    tags: ['SignalR', 'Redis GEO', 'SQL Spatial', 'AKS', 'App Insights'],
    color: 'amber',
  },
]

const roles = [
  {
    period: '2023 — Now', role: '.NET Developer', company: 'Softech Foundation · Kathmandu',
    body: 'Leading backend design for production APIs and background systems. Building across .NET 6/8, Dapper, SQL Server, Azure Functions, Stripe, and structured observability.',
    stat: '25–35%', statLabel: 'faster hot-path responses',
  },
  {
    period: '2022 — 2023', role: 'Junior .NET Developer', company: 'TeamOne Technologies · Lalitpur',
    body: 'Built secure tourism platforms with ASP.NET Core and Angular, Azure media storage, JWT/OAuth2 authorization, and automated delivery pipelines.',
    stat: 'CI/CD', statLabel: 'automated staging & production',
  },
]

function Reveal({ children, className = '', delay = 0 }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: .7, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [activeSection, setActiveSection] = useState('top')
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 25, restDelta: .001 })

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    const sections = ['top', 'about', 'approach', 'work', 'experience', 'contact']
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => entry.isIntersecting && setActiveSection(entry.target.id))
    }, { rootMargin: '-42% 0px -50% 0px' })
    sections.map(id => document.getElementById(id)).filter(Boolean).forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const copyEmail = async () => {
    await navigator.clipboard.writeText('anishbaniya6@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="app">
      <motion.div className="progress" style={{ scaleX }} />
      <aside className="section-rail" aria-label="Page progress">
        {['top', 'about', 'approach', 'work', 'experience', 'contact'].map((id, index) => <a key={id} className={activeSection === id ? 'active' : ''} href={`#${id}`} aria-label={`Go to ${id}`}><span>0{index + 1}</span><i /></a>)}
      </aside>
      <header className="nav shell">
        <a className="brand" href="#top" aria-label="Anish Baniya home"><span>AB</span><i /></a>
        <nav className={menuOpen ? 'navlinks open' : 'navlinks'} aria-label="Main navigation">
          {['About', 'Approach', 'Work', 'Experience'].map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Let’s talk <ArrowUpRight size={15} /></a>
        </nav>
        <button className="menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <main id="top">
        <section className="hero shell">
          <div className="hero-copy">
            <motion.div className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .25 }}><span className="pulse" /> Anish Baniya · .NET / Backend Engineer</motion.div>
            <motion.h1 initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .85, ease: [.22, 1, .36, 1] }}>
              I engineer the<br />systems <em>behind</em><br />great products.
            </motion.h1>
            <motion.div className="hero-bottom" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .35, duration: .7 }}>
              <p>.NET developer turning complex business logic into fast, dependable software—from real-time mobility to financial platforms.</p>
              <a className="circle-link" href="#work" aria-label="Explore selected work"><ArrowDownRight /></a>
            </motion.div>
          </div>
          <motion.div className="scene-wrap" initial={{ opacity: 0, scale: .82 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: .15 }}>
            <Scene />
            <div className="scene-label label-a"><span>API</span> resilient by design</div>
            <div className="scene-label label-b"><span>SQL</span> tuned for speed</div>
            <div className="scene-label label-c"><span>AZ</span> ready to scale</div>
          </motion.div>
          <div className="hero-rail"><span>Kathmandu · Nepal</span><span>3+ years in production</span></div>
        </section>

        <section className="impact shell" aria-label="Career snapshot">
          <Reveal className="impact-intro"><span>Recruiter snapshot</span><p>Backend ownership from architecture to production.</p></Reveal>
          <Reveal className="impact-grid" delay={.08}>
            <div><strong>3+</strong><span>Years shipping<br />production software</span></div>
            <div><strong>25–35%</strong><span>Faster response<br />on optimized hot paths</span></div>
            <div><strong>2</strong><span>Complex domains<br />insurance + mobility</span></div>
            <div><strong>End-to-end</strong><span>Design · test · deploy<br />observe · improve</span></div>
          </Reveal>
        </section>

        <section className="manifesto shell" id="about">
          <Reveal className="section-kicker"><span>01</span> The operating principle</Reveal>
          <Reveal><p className="manifesto-text">Good backend engineering is invisible. <strong>It stays fast under pressure, fails gracefully, and gives teams confidence to ship.</strong> That’s the standard I build toward.</p></Reveal>
          <Reveal className="principles" delay={.1}>
            <div><Braces /><h3>Clarity first</h3><p>Clean boundaries and domain logic that a team can reason about.</p></div>
            <div><Database /><h3>Performance with proof</h3><p>Measure the hot path, tune the query, verify the outcome.</p></div>
            <div><Server /><h3>Production minded</h3><p>Observability, tests, delivery, and recovery belong in the design.</p></div>
          </Reveal>
        </section>

        <section className="approach shell" id="approach">
          <Reveal className="section-heading"><div className="section-kicker"><span>02</span> How I build</div><h2>A system you can<br /><em>reason about.</em></h2><p>Select each layer to see how I carry an idea from API contract to observable production software.</p></Reveal>
          <Reveal delay={.08}><SystemExplorer /></Reveal>
          <Reveal className="delivery-strip">
            <div><Layers3 /><span>Architecture</span><strong>Clear boundaries</strong></div>
            <div><ShieldCheck /><span>Quality</span><strong>Tests + security</strong></div>
            <div><Activity /><span>Performance</span><strong>Measured tuning</strong></div>
            <div><Cloud /><span>Operations</span><strong>Observable delivery</strong></div>
          </Reveal>
        </section>

        <section className="work shell" id="work">
          <Reveal className="section-heading"><div className="section-kicker"><span>03</span> Selected systems</div><h2>Work with<br /><em>real weight.</em></h2><p>Built around reliability, operational leverage, and measurable performance.</p></Reveal>
          <div className="project-grid">
            {projects.map((project, i) => {
              const Icon = project.icon
              return <Reveal key={project.title} delay={i * .12} className={`project-card ${project.color}`}>
                <div className="project-top"><span>{project.index} / 02</span><Icon /></div>
                <div className="project-visual"><div className="visual-ring"><Icon /><span className="orbit-dot" /></div><span className="project-label">{project.label}</span></div>
                <h3>{project.title}</h3><p>{project.summary}</p>
                <div className="project-result"><Check size={17} /> {project.result}</div>
                <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              </Reveal>
            })}
          </div>
        </section>

        <section className="experience shell" id="experience">
          <Reveal className="section-heading compact"><div className="section-kicker"><span>04</span> Experience</div><h2>Built in the<br /><em>real world.</em></h2></Reveal>
          <div className="timeline">
            {roles.map((role, i) => <Reveal className="role" key={role.company} delay={i * .1}>
              <div className="role-period">{role.period}</div>
              <div className="role-main"><h3>{role.role}</h3><h4>{role.company}</h4><p>{role.body}</p></div>
              <div className="role-stat"><strong>{role.stat}</strong><span>{role.statLabel}</span></div>
            </Reveal>)}
          </div>
        </section>

        <section className="capabilities shell">
          <Reveal className="section-kicker"><span>05</span> Technical range</Reveal>
          <div className="skill-grid">{skills.map((skill, i) => <Reveal className="skill-group" key={skill.group} delay={i * .06}><h3>{skill.group}</h3>{skill.items.map(item => <div key={item}><ChevronRight size={14} />{item}</div>)}</Reveal>)}</div>
          <Reveal className="education"><span>Foundation</span><div><strong>BSc. CSIT</strong><p>Tribhuvan University · 2019–2023</p></div><div><strong>Languages</strong><p>Nepali · English · Hindi</p></div></Reveal>
        </section>

        <section className="contact shell" id="contact">
          <Reveal>
            <div className="contact-kicker"><span className="pulse" /> Open to meaningful engineering challenges</div>
            <h2>Have a hard problem?<br /><em>Let’s make it simple.</em></h2>
            <div className="contact-actions">
              <a href="mailto:anishbaniya6@gmail.com" className="primary-button">Start a conversation <ArrowUpRight /></a>
              <button onClick={copyEmail} className="email-button">{copied ? <><Check size={18} /> Copied</> : 'anishbaniya6@gmail.com'}</button>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="footer shell"><div className="brand"><span>AB</span><i /></div><p>Designed & engineered in Kathmandu.</p><div className="socials"><a href="https://github.com/anishbania" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a><a href="https://www.linkedin.com/in/anish-baniya/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a><a href="mailto:anishbaniya6@gmail.com" aria-label="Email"><Mail /></a></div></footer>
    </div>
  )
}

export default App
