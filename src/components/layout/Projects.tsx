import { useState } from "react";
import ProjectItem from "./ProjectItem";
import { projects } from "./ProjectList";

function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filters = ["all", "app", "web", "ar/vr", "games", "other"];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.types.includes(activeFilter));

  return (
    <section id="projects" className="relative py-24 md:py-32 overflow-hidden">
      <h2 className="sr-only">Projects and Work</h2>

      <div className="max-w-[800px] mx-auto px-6 md:px-8">
        <div className="text-xs tracking-[0.2em] uppercase opacity-40 mb-8">
          Projects
        </div>

        {/* FILTER BUTTONS */}
        <div className="flex gap-3 mb-12 flex-wrap">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 text-sm rounded-lg border transition cursor-pointer ${
                activeFilter === filter
                  ? "bg-white text-black border-white"
                  : "border-white/20 text-white/60 hover:text-white"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* PROJECTS */}
        <div className="space-y-6">
          {filteredProjects.map((project, i) => (
            <ProjectItem key={i} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
