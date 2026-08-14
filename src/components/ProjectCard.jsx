import { ExternalLink, Eye } from "lucide-react";
import { GitHubIcon } from "./icons/SocialIcons";

export default function ProjectCard({ project, onClick }) {
  return (
    <div
      className="glass rounded-2xl overflow-hidden glass-hover transition-all duration-300 group cursor-pointer fade-in"
      onClick={() => onClick(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick(project);
        }
      }}
      aria-label={`View details for ${project.title}`}
    >
      {/* Image */}
      {project.image ? (
        <div className="aspect-video relative overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      ) : (
        <div className="aspect-video bg-dark-surface-2 relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <Eye
                size={32}
                className="text-text-muted mx-auto mb-2 group-hover:text-accent transition-colors duration-300"
              />
              <p className="text-xs text-text-muted">Project Preview</p>
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      )}

      <div className="p-6">
        <div className="flex flex-wrap gap-2 mb-3">
          {project.technologies.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-xs font-medium text-accent bg-accent/10 rounded-md"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="px-2.5 py-1 text-xs font-medium text-text-muted bg-dark-surface-2 rounded-md">
              +{project.technologies.length - 3}
            </span>
          )}
        </div>

        <h3 className="text-lg font-semibold mb-2 group-hover:text-accent transition-colors duration-300">
          {project.title}
        </h3>

        <p className="text-sm text-text-secondary leading-relaxed mb-4 line-clamp-2">
          {project.description}
        </p>

        <div className="flex items-center gap-3">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="p-2 rounded-lg text-text-muted hover:text-accent hover:bg-accent/10 transition-all duration-200"
              aria-label={`View ${project.title} on GitHub`}
            >
              <GitHubIcon size={18} />
            </a>
          )}
          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="p-2 rounded-lg text-text-muted hover:text-accent hover:bg-accent/10 transition-all duration-200"
              aria-label={`View live demo of ${project.title}`}
            >
              <ExternalLink size={18} />
            </a>
          )}
          <span className="text-xs text-accent font-medium ml-auto group-hover:translate-x-1 transition-transform duration-300">
            View Details →
          </span>
        </div>
      </div>
    </div>
  );
}
