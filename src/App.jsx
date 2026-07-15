import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import {
  Activity, ArrowDown, ArrowUp, ArrowUpRight, Blocks, Braces, Building2, Check, ChevronRight,
  CircleDot, Cloud, Code2, Database, Gauge, Github, GraduationCap, Languages,
  Layers3, Linkedin, Mail, MapPin, Menu, Network, Server, ShieldCheck, TestTube2, Workflow, X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import Scene from './Scene.jsx'
import SystemExplorer from './ArchitectureScene.jsx'
import CollegeScene from './CollegeScene.jsx'
import ProjectScene from './ProjectScene.jsx'

const skillGroups = [
  { group: 'Languages & frameworks', icon: Code2, items: ['C#', '.NET 4.7+', '.NET 6-9', 'ASP.NET Web API', 'ASP.NET MVC', 'Angular', 'TypeScript'] },
  { group: 'Architecture', icon: Blocks, items: ['Clean Architecture', 'Repository Pattern', 'CQRS', 'Dependency Injection', 'SOLID', 'AutoMapper'] },
  { group: 'Data', icon: Database, items: ['SQL Server', 'Dapper', 'Entity Framework Core', 'Indexing', 'Query Tuning', 'Redis GEO'] },
  { group: 'Cloud & delivery', icon: Cloud, items: ['Azure', 'IIS', 'Docker', 'AKS', 'GitHub Actions', 'CI/CD'] },
  { group: 'Quality', icon: TestTube2, items: ['xUnit', 'Moq', 'Integration Tests', 'Postman', 'Swagger / OpenAPI'] },
  { group: 'Observability', icon: Activity, items: ['Serilog', 'NLog', 'Application Insights', 'Azure Monitor', 'Structured Logging'] },
  { group: 'Backend systems', icon: Server, items: ['REST APIs', 'SignalR', 'Hangfire', 'Windows Services', 'Azure Functions', 'Stripe'] },
  { group: 'Engineering practice', icon: Workflow, items: ['Git & GitHub', 'Jira', 'Agile / Scrum', 'Security', 'Code Reviews', 'Mentoring'] },
]

const navItems = [
  ['About', 'about'], ['Approach', 'approach'], ['Work', 'work'],
  ['Experience', 'experience'], ['Skills', 'skills'], ['Foundation', 'foundation'],
]

const projects = [
  {
    index: '01', title: 'Insurance Suite', type: 'Enterprise insurance platform', icon: ShieldCheck,
    intro: 'Three insurance applications taken from initial design to final delivery across full-stack architecture, operations, and financial automation.',
    impact: 'Reduced manual data entry and reconciliation error through dependable financial batch processing.',
    meta: [['Role', 'Full-stack engineer'], ['Scope', '3 applications'], ['Focus', 'Security & automation']],
    stack: ['ASP.NET Core', 'EF Core', 'SQL Server', 'Angular', 'Hangfire', 'Docker', 'GitHub Actions'],
    contributions: [
      'Led full-stack development across three insurance applications from system design through production delivery.',
      'Architected RBAC security, server and client validation, and secure file-upload pipelines.',
      'Built RESTful APIs and third-party integrations with automated Hangfire workflows and scheduled tasks.',
      'Containerized services with Docker Compose for environment parity and on-premise deployments.',
      'Engineered CI/CD pipelines for build, test, and deployment, with detailed operational runbooks.',
      'Improved stability with xUnit unit and integration tests, centralized logging, and SQL tuning.',
      'Automated premium reconciliation and settlement processing to reduce manual financial operations.',
    ],
    tone: 'mint',
  },
  {
    index: '02', title: 'Ride-Sharing Engine', type: 'Real-time mobility infrastructure', icon: Network,
    intro: 'A high-concurrency backend for live location, rapid matching, deterministic fares, automated billing, and geo-aware dispatch.',
    impact: 'Ultra-low-latency driver lookup with horizontally scalable, observable Azure deployment.',
    meta: [['Role', 'Backend engineer'], ['System', 'Real-time platform'], ['Focus', 'Geo & scale']],
    stack: ['ASP.NET Core', 'SignalR', 'Redis GEO', 'SQL Spatial', 'Hangfire', 'AKS', 'App Insights'],
    contributions: [
      'Engineered an async ASP.NET Core and SignalR backend for high concurrent-user loads and live updates.',
      'Combined SQL Server Spatial and Redis GEO for ultra-low-latency driver-to-rider matching.',
      'Created a deterministic Pricing Service with validated rules and Redis-cached rate tables.',
      'Used Hangfire for matchmaking, automated billing, and financial reconciliation workflows.',
      'Designed Azure-native deployment across AKS and App Services with Docker and automated CI/CD.',
      'Added centralized Serilog, distributed tracing, metrics, and proactive Application Insights alerts.',
      'Applied indexing, query tuning, connection pooling, and multi-tier caching for peak-load throughput.',
    ],
    tone: 'amber',
  },
]

const roles = [
  {
    period: 'May 2023 - Present', role: 'Software Engineer (.NET)', company: 'Softech Foundation', place: 'Kathmandu',
    overview: 'Own backend design, production delivery, performance, integrations, and operational reliability for .NET systems.',
    highlights: [
      'Lead REST API design in .NET 6/8 using Clean Architecture and Repository patterns.',
      'Build MSSQL and Dapper hot paths; indexing and query work reduced response times by 25-35%.',
      'Deploy to IIS and Azure App Service with environment configuration, logging, and stable app pools.',
      'Build Windows Services and Azure Functions for reconciliation, notifications, and batch work.',
      'Integrate Stripe and notification APIs with reliable webhooks and idempotency checks.',
      'Write xUnit/Moq unit and integration tests and improve critical-path coverage.',
      'Use AutoMapper, Serilog, central logging, and alerting to shorten incident response.',
      'Partner with Angular teams on API contracts and end-to-end delivery in Agile sprints.',
    ],
  },
  {
    period: 'Aug 2022 - Apr 2023', role: 'Junior Software Engineer (.NET)', company: 'TeamOne Technologies', place: 'Lalitpur',
    overview: 'Built secure tourism marketing applications and strengthened automated delivery and engineering practice.',
    highlights: [
      'Built ASP.NET Core web features in close collaboration with Angular engineers.',
      'Delivered secure upload workflows, Azure Storage media handling, and JWT/OAuth2 authorization.',
      'Created GitHub Actions pipelines that automated tests and staging/production deployment.',
      'Contributed through reviews and pair programming, and mentored interns on testing and SOLID design.',
    ],
  },
]

function Reveal({ children, className = '', delay = 0 }) {
  const reduceMotion = useReducedMotion()
  return <motion.div className={className} initial={reduceMotion ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-70px' }} transition={{ duration: reduceMotion ? 0 : .75, delay: reduceMotion ? 0 : delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>
}

function ProjectCard({ project, delay }) {
  const [expanded, setExpanded] = useState(false)
  const Icon = project.icon
  const shown = expanded ? project.contributions : project.contributions.slice(0, 4)
  const detailsId = `project-${project.index}-details`
  return <Reveal delay={delay} className={`project-card ${project.tone}`}>
    <div className="project-header"><span>{project.index} / 02</span><div className="project-icon"><Icon /></div></div>
    <div className="project-object-stage">
      <ProjectScene type={project.index === '01' ? 'insurance' : 'mobility'} />
      <span>{project.index === '01' ? 'Protected financial workflow' : 'Real-time geo dispatch'}</span>
    </div>
    <div className="project-title"><span>{project.type}</span><h3>{project.title}</h3><p>{project.intro}</p></div>
    <div className="project-meta" aria-label={`${project.title} project summary`}>{project.meta.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
    <div className="project-impact"><Gauge /><div><span>Engineering outcome</span><strong>{project.impact}</strong></div></div>
    <div className="contribution-list" id={detailsId}>
      {shown.map((item, i) => <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} key={item}><span>0{i + 1}</span><p>{item}</p></motion.div>)}
    </div>
    <button className="expand-button" onClick={() => setExpanded(!expanded)} aria-expanded={expanded} aria-controls={detailsId}>{expanded ? 'Show concise view' : `View all ${project.contributions.length} contributions`}<ChevronRight className={expanded ? 'up' : ''} /></button>
    <div className="tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
  </Reveal>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [activeSection, setActiveSection] = useState('about')
  const [showTop, setShowTop] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 25, restDelta: .001 })

  useEffect(() => {
    const close = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    return () => document.body.classList.remove('menu-open')
  }, [menuOpen])

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActiveSection(visible.target.id)
    }, { rootMargin: '-28% 0px -58%', threshold: [0, .2, .5] })
    navItems.forEach(([, id]) => { const section = document.getElementById(id); if (section) observer.observe(section) })
    const onScroll = () => setShowTop(window.scrollY > 850)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => { observer.disconnect(); window.removeEventListener('scroll', onScroll) }
  }, [])

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText('anishbaniya6@gmail.com') }
    catch { window.location.href = 'mailto:anishbaniya6@gmail.com' }
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  return <div className="app">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <motion.div className="progress" style={{ scaleX }} />
    <header className="nav shell">
      <a className="brand" href="#main-content" aria-label="Anish Baniya, back to top"><span>AB</span><i /></a>
      <nav className={menuOpen ? 'navlinks open' : 'navlinks'} id="primary-navigation" aria-label="Primary navigation">
        {navItems.map(([label, id]) => <a className={activeSection === id ? 'active' : ''} aria-current={activeSection === id ? 'location' : undefined} key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
        <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Let's talk <ArrowUpRight /></a>
      </nav>
      <button className="menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="primary-navigation">{menuOpen ? <X /> : <Menu />}</button>
    </header>

    <main id="main-content">
      <section className="hero shell">
        <div className="hero-copy">
          <motion.div className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .2 }}><span className="pulse" /> Software Engineer - Kathmandu, Nepal</motion.div>
          <motion.h1 initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, ease: [.22, 1, .36, 1] }}>I build the<br /><em>logic beneath</em><br />the experience.</motion.h1>
          <motion.p className="hero-summary" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .3 }}>Software Engineer specializing in .NET systems: secure APIs, real-time infrastructure, performant data paths, and production delivery.</motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .45 }}>
            <a className="primary-button" href="#work">Explore my work <ArrowDown /></a>
            <a className="text-link" href="/Anish_Baniya_Dotnet_Developer.pdf" target="_blank" rel="noreferrer">View CV <ArrowUpRight /></a>
          </motion.div>
        </div>
        <motion.div className="scene-wrap" initial={{ opacity: 0, scale: .86 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2 }}>
          <Scene />
          <div className="scene-label label-a"><Braces /><span>API contracts</span></div>
          <div className="scene-label label-b"><Database /><span>Data paths</span></div>
          <div className="scene-label label-c"><Cloud /><span>Cloud delivery</span></div>
        </motion.div>
        <div className="hero-rail"><span>3+ years in production</span><span>C# / .NET / Azure</span><span>Available for meaningful engineering</span></div>
      </section>

      <section className="snapshot shell" aria-label="Career snapshot">
        <Reveal><span className="micro-label">At a glance</span></Reveal>
        {[['3+', 'years building production software'], ['25-35%', 'faster performance on optimized hot paths'], ['2', 'complex domains: insurance and mobility'], ['End-to-end', 'design, test, deploy, observe, improve']].map(([number, label], i) => <Reveal delay={i * .06} key={label}><strong>{number}</strong><p>{label}</p></Reveal>)}
      </section>

      <section className="about shell" id="about">
        <Reveal className="section-kicker"><span>01</span> Engineering philosophy</Reveal>
        <Reveal><p className="manifesto">The best systems feel calm under pressure. <strong>I turn complex business rules into software that stays fast, testable, secure, and understandable.</strong></p></Reveal>
        <div className="principles">
          {[ [Layers3, 'Clear architecture', 'Boundaries and domain logic a team can safely extend.'], [Gauge, 'Measured performance', 'Profile the path, tune the query, prove the result.'], [CircleDot, 'Production ownership', 'Tests, delivery, logging, and recovery designed together.'] ].map(([Icon, title, copy], i) => <Reveal key={title} delay={i * .08}><Icon /><span>0{i + 1}</span><h3>{title}</h3><p>{copy}</p></Reveal>)}
        </div>
      </section>

      <section className="approach shell" id="approach">
        <Reveal className="section-heading"><div><div className="section-kicker"><span>02</span> System thinking</div><h2>From contract to<br /><em>observable production.</em></h2></div><p>Select a node. Explore how each engineering layer supports the next.</p></Reveal>
        <Reveal><SystemExplorer /></Reveal>
      </section>

      <section className="work shell" id="work">
        <Reveal className="section-heading"><div><div className="section-kicker"><span>03</span> Project work</div><h2>Systems with<br /><em>real responsibility.</em></h2></div></Reveal>
        <div className="project-grid">{projects.map((project, i) => <ProjectCard key={project.title} project={project} delay={i * .1} />)}</div>
      </section>

      <section className="experience shell" id="experience">
        <Reveal className="section-heading"><div><div className="section-kicker"><span>04</span> Experience</div><h2>Built and shipped<br /><em>in the real world.</em></h2></div></Reveal>
        <div className="timeline">{roles.map((role, i) => <Reveal className="role" key={role.company} delay={i * .08}>
          <div className="role-meta"><span>{role.period}</span><i /> <p>{role.place}</p></div>
          <div className="role-body"><h3>{role.role}</h3><h4>{role.company}</h4><p className="role-overview">{role.overview}</p><div className="role-points">{role.highlights.map(item => <div key={item}><Check /><span>{item}</span></div>)}</div></div>
        </Reveal>)}</div>
      </section>

      <section className="capabilities shell" id="skills">
        <Reveal className="section-heading"><div><div className="section-kicker"><span>05</span> Technical range</div><h2>Tools chosen<br /><em>with intention.</em></h2></div></Reveal>
        <div className="skill-grid">{skillGroups.map((group, i) => { const Icon = group.icon; return <Reveal className="skill-card" key={group.group} delay={(i % 4) * .05}><div className="skill-icon"><Icon /></div><h3>{group.group}</h3><div>{group.items.map(item => <span key={item}>{item}</span>)}</div></Reveal> })}</div>
      </section>

      <section className="foundation shell" id="foundation">
        <Reveal className="foundation-copy"><div className="section-kicker"><span>06</span> Foundation</div><h2>Where the<br /><em>thinking began.</em></h2><div className="degree"><GraduationCap /><div><strong>B.Sc. CSIT</strong><span>Tribhuvan University</span></div></div><p>Samriddhi College, Lokanthali<br />November 2019 - July 2023</p><div className="language-row"><Languages /><span>Nepali - Native</span><span>English - Fluent</span><span>Hindi - Fluent</span></div></Reveal>
        <Reveal className="college-stage" delay={.1}><CollegeScene /><div className="college-caption"><Building2 /><div><span>Samriddhi College</span><strong>Lokanthali, Bhaktapur</strong></div></div><a className="map-link" href="https://www.google.com/maps/search/?api=1&query=Samriddhi+College+Lokanthali" target="_blank" rel="noreferrer" aria-label="Open Samriddhi College in Google Maps"><MapPin /> Open in Maps <ArrowUpRight /></a><div className="stage-hint">Drag and scroll to explore</div></Reveal>
      </section>

      <section className="contact shell" id="contact"><Reveal><div className="contact-kicker"><span className="pulse" /> Open to meaningful engineering challenges</div><h2>Have a hard problem?<br /><em>Let's make it simple.</em></h2><div className="contact-actions"><a href="mailto:anishbaniya6@gmail.com" className="primary-button">Start a conversation <ArrowUpRight /></a><button onClick={copyEmail} className="email-button">{copied ? <><Check /> Copied</> : 'anishbaniya6@gmail.com'}</button></div></Reveal></section>
    </main>

    <footer className="footer shell"><div className="brand"><span>AB</span><i /></div><p>Designed and engineered in Kathmandu.</p><div className="socials"><a href="https://github.com/anishbania" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a><a href="https://www.linkedin.com/in/anish-baniya/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a><a href="mailto:anishbaniya6@gmail.com" aria-label="Email"><Mail /></a></div></footer>
    <AnimatePresence>{showTop && <motion.a className="back-to-top" href="#main-content" aria-label="Back to top" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}><ArrowUp /></motion.a>}</AnimatePresence>
    <div className="copy-status" role="status" aria-live="polite">{copied ? 'Email copied to clipboard' : ''}</div>
  </div>
}

export default App
