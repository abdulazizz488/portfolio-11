import { useMemo } from "react";
import "../styles/ProjectCard.css";

function ProjectImage({ title }) {
  const lines = useMemo(() => {
    const words = title.split(" ");
    if (words.length <= 2) return [title];
    const mid = Math.ceil(words.length / 2);
    return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
  }, [title]);

  return (
    <svg viewBox="0 0 600 400" className="project-card-svg">
      <defs>
        <pattern id="scanline" width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="4" fill="rgba(0,0,0,0.12)" />
          <rect width="4" height="2" fill="rgba(255,255,255,0.03)" />
        </pattern>
      </defs>
      <rect width="600" height="400" fill="#1a1a2e" />
      <rect x="30" y="40" width="4" height="4" fill="#fff" opacity="0.5" />
      <rect x="120" y="70" width="3" height="3" fill="#fff" opacity="0.4" />
      <rect x="250" y="30" width="4" height="4" fill="#fff" opacity="0.6" />
      <rect x="400" y="55" width="3" height="3" fill="#fff" opacity="0.3" />
      <rect x="520" y="25" width="4" height="4" fill="#fff" opacity="0.5" />
      <rect x="550" y="80" width="3" height="3" fill="#fff" opacity="0.4" />
      <rect x="80" y="100" width="3" height="3" fill="#fff" opacity="0.3" />
      <rect x="480" y="110" width="4" height="4" fill="#fff" opacity="0.5" />
      <polygon points="0,400 80,200 160,400" fill="#16213e" />
      <polygon points="100,400 240,150 380,400" fill="#0f3460" />
      <polygon points="280,400 420,220 560,400" fill="#16213e" />
      <polygon points="400,400 540,170 600,400" fill="#0f3460" />
      <polygon points="0,400 60,260 120,400" fill="#1a1a3e" />
      <rect x="0" y="340" width="600" height="60" fill="#0d0d1a" />
      {lines.length === 1 ? (
        <text
          x="300" y="200"
          textAnchor="middle" dominantBaseline="central"
          className="project-svg-text"
        >
          {lines[0]}
        </text>
      ) : (
        <>
          <text
            x="300" y="175"
            textAnchor="middle" dominantBaseline="central"
            className="project-svg-text"
          >
            {lines[0]}
          </text>
          <text
            x="300" y="225"
            textAnchor="middle" dominantBaseline="central"
            className="project-svg-text"
          >
            {lines[1]}
          </text>
        </>
      )}
      <rect width="600" height="400" fill="url(#scanline)" className="project-scanline" />
    </svg>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card-image">
        <ProjectImage title={project.title} />
      </div>
      <div className="project-card-body">
        <span className="project-semester">{project.semester}</span>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <div className="project-technologies">
          {project.technologies.map((tech) => (
            <span key={tech} className="tech-badge">
              {tech}
            </span>
          ))}
        </div>
        <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link-btn btn">Lihat Project</a>
      </div>
    </article>
  );
}

export default ProjectCard;
