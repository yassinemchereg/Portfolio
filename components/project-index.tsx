"use client";

import { Children, useEffect, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { Search } from "lucide-react";
import { text, type Locale } from "@/data/profile";
import type { ProjectCategory } from "@/data/projects";

const categories = {
  all: text("All", "Tous"),
  engineering: text("Backend & systems", "Backend et systèmes"),
  mobile: text("Mobile", "Mobile"),
  internship: text("Internships", "Stages"),
  algorithms: text("Algorithms", "Algorithmique"),
};

type IndexEntry = { id: string; category: ProjectCategory; searchText: string };
type Filter = keyof typeof categories;

function normalize(value: string) {
  return value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

export function ProjectIndex({ locale, projects, children }: { locale: Locale; projects: IndexEntry[]; children: ReactNode }) {
  const [category, setCategory] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [mounted, setMounted] = useState(false);
  const cards = Children.toArray(children);
  const isFrench = locale === "fr";
  const searchLabel = isFrench ? "Rechercher un projet ou une technologie" : "Search projects or technologies";
  const terms = normalize(query).trim().split(/\s+/);
  const visible = projects.map(project => (category === "all" || project.category === category) &&
    terms.every(term => normalize(project.searchText).includes(term)));
  const count = visible.filter(Boolean).length;

  useEffect(() => {
    setMounted(true);
    function revealLinkedProject() {
      const id = window.location.hash.slice(1);
      if (!projects.some(project => "project-" + project.id === id)) return;
      const project = document.getElementById(id);
      if (!project?.closest("[hidden]")) return;
      flushSync(() => {
        setCategory("all");
        setQuery("");
      });
      project.scrollIntoView();
    }
    window.addEventListener("hashchange", revealLinkedProject);
    return () => window.removeEventListener("hashchange", revealLinkedProject);
  }, [projects]);

  return (
    <>
      <div className="project-controls" hidden={!mounted}>
        <div className="project-filters" role="group" aria-label={isFrench ? "Catégories de projets" : "Project categories"}>
          {(Object.keys(categories) as Filter[]).map(filter => (
            <button key={filter} type="button" aria-pressed={category === filter} onClick={() => setCategory(filter)}>{categories[filter][locale]}</button>
          ))}
        </div>
        <label className="project-search">
          <Search size={16} aria-hidden="true" />
          <input type="search" placeholder={searchLabel} aria-label={searchLabel} value={query} onChange={event => setQuery(event.target.value)} />
        </label>
        <span className="sr-only" role="status">
          {isFrench ? count + (count === 1 ? " projet" : " projets") : count + (count === 1 ? " project" : " projects")}
        </span>
      </div>
      <div className="project-grid">
        {projects.map((project, index) => <div key={project.id} hidden={!visible[index]}>{cards[index]}</div>)}
      </div>
      {count === 0 && <p className="project-empty">{isFrench ? "Aucun projet ne correspond à votre recherche." : "No projects match your search."}</p>}
    </>
  );
}
