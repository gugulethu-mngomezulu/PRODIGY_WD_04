import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { projects } from '../data/projects-data';
export function Projects() {
  return <section id="projects" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            My <span className="text-amber-400">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-amber-400 mx-auto mb-4"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Here are some of my recent projects showcasing my skills across
            different technologies and domains.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(project => <div key={project.id} className="bg-slate-800 rounded-lg overflow-hidden border border-slate-700 hover:border-amber-400 transition-all duration-300 hover:transform hover:scale-105 group">
              {/* Project Image Placeholder */}
              <div className="h-48 bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center">
                <div className="text-6xl font-bold text-slate-600 group-hover:text-amber-400 transition-colors">
                  {project.id}
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-amber-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.techStack.map(tech => <span key={tech} className="px-2 py-1 bg-slate-900 text-amber-400 rounded text-xs font-medium">
                      {tech}
                    </span>)}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-slate-900 text-gray-300 rounded hover:bg-slate-700 hover:text-amber-400 transition-colors duration-200 text-sm font-medium">
                    <Github size={16} />
                    Code
                  </a>
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-amber-400 text-slate-900 rounded hover:bg-amber-500 transition-colors duration-200 text-sm font-medium">
                    <ExternalLink size={16} />
                    Demo
                  </a>
                </div>
              </div>
            </div>)}
        </div>
      </div>
    </section>;
}