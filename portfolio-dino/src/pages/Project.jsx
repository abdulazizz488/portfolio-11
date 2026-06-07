import { useState } from "react";
import projects from "../data/projects";
import ProjectCard from "../components/ProjectCard";
import Reveal from "../components/Reveal";
import "../styles/Project.css";

function Project() {
  const [filter, setFilter] = useState("Semua");

  const categories = ["Semua", ...new Set(projects.map((p) => p.category))];

  const filteredProjects =
    filter === "Semua"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <main className="project-page">
      <h1>Project Saya</h1>

      <div className="filter-buttons">
        {categories.map((c) => (
          <button
            key={c}
            className={`btn filter-btn ${filter === c ? "active" : ""}`}
            onClick={() => setFilter(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <Reveal>
        <div className={`projects-grid${filter === "Inggris" ? " projects-grid--inggris" : ""}${filter === "IT" ? " projects-grid--it" : ""}${filter === "Semua" ? " projects-grid--semua" : ""}`}>
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Reveal>
    </main>
  );
}

export default Project;
