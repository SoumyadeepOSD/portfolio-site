import { useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  Briefcase,
  Download,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  Hash,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Medal,
  Menu,
  Quote,
  Search,
  Sparkles,
  Terminal,
  Trophy,
  Youtube,
  X,
} from 'lucide-react';

const links = {
  linkedin: 'https://www.linkedin.com/in/soumyadeep-das-bhowmick-01a882234',
  linkedinCertifications: 'https://www.linkedin.com/in/soumyadeep-das-bhowmick-01a882234/details/certifications/',
  github: 'https://www.github.com/SoumyadeepOSD',
  portfolio: 'https://devnotify.vercel.app',
  hashnode: 'https://hashnode.com/@SoumyadeepOSD',
  youtube: 'https://www.youtube.com/@Open-Container',
  researchgate: 'https://www.researchgate.net/publication/396476773_A_Comparative_Study_Between_VGG-19_and_AlexNet_on_Leukemia_Cancer_Cell_Detection',
  email: 'mailto:soumyadeep.official.2004@gmail.com',
  resume: '/SOUMYADEEP_DAS_BHOWMICK_RESUME.pdf',
};

const projects = [
  {
    number: '01',
    title: 'Biolysis',
    label: 'Multimedia search engine',
    description:
      'A GenAI platform for chemical research, combining 3D visualization, reaction generation, chat, and a virtual lab.',
    stack: ['Python', 'FastAPI', 'Next.js', 'Three.js'],
    repository: 'https://github.com/SoumyadeepOSD/Biolysis-Frontend',
    demo: 'https://biolysis-frontend.vercel.app',
    featured: true,
  },
  {
    number: '02',
    title: 'Productive',
    label: 'Real-time collaboration tool',
    description:
      'A shared workspace pairing text and drawing editors for developers and designers who need to think together.',
    stack: ['Next.js', 'Clerk', 'Shadcn', 'HyperUI'],
    repository: 'https://github.com/SoumyadeepOSD/WorkStack',
    demo: 'https://slate-sepia.vercel.app',
  },
  {
    number: '03',
    title: 'PDF Scanner',
    label: 'Mobile utility app',
    description:
      'A focused scanner experience with custom filters, cropping, page numbering, rotation, flash, and zoom.',
    stack: ['Flutter', 'Provider'],
    repository: 'https://github.com/SoumyadeepOSD/docs-scanner',
  },
  {
    number: '04',
    title: 'TipTap Blog',
    label: 'Publishing platform',
    description:
      'A blogging application with authentication, CRUD workflows, and a custom rich-text editor.',
    stack: ['Next.js', 'Clerk', 'Convex'],
    repository: 'https://github.com/SoumyadeepOSD/BlogsBook',
    demo: 'https://blogs-book-liart.vercel.app',
  },
];

const experience = [
  {
    date: 'May 2025 — Present',
    company: 'Adamas University',
    role: 'Research Assistant · Part-time',
    description:
      'Researching Indian heritage with AI tools and archival sources, while helping shape an integrated Indian Knowledge System platform and its cultural education framework.',
    current: true,
  },
  {
    date: 'Nov 2024 — Mar 2025',
    company: 'CodelogicX',
    role: 'Software Developer Trainee',
    description:
      'Built token-based authentication, a job-search REST API with database models, and a Redis email queue for OTP delivery.',
  },
  {
    date: 'Jul 2023 — Sep 2023',
    company: 'TechAvtar',
    role: 'Flutter Developer · Internship',
    description:
      'Created 150+ interactive mobile screens from Adobe XD, partnered with clients, and contributed to an app with 5,000+ downloads and a 4.9 rating.',
  },
];

const skills = ['JavaScript', 'Python', 'React', 'Next.js', 'Node.js', 'Flutter', 'SQL', 'NoSQL'];

const certifications = [
  { title: 'Generative AI Fundamentals', href: links.linkedinCertifications },
  { title: 'Introduction to Generative AI', href: links.linkedinCertifications },
  { title: 'Encoder-Decoder Architecture', href: links.linkedinCertifications },
  { title: 'Attention Mechanism', href: links.linkedinCertifications },
  { title: 'Create Image Captioning Models', href: links.linkedinCertifications },
];

const awards = [
  {
    title: 'SIH Internal Hackathon Winner',
    detail: '3rd among 150 teams · 2023',
    href: 'https://github.com/SoumyadeepOSD/SIH_2023_Project',
  },
  {
    title: 'GDSC Internal Hackathon Winner',
    detail: '7th among 21 teams · 2023',
    href: 'https://github.com/SoumyadeepOSD/Hack_Hunger',
  },
  { title: '3× Hackathon Winner', detail: 'Public LinkedIn profile headline', href: links.linkedin },
];

const publications = [
  {
    title: 'LSTM & Lexicon Movie Review Analysis',
    detail: '88.3% accuracy · DoSIER 2023',
    href: links.resume,
    source: 'Résumé source',
  },
  {
    title: 'VGG-19 vs AlexNet for Leukemia Detection',
    detail: 'Accepted · ICMASTIMIA 2025',
    href: links.researchgate,
    source: 'ResearchGate record',
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  const closeMenu = (): void => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="Soumyadeep home">
          <span className="brand-mark">SD</span>
          <span>Soumyadeep Das Bhowmick</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open: boolean) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#credibility" onClick={closeMenu}>Proof</a>
          <a className="nav-contact" href={links.email} onClick={closeMenu}>
            Let&apos;s talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <div className="eyebrow"><span className="live-dot" /> Software · AI · Research</div>
            <h1>Building useful things at the edge of <em>software</em> &amp; AI.</h1>
            <p className="hero-intro">
              I&apos;m Soumyadeep — a software developer and research assistant turning complex ideas into clear, useful digital experiences.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore my work <ArrowDown size={16} /></a>
              <a className="button button-quiet" href={links.resume} download>Download résumé <Download size={16} /></a>
            </div>
            <div className="hero-meta">
              <span><MapPin size={15} /> Kolkata, India</span>
              <span className="meta-divider" />
              <span>Available for thoughtful collaborations</span>
            </div>
          </div>
          <div className="hero-side">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <div className="hero-side-content">
              <span className="side-label">Currently exploring</span>
              <strong>Indian Knowledge Systems</strong>
              <p>Research, archives, and AI tools for cultural education.</p>
              <a href="#experience">Read the story <ArrowUpRight size={15} /></a>
            </div>
            <div className="hero-index">01 <span>/</span> 04</div>
          </div>
        </section>

        <section className="stat-strip section-wrap" aria-label="Career highlights">
          <div><strong>03</strong><span>roles across product &amp; research</span></div>
          <div><strong>04</strong><span>flagship projects shipped</span></div>
          <div><strong>02</strong><span>research publications</span></div>
          <div><strong>5K+</strong><span>app users reached</span></div>
        </section>

        <section className="section-wrap content-section" id="work">
          <div className="section-heading">
            <div><span className="section-kicker">01 / Selected work</span><h2>Ideas, made tangible.</h2></div>
            <p>Projects where engineering meets curiosity — from chemical research to creative collaboration.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className={project.featured ? 'project-card featured' : 'project-card'} key={project.number}>
                <div className="project-topline"><span>{project.number}</span><ArrowUpRight size={18} /></div>
                <div className="project-icon">{project.featured ? <Search size={21} /> : <Layers3 size={21} />}</div>
                <span className="project-label">{project.label}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list">
                  {project.stack.map((item: string) => <span key={item}>{item}</span>)}
                </div>
                <div className="project-actions">
                  {project.demo && (
                    <a className="project-action" href={project.demo} target="_blank" rel="noreferrer">
                      <ExternalLink size={14} />Live demo
                    </a>
                  )}
                  <a
                    className="project-action"
                    href={project.repository}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.title} source on GitHub`}
                  >
                    <Github size={14} />Source
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap content-section experience-section" id="experience">
          <div className="section-heading compact-heading">
            <div><span className="section-kicker">02 / Experience</span><h2>Where I&apos;ve been.</h2></div>
            <Briefcase size={23} />
          </div>
          <div className="experience-list">
            {experience.map((item) => (
              <article className="experience-row" key={item.company}>
                <div className="experience-date">{item.date}</div>
                <div className="experience-marker"><span className={item.current ? 'is-current' : ''} /></div>
                <div className="experience-detail">
                  <div className="experience-title"><h3>{item.company}</h3>{item.current && <span>Current</span>}</div>
                  <strong>{item.role}</strong>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="split-section section-wrap" id="about">
          <div className="about-panel">
            <span className="section-kicker">03 / A little more</span>
            <h2>Curious by default.<br /><em>Useful by intent.</em></h2>
            <p>I like the space between disciplines: engineering that understands people, research that can be experienced, and interfaces that make difficult things feel lighter.</p>
            <div className="skill-list">
              {skills.map((skill: string) => <span key={skill}>{skill}</span>)}
            </div>
          </div>
          <div className="proof-panel">
            <div className="proof-heading"><span className="section-kicker">04 / Proof of work</span><FileText size={20} /></div>
            <p className="proof-intro">Find the longer version of the work, thinking, and things I&apos;ve shipped.</p>
            <a className="proof-link" href={links.github} target="_blank" rel="noreferrer">
              <span className="proof-icon"><Github size={19} /></span><span><strong>GitHub</strong><small>Code, experiments &amp; builds</small></span><ExternalLink size={16} />
            </a>
            <a className="proof-link" href={links.linkedin} target="_blank" rel="noreferrer">
              <span className="proof-icon"><Linkedin size={19} /></span><span><strong>LinkedIn</strong><small>Experience &amp; professional profile</small></span><ExternalLink size={16} />
            </a>
            <a className="proof-link" href={links.portfolio} target="_blank" rel="noreferrer">
              <span className="proof-icon"><Terminal size={19} /></span><span><strong>Previous portfolio</strong><small>devnotify.vercel.app</small></span><ExternalLink size={16} />
            </a>
          </div>
        </section>

        <section className="credentials section-wrap">
          <div className="credential-card"><GraduationCap size={21} /><span><small>Education</small><strong>B.Tech in AIML · GPA 8.61</strong><em>Techno International Newtown</em></span></div>
          <div className="credential-card"><BookOpen size={21} /><span><small>Publications</small><strong>2 papers in ML &amp; medical imaging</strong><em>DoSIER 2023 · ICMASTIMIA 2025</em></span></div>
          <div className="credential-card"><Trophy size={21} /><span><small>Recognition</small><strong>Hackathon winner</strong><em>SIH · GDSC internal hackathons</em></span></div>
        </section>

        <section className="credibility section-wrap" id="credibility">
          <div className="section-heading credibility-heading">
            <div><span className="section-kicker">05 / Credentials &amp; signals</span><h2>Proof, not noise.</h2></div>
            <p>Selected credentials and public signals, each connected to its source.</p>
          </div>
          <div className="badge-grid">
            <article className="badge-column">
              <div className="badge-column-heading"><BadgeCheck size={20} /><span><small>Certifications</small><strong>Google Cloud Skills Boost</strong></span></div>
              <div className="badge-list">
                {certifications.map((certification) => (
                  <a className="badge-item" href={certification.href} target="_blank" rel="noreferrer" key={certification.title}>
                    <span className="badge-seal">GC</span><span>{certification.title}</span><ExternalLink size={14} />
                  </a>
                ))}
              </div>
            </article>
            <article className="badge-column">
              <div className="badge-column-heading"><Medal size={20} /><span><small>Awards</small><strong>Competitive builds</strong></span></div>
              <div className="badge-list">
                {awards.map((award) => (
                  <a className="badge-item" href={award.href} target="_blank" rel="noreferrer" key={award.title}>
                    <span className="badge-seal badge-seal-warm">AW</span><span><strong>{award.title}</strong><small>{award.detail}</small></span><ExternalLink size={14} />
                  </a>
                ))}
              </div>
            </article>
            <article className="badge-column">
              <div className="badge-column-heading"><BookOpen size={20} /><span><small>Publications</small><strong>Research &amp; writing</strong></span></div>
              <div className="badge-list">
                {publications.map((publication) => (
                  <a className="badge-item" href={publication.href} target="_blank" rel="noreferrer" key={publication.title}>
                    <span className="badge-seal badge-seal-blue">P</span><span><strong>{publication.title}</strong><small>{publication.detail} · {publication.source}</small></span><ExternalLink size={14} />
                  </a>
                ))}
              </div>
            </article>
          </div>
          <div className="public-trail">
            <div className="public-trail-heading"><span className="section-kicker">Public trail</span><span>What is verifiable in public</span></div>
            <div className="signal-grid">
              <a className="signal-card" href={links.linkedin} target="_blank" rel="noreferrer"><span className="signal-icon"><Quote size={17} /></span><span><small>Self-described on LinkedIn</small><strong>“I love OSS and like to use, promote &amp; contribute to it.”</strong></span><Linkedin size={16} /></a>
              <a className="signal-card" href={links.hashnode} target="_blank" rel="noreferrer"><span className="signal-icon"><Hash size={17} /></span><span><small>Hashnode profile</small><strong>Full Stack Flutter &amp; React Developer · Open-Source</strong></span><ExternalLink size={16} /></a>
              <a className="signal-card" href={links.youtube} target="_blank" rel="noreferrer"><span className="signal-icon"><Youtube size={17} /></span><span><small>Open Container</small><strong>Video channel, demos, and learning in public</strong></span><ExternalLink size={16} /></a>
            </div>
          </div>
        </section>

        <section className="closing section-wrap">
          <div className="closing-mark"><Sparkles size={20} /></div>
          <p className="section-kicker">Have an interesting problem?</p>
          <h2>Let&apos;s make something<br /><em>worth remembering.</em></h2>
          <a className="button button-primary" href={links.email}>Start a conversation <Mail size={16} /></a>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <span>© 2025 Soumyadeep Das Bhowmick</span>
        <div className="footer-links"><a href={links.github} target="_blank" rel="noreferrer">GitHub</a><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={links.hashnode} target="_blank" rel="noreferrer">Hashnode</a><a href={links.email}>Email</a></div>
        <a className="back-top" href="#top">Back to top <ArrowUpRight size={14} /></a>
      </footer>
    </div>
  );
}

export default App;
