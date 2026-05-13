import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export type Project = {
  title: string;
  desc: string;
  image: string;
  url?: string;
  types: string[];
  tech: string[];
  details?: string;
};

type ProjectItemProps = {
  project: Project;
  index: number;
};

function ProjectItem({ project, index }: ProjectItemProps) {
  const [expanded, setExpanded] = useState(false);

  const CardContent = (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.9,
        delay: index * 0.1,
        ease: [0.76, 0, 0.24, 1],
      }}
      whileHover={{ y: -6, scale: 1.01 }}
      whileTap={{ scale: 0.985 }}
      className="relative"
    >
      <div className="absolute inset-0 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/10 transition-all duration-500 group-hover:bg-white/[0.05] group-hover:border-white/20" />

      <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-700 bg-[radial-gradient(circle_at_20%_50%,rgba(255,255,255,0.12),transparent_70%)]" />

      <div className="relative p-6 md:p-8 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center gap-6">
          {/* <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div> */}
          <div className="w-30 h-30 rounded-2xl overflow-hidden flex-shrink-0">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex-1">
            <h3 className="text-[clamp(1.8rem,3vw,2.5rem)] font-medium tracking-tight mb-2">
              {project.title}
            </h3>

            <p className="text-base opacity-50 leading-relaxed mb-4">
              {project.desc}
            </p>

            {/* TECH TAGS */}
            <div className="flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="text-xs px-3 py-1 rounded-lg border border-white/10 bg-white/[0.03] opacity-70"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* EXPANDABLE DETAILS */}
        <AnimatePresence>
          {!project.url && expanded && project.details && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-white/10 pt-4 text-sm opacity-60"
            >
              {project.details}
            </motion.div>
          )}
        </AnimatePresence>

        {/* <div className="flex justify-between items-center">
          <span className="text-xs opacity-30">
            {project.url ? "View Project" : "View Details"}
          </span>
          <span className="text-sm opacity-20">
            {project.url ? "→" : expanded ? "−" : "+"}
          </span>
        </div> */}
      </div>
    </motion.div>
  );

  if (project.url) {
    return (
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="block group cursor-pointer"
      >
        {CardContent}
      </a>
    );
  }

  return (
    <button
      onClick={() => setExpanded(!expanded)}
      className="block w-full text-left group cursor-pointer"
    >
      {CardContent}
    </button>
  );
}

export default ProjectItem;
