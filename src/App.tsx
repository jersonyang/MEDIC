import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ExternalLink, Logo } from "./components/ui/Primitives";
import { project } from "./data/project";
import { publicDestination, type PublicPage } from "./lib/publicRoutes";
import Home, { Team } from "./pages/Home";
import { ProjectPage, DemoPage, SponsorsPage } from "./pages/ProjectPages";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const titles: Record<PublicPage, string> = {
  home: "MEDIC — Aerial roadway inspection",
  team: "Team — MEDIC",
  project: "The project — MEDIC",
  demo: "Inspection demo — MEDIC",
  sponsors: "Sponsors — MEDIC",
};
const navigation = [
  { label: "Team", href: "#/team", active: "team" },
  { label: "Project", href: "#/project", active: "project" },
  { label: "Demo", href: "#/demo", active: "demo" },
  { label: "Sponsors", href: "#/sponsors", active: "sponsors" },
];

export default function App() {
  const [hash, setHash] = useState(window.location.hash);
  const previousHash = useRef(hash);
  const dashboard = /^#\/dashboard(?:\/|$)/.test(hash);
  const { page, section } = publicDestination(hash);

  useEffect(() => {
    const update = () => setHash(window.location.hash);
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);

  useLayoutEffect(() => {
    document.title = dashboard ? "Inspection dashboard — MEDIC" : titles[page];
    const target = section ? document.getElementById(section) : null;
    const moved = previousHash.current !== hash;
    previousHash.current = hash;
    if (target instanceof HTMLElement) {
      if (target.tagName === "DETAILS") target.setAttribute("open", "");
      target.scrollIntoView({ block: "start", behavior: "instant" });
      target.focus({ preventScroll: true });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
      if (moved && !dashboard) document.getElementById("main-content")?.focus({ preventScroll: true });
    }
  }, [hash, page, section, dashboard]);

  if (dashboard) {
    return (
      <Suspense fallback={<div className="app-loading" role="status">Loading the inspection dashboard…</div>}>
        <Dashboard view={hash.split("/")[2] || "overview"} />
      </Suspense>
    );
  }

  return (
    <div className="medic-site">
      <a className="skip-link" href="#main-content" onClick={event => {
        event.preventDefault();
        const main = document.getElementById("main-content");
        main?.focus({ preventScroll: true });
        main?.scrollIntoView({ block: "start" });
      }}>Skip to content</a>
      <header className="public-header">
        <div className="public-wrap public-header-inner">
          <Logo compact />
          <nav aria-label="Main navigation">
            {navigation.map(link => (
              <a key={link.href} href={link.href}
                aria-current={page === link.active ? "page" : undefined}
              >{link.label}</a>
            ))}
          </nav>
        </div>
      </header>
      <main id="main-content" className="public-main" tabIndex={-1}>
        {page === "home" && <Home />}
        {page === "team" && <Team standalone />}
        {page === "project" && <ProjectPage />}
        {page === "demo" && <DemoPage />}
        {page === "sponsors" && <SponsorsPage />}
      </main>
      <footer className="public-footer">
        <div className="public-wrap public-footer-inner">
          <span><strong>© 2027 MEDIC</strong><span className="footer-dot" aria-hidden="true">·</span>Senior design {project.academicYear}</span>
          <ExternalLink href={project.repositoryUrl}>Website source <ArrowUpRight size={15} aria-hidden="true" /></ExternalLink>
        </div>
      </footer>
    </div>
  );
}
