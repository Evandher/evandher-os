import type { Project, ProjectFilters } from "./content";
export function filterProjects(projects: Project[], filters: ProjectFilters) {
  return projects.filter(
    (project) =>
      (filters.category === "All" || project.category === filters.category) &&
      (filters.technology === "All" ||
        project.technologies.includes(filters.technology)) &&
      (filters.status === "All" || project.status === filters.status),
  );
}
