import type { ReactNode } from "react";
import Image from "next/image";
import {
  ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, Blocks, BrainCircuit, Braces, ChevronDown,
  Code2, Database, Download, GitBranch, Languages, Layers3, LayoutTemplate,
  LockKeyhole, Mail, MapPin, Network, Server, Smartphone, Terminal, Workflow, Wrench,
} from "lucide-react";
import { labels, profile, skills, type Locale, type Localized } from "@/data/profile";
import { experience, projects, type Project } from "@/data/projects";
import { ProjectIndex } from "./project-index";
import { MobileNav, PortfolioMotion, RequestFlow, Reveal, ThemeButton } from "./interactive";

const sections = ["home", "about", "experience", "projects", "skills", "contact"] as const;
const skillIcons = {
  code: Braces, server: Server, layout: LayoutTemplate, phone: Smartphone, database: Database, network: Network,
  layers: Layers3, lock: LockKeyhole, boxes: Blocks, brain: BrainCircuit, workflow: Workflow, wrench: Wrench,
};

function Tags({ values }: { values: string[] }) {
  return <ul className="tags" role="list">{values.map(value => <li key={value}>{value}</li>)}</ul>;
}

function ExternalLink({ href, children, className }: { href?: string; children: ReactNode; className?: string }) {
  return href ? <a href={href} className={className}>{children}<ArrowUpRight size={14} aria-hidden="true" /></a> : null;
}

function CVLink({ locale, className }: { locale: Locale; className?: string }) {
  const href = profile.contact.resume[locale];
  if (!href) return null;

  return (
    <a className={className} href={href} download>
      <Download size={15} aria-hidden="true" />{labels.cv[locale]}
    </a>
  );
}

function Header({ locale }: { locale: Locale }) {
  const other = locale === "en" ? "fr" : "en";
  const links = sections.slice(0, -1).map(section => <a key={section} href={"#" + section}>{labels[section][locale]}</a>);
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a className="brand" href="#home"><span className="brand-mark" aria-hidden="true"><Terminal size={19} /></span><span>{profile.name}</span></a>
        <nav className="desktop-nav" aria-label={labels.nav[locale]}>{links}<a href="#contact">{labels.contact[locale]}</a></nav>
        <div className="header-actions">
          <a className="locale-link" href={"/" + other} hrefLang={other} lang={other} aria-label={other === "fr" ? "Voir le site en français" : "View the site in English"}>{other.toUpperCase()}</a>
          <ThemeButton locale={locale} />
          <CVLink locale={locale} className="button secondary header-cv" />
          <MobileNav locale={locale}>{links}<a href="#contact">{labels.contact[locale]}</a><CVLink locale={locale} /></MobileNav>
        </div>
      </div>
    </header>
  );
}

function SectionHeading({ id, label }: { id: string; label: string }) {
  return <h2 className="section-title" id={id}>{label}<span aria-hidden="true">.</span></h2>;
}

function ProjectDetail({ label, children }: { label: string; children: ReactNode }) {
  return <div className="detail-block"><h4>{label}</h4>{children}</div>;
}

const diagramIcons = {
  client: LayoutTemplate, gateway: Network, server: Server, data: Database, worker: Workflow, mobile: Smartphone,
};

function ProjectDiagram({ project, locale }: { project: Project; locale: Locale }) {
  const captionId = "diagram-" + project.id;
  const showConnections = project.diagram.layout !== "examples";
  return (
    <figure className="project-art" aria-labelledby={captionId}>
      <figcaption className="diagram-caption" id={captionId}>
        <Workflow size={15} aria-hidden="true" />{(project.diagram.title ?? labels.architecture)[locale]}
        {project.diagram.caption && <span className="diagram-status">{project.diagram.caption[locale]}</span>}
      </figcaption>
      <ol className={showConnections ? "diagram-flow" : "diagram-flow grid gap-2"} role="list">
        {project.diagram.stages.map((stage, index) => (
          <li key={index}>
            {showConnections && index > 0 && <div className="diagram-connector" aria-hidden="true"><ArrowDown size={14} /></div>}
            <ul className="diagram-stage" role="list">
              {stage.map(node => {
                const Icon = diagramIcons[node.kind];
                const name = typeof node.name === "string" ? node.name : node.name[locale];
                return (
                  <li className="diagram-node" key={name}>
                    <span className="diagram-icon"><Icon size={16} aria-hidden="true" /></span>
                    <span><strong>{name}</strong><small>{node.detail[locale]}</small></span>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>
    </figure>
  );
}

function ProjectCard({ project, locale }: { project: Project; locale: Locale }) {
  const t = (value: Localized) => value[locale];
  const title = "title-" + project.id;
  return (
    <article id={"project-" + project.id} aria-labelledby={title} className={"project-card project-" + project.theme}>
      <div className="project-lead">
        <div className="project-intro">
          <div className="project-meta"><span>{t(project.kind)}</span><span>{t(project.status)}{project.period ? " · " + project.period : ""}</span></div>
          <h3 id={title}>{project.name}</h3>
          <p>{t(project.summary)}</p>
          <Tags values={project.stack.slice(0, 6)} />
        </div>
        <ProjectDiagram project={project} locale={locale} />
      </div>
      <details className="case-study">
        <summary><span className="read-case">{t(labels.details)}</span><span className="hide-case">{t(labels.closeDetails)}</span> <ChevronDown size={15} aria-hidden="true" /></summary>
        <div className="case-content">
          <div className="detail-grid">
            <ProjectDetail label={t(labels.problem)}><p>{t(project.problem)}</p></ProjectDetail>
            <ProjectDetail label={t(labels.solution)}><p>{t(project.solution)}</p></ProjectDetail>
            <ProjectDetail label={t(project.diagram.layout === "examples" ? labels.repositoryStructure : labels.architecture)}><p>{t(project.architecture)}</p></ProjectDetail>
            <ProjectDetail label={t(labels.challenge)}><p>{t(project.challenge)}</p></ProjectDetail>
            <ProjectDetail label={t(labels.contributions)}><ul>{project.contributions.map(item => <li key={item.en}>{t(item)}</li>)}</ul></ProjectDetail>
            <ProjectDetail label={t(labels.stack)}><Tags values={project.stack} /></ProjectDetail>
            {project.implemented && <ProjectDetail label={t(labels.implemented)}><ul>{project.implemented.map(item => <li key={item.en}>{t(item)}</li>)}</ul></ProjectDetail>}
            {project.planned && <ProjectDetail label={t(labels.planned)}><ul>{project.planned.map(item => <li key={item.en}>{t(item)}</li>)}</ul>{project.plannedStack && <Tags values={project.plannedStack} />}</ProjectDetail>}
          </div>
          {project.screenshot && (
            <Image className="project-screenshot" {...project.screenshot} alt={t(project.screenshot.alt)} sizes="(max-width: 768px) 95vw, 60vw" />
          )}
        </div>
      </details>
      {(project.repo || project.demo) && (
        <div className="project-links">
          <ExternalLink href={project.repo} className="text-link"><GitBranch size={15} aria-hidden="true" />{t(labels.source)}</ExternalLink>
          <ExternalLink href={project.demo} className="text-link">{t(labels.demo)}</ExternalLink>
        </div>
      )}
    </article>
  );
}

export function Portfolio({ locale }: { locale: Locale }) {
  const t = (value: Localized) => value[locale];
  return (
    <PortfolioMotion>
      <a className="skip" href="#main">{t(labels.skip)}</a>
      <Header locale={locale} />
      <main id="main" className="shell">
        <section id="home" className="hero" aria-labelledby="intro-title">
          <div className="hero-copy">
            <p className="availability"><span className="availability-dot" aria-hidden="true"></span><span>{t(profile.availability)}</span><span className="availability-duration">{t(profile.duration)}</span></p>
            <p className="hello">{locale === "en" ? "Hi, I’m" : "Bonjour, je suis"} <strong>{profile.name}</strong><span>.</span></p>
            <h1 id="intro-title">{t(profile.headline)} <em>{t(profile.headlineAccent)}</em></h1>
            <p className="hero-intro">{t(profile.intro)}</p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">{t(labels.work)}<ArrowDown size={16} aria-hidden="true" /></a>
              <CVLink locale={locale} className="button secondary" />
            </div>
            <div className="hero-links">
              <ExternalLink href={profile.contact.github} className="text-link">GitHub</ExternalLink>
              <ExternalLink href={profile.contact.linkedin} className="text-link">LinkedIn</ExternalLink>
              <span className="location"><MapPin size={14} aria-hidden="true" />{t(profile.location)}</span>
            </div>
          </div>
          <div className="hero-visual"><RequestFlow locale={locale} /></div>
        </section>

        <div className="core-strip"><Code2 size={17} aria-hidden="true" /><span>{locale === "en" ? "Core stack" : "Technologies clés"}</span><Tags values={profile.core} /></div>

        <section id="about" className="section" aria-labelledby="about-title">
          <Reveal className="about-layout">
            <SectionHeading id="about-title" label={t(labels.about)} />
            <div className="about-main">{profile.about.map(paragraph => <p key={paragraph.en}>{t(paragraph)}</p>)}</div>
            <dl className="about-aside">
              <div><dt><Network size={16} aria-hidden="true" />{t(labels.interests)}</dt><dd>{t(profile.interests)}</dd></div>
              <div><dt><Languages size={16} aria-hidden="true" />{t(labels.language)}</dt><dd>{t(profile.languages)}</dd></div>
            </dl>
          </Reveal>
        </section>

        <section id="experience" className="section" aria-labelledby="experience-title">
          <SectionHeading id="experience-title" label={t(labels.experienceTitle)} />
          <ol className="timeline" role="list">
            {experience.map(item => (
              <li key={item.company}>
                <Reveal className="timeline-row">
                  <div className="timeline-date"><span>{t(item.dates)}</span><small>{t(item.location)}</small></div>
                  <div className="timeline-content">
                    <h3>{item.company}</h3><p className="role">{t(item.role)}</p>
                    <p className="timeline-project">{item.projectId
                      ? <a className="text-link" href={"#project-" + item.projectId}>{item.project}<ArrowRight size={14} aria-hidden="true" /></a>
                      : item.project}</p>
                    <ul className="contribution-list">{item.contributions.map(bullet => <li key={bullet.en}>{t(bullet)}</li>)}</ul>
                    <Tags values={item.stack} />
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </section>

        <section id="projects" className="section" aria-labelledby="projects-title">
          <SectionHeading id="projects-title" label={t(labels.selectedWork)} />
          <ProjectIndex
            locale={locale}
            projects={projects.map(project => ({
              id: project.id,
              category: project.category,
              searchText: [project.name, t(project.kind), t(project.summary), ...project.stack, ...(project.plannedStack ?? [])].join(" "),
            }))}
          >
            {projects.map(project => <Reveal key={project.id}><ProjectCard project={project} locale={locale} /></Reveal>)}
          </ProjectIndex>
        </section>

        <section id="skills" className="section" aria-labelledby="skills-title">
          <SectionHeading id="skills-title" label={t(labels.skills)} />
          <div className="skills-grid">
            {skills.map(skill => {
              const Icon = skillIcons[skill.icon];
              return <div className="skill-card" key={skill.icon}>
                <h3><Icon size={19} aria-hidden="true" />{t(skill.category)}</h3>
                <p>{t(labels.inPractice)}</p><Tags values={skill.used} />
                {skill.learning && <><p className="learning">{t(labels.learning)}</p><Tags values={skill.learning} /></>}
              </div>;
            })}
          </div>
        </section>

        <section id="contact" className="section contact-section" aria-labelledby="contact-title">
          <Reveal className="contact-panel">
            <div>
              <h2 className="section-title" id="contact-title">{t(labels.contactTitle)}</h2>
              <p>{t(labels.contactCopy)}</p>
              {profile.contact.email && <a className="button primary" href={"mailto:" + profile.contact.email}><Mail size={16} aria-hidden="true" />{t(labels.email)}</a>}
            </div>
            <div className="contact-links">
              {profile.contact.email && <a className="text-link contact-email" href={"mailto:" + profile.contact.email}>{profile.contact.email}<ArrowUpRight size={15} aria-hidden="true" /></a>}
              <ExternalLink href={profile.contact.github} className="text-link">GitHub</ExternalLink>
              <ExternalLink href={profile.contact.linkedin} className="text-link">LinkedIn</ExternalLink>
              <CVLink locale={locale} className="text-link" />
            </div>
          </Reveal>
        </section>
      </main>
      <footer className="shell footer"><span>{profile.name} · {t(profile.location)}</span><a className="text-link" href="#home"><ArrowUp size={15} aria-hidden="true" />{t(labels.back)}</a></footer>
    </PortfolioMotion>
  );
}
