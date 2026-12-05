"use client";
import { Localized } from "@/components/interactive/language";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { filterProjects } from "@/lib/filter-projects";
import type { Project, ProjectFilters } from "@/lib/content";
import { ProjectCard } from "@/components/projects/project-card";
import { EmptyState } from "@/components/ui";
const initialFilters: ProjectFilters = {
  category: "All",
  technology: "All",
  status: "All",
};
export function ProjectExplorer({ projects }: { projects: Project[] }) {
  const [filters, setFilters] = useState(initialFilters);
  const visible = filterProjects(projects, filters);
  const options = {
    category: [...new Set(projects.map((project) => project.category))],
    technology: [
      ...new Set(projects.flatMap((project) => project.technologies)),
    ].sort(),
    status: [...new Set(projects.map((project) => project.status))],
  };
  return (
    <Localized>
      <>
        <div className="filters">
          <span className="filter-heading">
            <SlidersHorizontal size={16} aria-hidden="true" />
            Filter work
          </span>
          {(["category", "technology", "status"] as const).map((key) => (
            <label key={key} htmlFor={`filter-${key}`}>
              <span id={`filter-${key}-label`}>
                {`${key[0].toUpperCase()}${key.slice(1)}`}
              </span>
              <select
                id={`filter-${key}`}
                aria-labelledby={`filter-${key}-label`}
                value={filters[key]}
                onChange={(event) =>
                  setFilters({ ...filters, [key]: event.target.value })
                }
              >
                <option value="All">
                  {`All ${
                    key === "category"
                      ? "categories"
                      : key === "technology"
                        ? "technologies"
                        : "statuses"
                  }`}
                </option>
                {options[key].map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
          ))}
          <button
            className="reset-button"
            onClick={() => setFilters(initialFilters)}
          >
            Reset
          </button>
        </div>
        <p className="result-count mono" role="status">
          {visible.length} {visible.length === 1 ? "project" : "projects"}
        </p>
        {visible.length ? (
          <div className="project-grid">
            {visible.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <EmptyState title="No projects match these filters.">
            Try a different combination or reset the filters.
          </EmptyState>
        )}
      </>
    </Localized>
  );
}
