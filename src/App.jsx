import { useState } from 'react'
import { motion } from 'motion/react'
import {
  ArrowUpRight, Mail, Menu, X,
  Download, Code2, BrainCircuit, Database, BriefcaseBusiness, GraduationCap,
  Sparkles, MapPin, Terminal, ChevronRight
} from 'lucide-react'
import { profile, skills, experience, projects, education, certifications } from './data'

// Temporary icon substitutes for brand icons
const Github = Code2;
const Linkedin = BriefcaseBusiness;

const fade = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } }
const reveal = { initial: 'hidden', whileInView: 'visible', viewport: { once: true, amount: 0.12 }, variants: fade, transition: { duration: .55 } }

function SectionHeading({ eyebrow, title, description }) {
  return <motion.div {...reveal} className="section-heading">
    <span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{description && <p>{description}</p>}
  </motion.div>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const nav = [['About', '#about'], ['Skills', '#skills'], ['Experience', '#experience'], ['Projects', '#projects'], ['Research', '#research'], ['Education', '#education'], ['Contact', '#contact']]
  const closeMenu = () => setMenuOpen(false)

  return <div className="app-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="navbar">
      <a className="brand" href="#home" onClick={closeMenu}>DK<span>.</span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {nav.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
        <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
      </nav>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.div {...reveal} className="availability"><span className="status-dot"/> MCA 2027 · OPEN TO LEARNING & OPPORTUNITIES</motion.div>
          <motion.p {...reveal} className="hero-intro">HELLO, I'M {profile.name.toUpperCase()}</motion.p>
          <motion.h1 {...reveal}>Building software.<br/><span>Exploring intelligence.</span></motion.h1>
          <motion.h2 {...reveal}>{profile.headline}</motion.h2>
          <motion.p {...reveal} className="hero-description">I develop practical applications and explore intelligent solutions through Python, machine learning, AI and data analytics.</motion.p>
          <motion.div {...reveal} className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button button-secondary" href={profile.resume} download><Download size={16}/> Download resume</a>
          </motion.div>
          <motion.div {...reveal} className="social-row">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a>
            <span className="social-divider"/>
            <span><MapPin size={14}/> {profile.location}</span>
          </motion.div>
        </div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8 }}>
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
          <div className="portrait-card">
            <div className="portrait-placeholder">
            <img
            src={`${import.meta.env.BASE_URL}images/profile.jpeg`}
            alt="Deepak Karthik"
            className="profile-photo"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          </div>
            <div className="portrait-caption"><span className="caption-icon"><Code2 size={17}/></span><div><strong>Developer mindset</strong><small>Learn · Build · Improve</small></div><Sparkles size={17} className="caption-spark"/>
            </div>
          </div>
          <div className="float-chip chip-python"><Terminal size={15}/> Python</div>
          <div className="float-chip chip-ai"><BrainCircuit size={15}/> AI / ML</div>
          <div className="float-chip chip-data"><Database size={15}/> Data</div>
          <div className="visual-glow"/>
        </motion.div>
      </section>

      <section className="quick-facts section-wrap">
        <div><strong>2027</strong><span>MCA graduating batch</span></div><div><strong>3</strong><span>Internship experiences</span></div><div><strong>4</strong><span>Featured projects</span></div><div><strong>AI + Dev</strong><span>Areas of interest</span></div>
      </section>

      <section className="section-wrap section-block" id="about">
        <SectionHeading eyebrow="01 / ABOUT" title="A little about me" description="A developer in progress, driven by curiosity and practical problem-solving."/>
        <div className="about-grid">
          <div className="about-main"><p className="large-copy">I'm an MCA student at <span>SASTRA Deemed University</span> with a foundation in Python development, machine learning and data analytics.</p><p>My experience spans Python full-stack development, dashboard-driven analysis and AI chatbot research. I enjoy turning ideas into usable applications, understanding how systems work and continuously strengthening my engineering skills.</p><p>I'm currently focused on growing as a software professional while exploring how AI and data can solve practical problems.</p></div>
          <div className="about-side"><div className="info-tile"><GraduationCap/><span>Currently studying</span><strong>MCA · SASTRA Deemed University</strong></div><div className="info-tile"><BriefcaseBusiness/><span>Experience areas</span><strong>Development · Analytics · AI Research</strong></div><div className="info-tile"><Sparkles/><span>What motivates me</span><strong>Building useful, thoughtful technology</strong></div></div>
        </div>
      </section>

      <section className="section-wrap section-block" id="skills">
        <SectionHeading eyebrow="02 / TOOLKIT" title="Skills & technologies" description="Tools and concepts I've worked with across internships, coursework and projects."/>
        <div className="skills-grid">{skills.map((group, i) => <motion.article {...reveal} transition={{ delay: i * .06 }} className="skill-card" key={group.title}><div className="skill-card-top"><span className="skill-index">0{i+1}</span><Code2 size={19}/></div><h3>{group.title}</h3><div className="tag-list">{group.items.map(item => <span className="tag" key={item}>{item}</span>)}</div></motion.article>)}</div>
      </section>

      <section className="section-wrap section-block" id="experience">
        <SectionHeading eyebrow="03 / EXPERIENCE" title="Where I've learned by doing" description="Internship and research experiences that shaped my technical foundation."/>
        <div className="timeline">{experience.map((item, i) => <motion.article {...reveal} className="timeline-item" key={item.role}><div className="timeline-marker">{String(i+1).padStart(2,'0')}</div><div className="timeline-content"><div className="timeline-meta"><span>{item.date}</span><span className="timeline-type">INTERNSHIP / RESEARCH</span></div><h3>{item.role}</h3><h4>{item.company}</h4><p>{item.description}</p><ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul></div></motion.article>)}</div>
      </section>

      <section className="section-wrap section-block" id="projects">
        <SectionHeading eyebrow="04 / SELECTED WORK" title="Projects built with purpose" description="A selection of development, machine learning, research and analytics work."/>
        <div className="projects-grid">{projects.map((project, i) => <motion.article {...reveal} transition={{ delay: i * .07 }} className="project-card" key={project.number}>
        <div className={`project-art art-${i + 1}`}>
            {project.image && (
              <img
                src={project.image}
                alt={`${project.title} preview`}
                className="project-image"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            )}

            <span className="project-number">{project.number}</span>
            <span className="art-label">{project.category}</span>
          </div>
          <div className="project-body"><span className="project-category">{project.category}</span><h3>{project.title}</h3><p>{project.description}</p><div className="tag-list">{project.stack.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
            <details className="project-details"><summary>Explore project details <ChevronRight size={15}/></summary><ul>{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul><p className="project-note">{project.note}</p></details>
            <div className="project-links">{project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15}/></a>}{project.github && <a href={project.github} target="_blank" rel="noreferrer"><Github size={15}/> GitHub <ArrowUpRight size={15}/></a>}</div>
          </div>
        </motion.article>)}</div>
      </section>

      <section className="section-wrap section-block research-section" id="research">
        <SectionHeading eyebrow="05 / RESEARCH" title="Research beyond the interface" description="Exploring language models and retrieval techniques for legal information access."/>
        <div className="research-card"><div className="research-icon"><BrainCircuit size={34}/></div><div><span className="eyebrow">NIT TRICHY · ADCOM 2024</span><h3>Transforming Legal Assistance: A Chatbot-Driven Analysis of India's Legislative Reforms</h3><p>Research internship work involving a legal chatbot, Indian legislative material, NLP and large language model approaches including Llama-2 and Mistral, with retrieval-augmented generation exploration.</p><div className="tag-list"><span className="tag">NLP</span><span className="tag">LLMs</span><span className="tag">RAG</span><span className="tag">Legal technology</span></div><p className="research-footnote">Research findings presented at ADCOM 2024 at IIIT Bangalore. Add the verified paper title, publication details or conference evidence when available.</p><a className="text-link" href="https://github.com/K-deepak-10/ChatBot" target="_blank" rel="noreferrer">Explore chatbot repository <ArrowUpRight size={15}/></a></div></div>
      </section>

      <section className="section-wrap section-block" id="education">
        <SectionHeading eyebrow="06 / BACKGROUND" title="Education & learning" description="Academic foundations and ongoing professional learning."/>
        <div className="education-grid">{education.map(item => <article className="education-card" key={item.degree}><GraduationCap/><span>{item.date}</span><h3>{item.degree}</h3><p>{item.institution}</p><strong>{item.result}</strong></article>)}</div>
        <h3 className="subsection-title">Certifications & learning</h3><div className="cert-list">{certifications.map((cert, i) => <div className="cert-row" key={cert.name}><span className="cert-count">{String(i+1).padStart(2,'0')}</span><div><strong>{cert.name}</strong><small>{cert.status}</small></div><Sparkles size={16}/></div>)}</div>
      </section>

      <section className="section-wrap contact-section" id="contact">
        <div className="contact-panel"><span className="eyebrow">07 / GET IN TOUCH</span><h2>Have an opportunity<br/><span>or an idea to discuss?</span></h2><p>I'm always interested in connecting with people working on software, AI and data-driven solutions.</p><div className="contact-actions"><a className="button button-primary" href={profile.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={16}/></a><a className="button button-secondary" href={profile.github} target="_blank" rel="noreferrer">Explore GitHub <Github size={16}/></a></div><div className="contact-social"><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>{profile.email && <a href={`mailto:${profile.email}`}><Mail size={17}/> Email</a>}</div></div>
      </section>
    </main>
    <footer className="footer section-wrap"><a className="brand" href="#home">DK<span>.</span></a><span>Designed & built with curiosity by Deepak Karthik.</span><a href="#home">Back to top <ArrowUpRight size={14}/></a></footer>
  </div>
}

export default App
