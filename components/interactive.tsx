"use client";

import { useState, type ReactNode } from "react";
import { ArrowRight, Database, GitFork, Globe2, Menu, Moon, Server, Sun, X } from "lucide-react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "motion/react";
import { labels, text, type Locale } from "@/data/profile";

export function ThemeButton({ locale }: { locale: Locale }) {
  function toggleTheme() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = theme;
    try { localStorage.setItem("portfolio-theme", theme); } catch {}
  }

  return (
    <button className="icon-button theme-button" type="button" onClick={toggleTheme} aria-label={labels.theme[locale]} title={labels.theme[locale]}>
      <Sun className="sun-icon" size={17} aria-hidden="true" />
      <Moon className="moon-icon" size={17} aria-hidden="true" />
    </button>
  );
}

export function MobileNav({ children, locale }: { children: ReactNode; locale: Locale }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mobile-nav" onKeyDown={event => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        event.currentTarget.querySelector("button")?.focus();
      }
    }}>
      <button type="button" className="icon-button" aria-label={labels.menu[locale]} aria-expanded={open} aria-controls="mobile-links" onClick={() => setOpen(!open)}>
        {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
      </button>
      <nav id="mobile-links" className="mobile-links" hidden={!open} aria-label={labels.nav[locale]} onClick={event => {
        if ((event.target as HTMLElement).closest("a")) setOpen(false);
      }}>{children}</nav>
    </div>
  );
}

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={false}
      whileInView="visible"
      viewport={{ once: true, amount: 0.16 }}
      variants={{
        visible: {
          opacity: [0.82, 1],
          y: [10, 0],
          transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
        },
      }}
    >{children}</motion.div>
  );
}

export function PortfolioMotion({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

const nodes = [
  { label: text("Client", "Client"), icon: Globe2, name: "React", info: text("Sends a request through a single entry point.", "Envoie une requête via un point d’entrée unique.") },
  { label: text("Gateway", "Passerelle"), icon: GitFork, name: "Spring Cloud", info: text("Routes the request to the right service.", "Oriente la requête vers le service adapté.") },
  { label: text("Service", "Service"), icon: Server, name: "Spring Boot", info: text("Applies business rules and coordinates data access.", "Applique les règles métier et coordonne l’accès aux données.") },
  { label: text("Database", "Base de données"), icon: Database, name: "PostgreSQL", info: text("Stores application state and enforces data integrity.", "Stocke les données et garantit leur intégrité.") },
];

export function RequestFlow({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const current = nodes[active];
  return (
    <div className="flow" aria-labelledby="flow-title">
      <div className="flow-header">
        <div className="flow-led"><i></i><i></i><i></i></div>
        <h2 id="flow-title">{locale === "en" ? "Anatomy of a request" : "Anatomie d’une requête"}</h2>
      </div>
      <div className="flow-canvas">
        <div className="flow-track" role="group" aria-label={locale === "en" ? "Request stages" : "Étapes de la requête"}>
          {nodes.map(({ label, icon: Icon }, index) => (
            <button type="button" key={label.en} aria-pressed={active === index} onClick={() => setActive(index)} className="flow-step">
              <span className="flow-icon"><Icon size={25} strokeWidth={1.65} aria-hidden="true" /></span>
              <span>{label[locale]}</span>
            </button>
          ))}
        </div>
        <div className="flow-detail" aria-live="polite" aria-atomic="true">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={current.name} initial={{ opacity: 0, y: reduce ? 0 : 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduce ? 0 : -4 }} transition={{ duration: reduce ? 0 : 0.15 }}>
              <span className="flow-tech"><ArrowRight size={15} aria-hidden="true" />{current.name}</span>
              <p>{current.info[locale]}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
