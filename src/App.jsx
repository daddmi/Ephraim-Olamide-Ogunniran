import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  FileText,
  Github,
  GraduationCap,
  Home,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Printer,
  Sparkles,
  Sun,
  UserRound,
  X,
} from "lucide-react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";

const profile = {
  name: "Olamide Ogunniran",
  email: "ogunniranolamide419@gmail.com",
  phone: "+234 902 323 4526",
  location: "Nigeria",
  linkedin: "https://www.linkedin.com/in/olamide-ogunniran-999a632b4",
  github: "https://github.com/daddmi/",
};

const navigation = [
  { to: "/", label: "Home", icon: Home, end: true },
  { to: "/about", label: "About", icon: UserRound },
  { to: "/projects", label: "Projects", icon: Code2 },
  { to: "/experience", label: "Experience", icon: BriefcaseBusiness },
  { to: "/contact", label: "Contact", icon: Mail },
];

const pageTitles = {
  "/": "Olamide Ogunniran | Frontend Developer",
  "/about": "About | Olamide Ogunniran",
  "/projects": "Projects | Olamide Ogunniran",
  "/experience": "Experience | Olamide Ogunniran",
  "/cv": "CV | Olamide Ogunniran",
  "/contact": "Contact | Olamide Ogunniran",
};

const skills = [
  {
    title: "Frontend",
    items: ["HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript", "React", "Next.js", "Vite"],
  },
  {
    title: "Mobile",
    items: ["React Native", "Ionic", "Capacitor", "Flutter", "Responsive design"],
  },
  {
    title: "Data & state",
    items: ["Supabase", "REST APIs", "Context API"],
  },
  {
    title: "Tools & deployment",
    items: ["Git", "GitHub", "VS Code", "Vercel", "Netlify"],
  },
];

const projects = [
  {
    number: "01",
    name: "De-Geniuz Network",
    category: "Student platform · Web & Android",
    description:
      "A student platform for academic activities, schedules, and progress tracking. Built with React and Vite, connected to Supabase, and packaged for Android with Capacitor.",
    note: "The alarm feature currently works in the Android APK, not in the PWA.",
    live: "https://de-geniuz-network.vercel.app/",
    source: "https://github.com/daddmi/De-Geniuz-Network",
  },
  {
    number: "02",
    name: "MANAGER NA",
    category: "Personal project · In development",
    description:
      "An AI-assisted social media management concept for planning content and managing social media activities.",
    note: "In development; not yet published.",
  },
  {
    number: "03",
    name: "Student Success Habit",
    category: "Student resource · Blog",
    description:
      "A blog-style resource with practical ideas on study habits, time management, healthy routines, and motivation.",
    source: "https://github.com/daddmi/student-success-habit",
  },
  {
    number: "04",
    name: "Used Car Price Model",
    category: "Machine learning · Python",
    description:
      "A linear regression project exploring used-car price prediction, with a notebook and cleaned dataset.",
    source: "https://github.com/daddmi/used-car-price-model",
  },
];

const experience = [
  {
    role: "SIWES Trainee",
    company: "360° MAAAS HUB",
    date: "May – November 2026",
    details: [
      "Worked in the coding and design track during a six-month placement.",
      "Assisted instructors, supported students during activities, and helped coordinate the final student presentation.",
    ],
  },
  {
    role: "Instructor Assistant",
    company: "Teens and Kids Innovative Feast",
    date: "August 2026",
    details: [
      "Supported learners during coding and design sessions and practical activities.",
      "Helped coordinate students during the programme.",
    ],
  },
  {
    role: "Web Development Intern",
    company: "Colab Innovation Hub",
    date: "3 months · 2024",
    details: [
      "Participated in web development training and practical learning activities.",
      "Built experience with frontend workflows and collaborative learning.",
    ],
  },
  {
    role: "Independent Developer",
    company: "Personal and organisation projects",
    date: "2022 – Present",
    details: [
      "Learned frontend development independently, starting with a smartphone and continuing through hands-on project work.",
      "Built and deployed web and mobile features while developing skills in responsive interfaces, APIs, and version control.",
    ],
  },
];

function PageIntro({ eyebrow, title, description, children }) {
  return (
    <div className="page-intro page-width">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {description && <p className="page-intro-copy">{description}</p>}
      {children}
    </div>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading reveal">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function SkillGroups({ compact = false }) {
  return (
    <div className={`skills-grid${compact ? " skills-grid-compact" : ""}`}>
      {skills.map((group, index) => (
        <article className="skill-card reveal" key={group.title}>
          <span className="card-index">0{index + 1}</span>
          <h3>{group.title}</h3>
          <div className="tag-list">
            {group.items.map((item) => <span className="tag" key={item}>{item}</span>)}
          </div>
        </article>
      ))}
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card reveal">
      <div className="project-topline">
        <span>{project.number}</span>
        <span className="project-category">{project.category}</span>
      </div>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      {project.note && <p className="project-note">{project.note}</p>}
      <div className="project-links">
        {project.live && (
          <a href={project.live} target="_blank" rel="noreferrer">
            Live project <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        )}
        {project.source && (
          <a href={project.source} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}

function ProjectGrid({ items = projects }) {
  return (
    <div className="projects-grid">
      {items.map((project) => <ProjectCard key={project.name} project={project} />)}
    </div>
  );
}

function Timeline() {
  return (
    <div className="timeline">
      {experience.map((item) => (
        <article className="timeline-item reveal" key={`${item.company}-${item.date}`}>
          <div className="timeline-date">{item.date}</div>
          <div className="timeline-content">
            <h3>{item.role}</h3>
            <p className="timeline-company">{item.company}</p>
            <ul>{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
          </div>
        </article>
      ))}
    </div>
  );
}

function EducationCard() {
  return (
    <article className="education-card reveal">
      <div className="education-icon" aria-hidden="true"><GraduationCap size={22} /></div>
      <div>
        <p className="eyebrow">2023 – PRESENT · 400 LEVEL</p>
        <h3>B.Sc. Computer Science</h3>
        <p>Federal University of Gashua</p>
      </div>
      <span className="expected-date">Expected graduation<br /><strong>October 2027</strong></span>
    </article>
  );
}

function ContactForm() {
  const [formStatus, setFormStatus] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = formData.get("name").trim();
    const email = formData.get("email").trim();
    const message = formData.get("message").trim();
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
    setFormStatus("Your email app is opening with your message ready to send.");
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    form.reset();
  }

  return (
    <form className="contact-form reveal" onSubmit={handleSubmit}>
      <label htmlFor="contact-name">Your name</label>
      <input id="contact-name" name="name" type="text" placeholder="How should I address you?" autoComplete="name" required />
      <label htmlFor="contact-email">Email address</label>
      <input id="contact-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
      <label htmlFor="contact-message">A little about your message</label>
      <textarea id="contact-message" name="message" rows="4" placeholder="What would you like to talk about?" required />
      <button className="button" type="submit">Prepare email <ArrowUpRight size={16} aria-hidden="true" /></button>
      <p className="form-status" role="status">{formStatus}</p>
    </form>
  );
}

function HomePage() {
  return (
    <main id="main">
      <section className="hero page-width">
        <div className="hero-content reveal">
          <p className="eyebrow"><span className="status-dot" /> FRONTEND DEVELOPER · NIGERIA</p>
          <h1>Building thoughtful<br /><span>digital experiences.</span></h1>
          <p className="hero-copy">
            I’m Olamide a frontend developer creating web and mobile
            applications with JavaScript, React, and a focus on making
            technology useful and easy to use.
          </p>
          <div className="hero-actions">
            <Link className="button" to="/projects">Explore my work <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link className="text-link" to="/contact">Let’s connect <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
          <div className="hero-meta">
            <span><Sparkles className="meta-icon" size={15} aria-hidden="true" /> Open to learning & collaboration</span>
            <a href={profile.github} target="_blank" rel="noreferrer">github.com/daddmi <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="hero-visual reveal">
          <div className="portrait-frame">
            <img
              src="/images/olamide-portrait.webp"
              alt="Portrait of Olamide Ogunniran"
              decoding="async"
              fetchPriority="high"
            />
            <div className="portrait-caption">
              <span className="caption-mark">O.</span>
              <span><strong>Curious by nature.</strong><small>Developer in progress.</small></span>
            </div>
          </div>
          <div className="floating-note"><Sparkles size={14} aria-hidden="true" /> Learning by building</div>
          <div className="hero-orbit" aria-hidden="true" />
        </div>
        <Link className="scroll-cue" to="/about"><span /> Discover my story</Link>
      </section>

      <section className="intro-band" aria-label="Introduction">
        <div className="page-width intro-inner">
          <p>Curiosity into code.</p><Sparkles size={14} aria-hidden="true" />
          <p>Ideas into interfaces.</p><Sparkles size={14} aria-hidden="true" />
          <p>Learning through doing.</p>
        </div>
      </section>

      <section className="section page-width home-about">
        <SectionHeading eyebrow="A LITTLE ABOUT ME" title="The person behind the pixels." />
        <div className="about-grid">
          <p className="about-lead reveal">
            I’m a Computer Science student and frontend developer who enjoys
            turning practical needs into clear, usable digital products.
          </p>
          <div className="about-copy reveal">
            <p>
              I’ve been learning and building since 2022 through independent
              practice, training, and project work. I enjoy working with modern
              frontend tools and connecting interfaces to backend services.
            </p>
            <Link className="text-link" to="/about">More about me <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="section home-projects">
        <div className="page-width">
          <SectionHeading
            eyebrow="SELECTED WORK"
            title="A few things I’ve built."
            description="A selection of live work, personal experiments, and projects taking shape."
          />
          <ProjectGrid items={projects.slice(0, 2)} />
          <Link className="button button-outline projects-more" to="/projects">
            All projects <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}

function AboutPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="ABOUT ME"
        title="Curious about how things work."
        description="I’m a Computer Science student and frontend developer learning by building useful web and mobile experiences."
      />
      <section className="section page-width about-page-content">
        <div className="about-grid">
          <div className="about-lead reveal">
            <img
              className="about-portrait"
              src="/images/olamide-about.webp"
              alt="Olamide Ogunniran"
              loading="lazy"
              decoding="async"
            />
            <p>Thoughtful software starts with understanding the people who use it.</p>
          </div>
          <div className="about-copy reveal">
            <h2>My story</h2>
            <p>
              I started learning frontend development in 2022, first with a
              smartphone and then through independent practice, training, and
              hands-on project work. I enjoy taking an idea and shaping it into
              a digital product that is clear and useful.
            </p>
            <p>
              I have worked with web and mobile technologies, APIs, and backend
              services. I’m continuing to grow my technical skills while also
              building communication, creativity, and collaboration through
              study and team experiences.
            </p>
            <p>
              I’m currently studying for a B.Sc. in Computer Science at the
              Federal University of Gashua and expect to graduate in October 2027.
            </p>
            <Link className="text-link" to="/cv">See my CV <FileText size={15} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
      <section className="section skills-section">
        <div className="page-width">
          <SectionHeading
            eyebrow="MY TOOLKIT"
            title="Skills I’m growing."
            description="Technologies and tools I’ve used through independent learning, training, and hands-on projects."
          />
          <SkillGroups />
        </div>
      </section>
      <section className="section page-width">
        <SectionHeading eyebrow="CURRENTLY STUDYING" title="Education." />
        <EducationCard />
      </section>
    </main>
  );
}

function ProjectsPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="PROJECTS"
        title="Work, practice, and ideas."
        description="A collection of projects that reflect what I’m learning and the kinds of problems I enjoy exploring."
      />
      <section className="section page-width projects-page-content">
        <ProjectGrid />
      </section>
      <section className="project-cta">
        <div className="page-width project-cta-inner">
          <div>
            <p className="eyebrow">HAVE AN IDEA?</p>
            <h2>Let’s build something useful.</h2>
          </div>
          <Link className="button" to="/contact">Get in touch <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  );
}

function ExperiencePage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="EXPERIENCE & EDUCATION"
        title="Learning by doing."
        description="My development journey has been shaped by independent practice, practical training, and helping others learn."
      />
      <section className="section experience-section">
        <div className="page-width">
          <SectionHeading eyebrow="MY JOURNEY" title="Experience & training." />
          <Timeline />
        </div>
      </section>
      <section className="section page-width">
        <SectionHeading eyebrow="CURRENTLY STUDYING" title="Education." />
        <EducationCard />
      </section>
      <section className="cv-callout">
        <div className="page-width cv-callout-inner">
          <div><p className="eyebrow">WANT THE FULL OVERVIEW?</p><h2>View my CV.</h2></div>
          <Link className="button" to="/cv">Open CV <FileText size={16} aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  );
}

function CvPage() {
  return (
    <main id="main" className="cv-page page-width">
      <div className="cv-page-actions">
        <Link className="text-link" to="/experience"><ArrowRight className="back-arrow" size={15} aria-hidden="true" /> Back to experience</Link>
        <button className="button" type="button" onClick={() => window.print()}>
          <Printer size={16} aria-hidden="true" /> Print or save as PDF
        </button>
      </div>
      <header className="cv-header">
        <p className="eyebrow">CURRICULUM VITAE</p>
        <h1>{profile.name}</h1>
        <p className="cv-role">Frontend Developer · Web & Mobile</p>
        <div className="cv-contact">
          <span><MapPin size={14} aria-hidden="true" /> {profile.location}</span>
          <a href={`tel:${profile.phone.replace(/\s/g, "")}`}><Phone size={14} aria-hidden="true" /> {profile.phone}</a>
          <a href={`mailto:${profile.email}`}><Mail size={14} aria-hidden="true" /> {profile.email}</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={14} aria-hidden="true" /> LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noreferrer"><Github size={14} aria-hidden="true" /> GitHub</a>
        </div>
      </header>
      <section className="cv-section">
        <h2>Profile</h2>
        <p>
          Frontend developer building web and mobile applications through
          independent practice, training, and project work since 2022. I work
          with JavaScript, TypeScript, React, and modern frontend tools, and
          have experience connecting interfaces to backend services. I enjoy
          turning practical needs into clear, usable digital products.
        </p>
      </section>
      <section className="cv-section">
        <h2>Technical skills</h2>
        <div className="cv-skill-list">
          {skills.map((group) => (
            <p key={group.title}><strong>{group.title}:</strong> {group.items.join(", ")}</p>
          ))}
        </div>
      </section>
      <section className="cv-section">
        <h2>Project experience</h2>
        <div className="cv-project-list">
          {projects.map((project) => (
            <article key={project.name}>
              <h3>{project.name} <span>{project.category}</span></h3>
              <p>{project.description}</p>
              {project.note && <p>{project.note}</p>}
              <div className="cv-project-links">
                {project.live && <a href={project.live}>{project.live}</a>}
                {project.source && <a href={project.source}>{project.source}</a>}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="cv-section">
        <h2>Experience & training</h2>
        <div className="cv-experience-list">
          {experience.map((item) => (
            <article key={`${item.company}-${item.date}`}>
              <div className="cv-experience-heading">
                <h3>{item.role} <span>· {item.company}</span></h3>
                <time>{item.date}</time>
              </div>
              <ul>{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>
      <section className="cv-section">
        <h2>Education</h2>
        <article className="cv-education">
          <h3>B.Sc. Computer Science <span>· Federal University of Gashua</span></h3>
          <p>2023 – Present · 400 Level · Expected graduation: October 2027</p>
        </article>
      </section>
    </main>
  );
}

function ContactPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="CONTACT"
        title="Let’s start a conversation."
        description="Have a project, opportunity, or an idea you’d like to discuss? I’d be glad to hear from you."
      />
      <section className="section contact-page-section">
        <div className="page-width contact-grid">
          <div className="contact-copy reveal">
            <p className="eyebrow">GET IN TOUCH</p>
            <h2>Make something<br /><span>useful together.</span></h2>
            <p>I’m always glad to connect, learn about a new idea, or explore a chance to work together.</p>
            <a className="contact-detail" href={`mailto:${profile.email}`}><Mail size={17} aria-hidden="true" /> {profile.email}</a>
            <a className="contact-detail" href={`tel:${profile.phone.replace(/\s/g, "")}`}><Phone size={17} aria-hidden="true" /> {profile.phone}</a>
            <span className="contact-detail"><MapPin size={17} aria-hidden="true" /> {profile.location}</span>
            <div className="social-links">
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={15} aria-hidden="true" /> LinkedIn <ArrowUpRight size={13} aria-hidden="true" /></a>
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={15} aria-hidden="true" /> GitHub <ArrowUpRight size={13} aria-hidden="true" /></a>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}

function NotFoundPage() {
  return (
    <main id="main" className="not-found page-width">
      <p className="eyebrow">PAGE NOT FOUND</p>
      <h1>That page isn’t here.</h1>
      <Link className="button" to="/">Return home <ArrowRight size={16} aria-hidden="true" /></Link>
    </main>
  );
}

function SiteHeader({ menuOpen, setMenuOpen, theme, setTheme }) {
  return (
    <header className="site-header">
      <nav className="navbar page-width" aria-label="Main navigation">
        <Link className="brand" to="/" aria-label="Olamide Ogunniran home" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">O.</span>
          <span>Olamide Ogunniran</span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>
        <div className={`nav-panel${menuOpen ? " is-open" : ""}`} id="primary-navigation">
          <ul className="nav-links">
            {navigation.map(({ to, label, icon: Icon, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) => isActive ? "is-active" : undefined}
                >
                  <Icon size={15} aria-hidden="true" />
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="nav-actions">
            <button
              type="button"
              className="theme-toggle"
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
              onClick={() => setTheme((current) => current === "light" ? "dark" : "light")}
            >
              {theme === "light" ? <Moon size={18} aria-hidden="true" /> : <Sun size={18} aria-hidden="true" />}
            </button>
            <NavLink className="button button-small button-outline cv-nav-link" to="/cv" onClick={() => setMenuOpen(false)}>
              <FileText size={14} aria-hidden="true" /> View CV
            </NavLink>
          </div>
        </div>
      </nav>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-inner">
        <Link className="brand footer-brand" to="/">
          <span className="brand-mark">O</span><span>Olamide Ogunniran</span>
        </Link>
        <div className="footer-socials">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin size={17} />
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={17} />
          </a>
        </div>
        <small>© {new Date().getFullYear()} Olamide Ogunniran</small>
      </div>
    </footer>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState("light");
  const location = useLocation();

  useEffect(() => {
    document.title = pageTitles[location.pathname] ?? "Page not found | Olamide Ogunniran";
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
    const revealElements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      revealElements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    revealElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [location.pathname]);

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <div className="site-shell" data-theme={theme}>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        theme={theme}
        setTheme={setTheme}
      />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/experience" element={<ExperiencePage />} />
        <Route path="/cv" element={<CvPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <SiteFooter />
    </div>
  );
}

export default App;
