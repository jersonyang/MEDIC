export type PublicPage = "home" | "project" | "demo" | "sponsors";

type Destination = { page: PublicPage; section?: string };

// Keep links that were shared before the single-page site was reorganized.
const destinations: Record<string, Destination> = {
  home: { page: "home" },
  team: { page: "home", section: "team" },
  about: { page: "project" },
  project: { page: "project" },
  workflow: { page: "project", section: "workflow" },
  technology: { page: "project", section: "architecture" },
  architecture: { page: "project", section: "architecture" },
  progress: { page: "project", section: "progress" },
  detection: { page: "demo" },
  "dashboard-demo": { page: "demo" },
  demo: { page: "demo" },
  sponsors: { page: "sponsors" },
};

export function publicDestination(hash: string): Destination {
  const path = hash.replace(/^#\/?/, "");
  return Object.hasOwn(destinations, path) ? destinations[path] : destinations.home;
}
