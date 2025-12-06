"use client";

import { PROJECTS } from "@/data/projects";
import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaExternalLinkAlt, 
  FaGithub, 
  FaCode, 
  FaRocket
} from "react-icons/fa";

export default function Projects() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("all");

  // Function to auto-detect category
  const getProjectCategory = (project) => {
    const stack = project.stack.map(tech => tech.toLowerCase());
    
    if (stack.includes("next.js") && (stack.includes("express") || stack.includes("mongodb"))) {
      return "fullstack";
    } else if (stack.includes("react") && stack.includes("firebase")) {
      return "webapp";
    } else if (stack.includes("next.js") || stack.includes("react")) {
      return "frontend";
    }
    return "webapp";
  };

  // Add category to each project
  const projectsWithCategory = PROJECTS.map(project => ({
    ...project,
    category: getProjectCategory(project),
    duration: "4-6 weeks", // Add default values
    complexity: "7/10",
    team: "Solo",
    status: "Live",
    features: project.stack.slice(0, 4) // Use stack items as features
  }));

  // Get unique categories
  const categories = ["all", ...new Set(projectsWithCategory.map(p => p.category))];
  
  const filteredProjects = filter === "all" 
    ? projectsWithCategory 
    : projectsWithCategory.filter(project => project.category === filter);

  return (
    <section id="projects" className="py-24 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-primary/10 to-transparent" />
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

      <div className="relative w-11/12 mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-1 bg-gradient-to-r from-primary to-secondary rounded-full" />
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              Portfolio
            </span>
            <span className="w-8 h-1 bg-gradient-to-r from-secondary to-primary rounded-full" />
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Featured <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-10">
            Innovative solutions combining cutting-edge technology with elegant design
          </p>

          {/* Filter buttons - NOW WORKING */}
          <motion.div 
            className="flex flex-wrap justify-center gap-3 mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  filter === category
                    ? "bg-gradient-to-r from-primary to-secondary text-white shadow-lg"
                    : "bg-white text-gray-600 hover:text-primary border border-gray-200 hover:border-primary/30"
                }`}
              >
                {category === "all" ? "All Projects" : category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </motion.div>
        </motion.div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              {/* Glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 rounded-3xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Project Card */}
              <div className="relative bg-white rounded-2xl shadow-xl border border-gray-200/50 hover:shadow-2xl transition-all duration-300 overflow-hidden h-full flex flex-col">
                {/* Image */}
                <div className="relative overflow-hidden h-56">
                  <Image
                    src={project.image}
                    width={500}
                    height={280}
                    alt={project.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  
                  {/* Live demo badge */}
                  <div className="absolute top-4 right-4">
                    <a
                      href={project.live}
                      target="_blank"
                      className="flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium text-gray-900 hover:text-primary transition-colors"
                    >
                      <FaExternalLinkAlt />
                      Live Demo
                    </a>
                  </div>

                  {/* Tech badges */}
                  <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                    {project.stack.slice(0, 3).map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full shadow"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  {/* Category */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      project.category === 'frontend' ? 'bg-blue-100 text-blue-700' :
                      project.category === 'fullstack' ? 'bg-green-100 text-green-700' :
                      'bg-purple-100 text-purple-700'
                    }`}>
                      {project.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-secondary group-hover:bg-clip-text transition-all duration-300">
                    {project.name}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 flex-1 mb-6">
                    {project.description}
                  </p>

                  {/* Action buttons */}
                  <div className="flex gap-3 mt-auto">
                    <button
                      onClick={() => setSelected(project)}
                      className="flex-1 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-semibold hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                    >
                      <FaCode />
                      View Details
                    </button>
                    <a
                      href={project.client}
                      target="_blank"
                      className="flex items-center justify-center w-12 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 hover:text-primary transition-all"
                      title="View Code"
                    >
                      <FaGithub className="text-lg" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View all projects CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-20 text-center"
        >
          <div className="inline-flex items-center gap-4 p-6 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-2xl border border-gray-200/50">
            <FaRocket className="text-2xl text-primary" />
            <p className="text-gray-700 font-medium">
              Have a project in mind? Let&apos;s build something amazing together!
            </p>
            <a
              href="#contact"
              className="px-6 py-2.5 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-semibold hover:shadow-lg transition-shadow"
            >
              Start a Project
            </a>
          </div>
        </motion.div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 bg-black/70 backdrop-blur-md z-50"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 50 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
            >
              <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto pointer-events-auto rounded-3xl">
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                  {/* Modal header */}
                  <div className="relative p-8 bg-gradient-to-r from-primary to-secondary">
                    <button
                      onClick={() => setSelected(null)}
                      className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                    >
                      ✕
                    </button>
                    
                    <h3 className="text-3xl font-bold text-white mb-2">
                      {selected.name}
                    </h3>
                    <p className="text-white/90">{selected.description}</p>
                  </div>

                  {/* Modal content */}
                  <div className="p-8">
                    <div className="space-y-6">
                      {/* Tech Stack */}
                      <div>
                        <h4 className="text-xl font-bold text-gray-900 mb-4">
                          Technology Stack
                        </h4>
                        <div className="flex flex-wrap gap-3">
                          {selected.stack.map((tech, idx) => (
                            <span
                              key={idx}
                              className="px-4 py-2 bg-gradient-to-r from-gray-50 to-white text-gray-800 font-medium rounded-xl border border-gray-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Challenges & Improvements */}
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-blue-50 rounded-xl p-6">
                          <h4 className="font-bold text-blue-900 mb-3">Challenges</h4>
                          <p className="text-blue-800">{selected.challenges}</p>
                        </div>
                        <div className="bg-green-50 rounded-xl p-6">
                          <h4 className="font-bold text-green-900 mb-3">Future Improvements</h4>
                          <p className="text-green-800">{selected.improvements}</p>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-col sm:flex-row gap-4 pt-6">
                        <a
                          href={selected.live}
                          target="_blank"
                          className="flex-1 py-3.5 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-semibold hover:shadow-lg transition-shadow flex items-center justify-center gap-3"
                        >
                          <FaExternalLinkAlt />
                          Visit Live Site
                        </a>
                        <a
                          href={selected.client}
                          target="_blank"
                          className="flex-1 py-3.5 bg-white text-gray-800 rounded-xl font-semibold hover:bg-gray-50 transition-colors border border-gray-300 flex items-center justify-center gap-3"
                        >
                          <FaGithub />
                          View Source Code
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}