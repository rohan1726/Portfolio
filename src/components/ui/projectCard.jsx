import React from 'react';
import { ExternalLink } from 'lucide-react';
import { SiGithub } from 'react-icons/si';

const ProjectCard = ({ project }) => {
    const { title, description, image, technologies, githubLink, liveLink } = project;

    return (
        <div className="group flex flex-col h-full bg-white/[0.02] border border-white/10 rounded-2xl overflow-hidden hover:border-primary/20 hover:bg-white/[0.04] transition-all duration-500 hover:shadow-[0_10px_30px_-10px_rgba(128,255,105,0.1)]">
            
            {/* Project Image Container */}
            <div className="relative aspect-video overflow-hidden bg-white/5">
                <img 
                    src={image || "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80"} 
                    alt={title || "Project Image"} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Overlay with Quick Action Links */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    {githubLink && (
                        <a 
                            href={githubLink} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="p-3 bg-black/80 hover:bg-primary/20 text-white hover:text-primary rounded-full border border-white/10 hover:border-primary/30 transition-all duration-300"
                        >
                            <SiGithub className="w-5 h-5" />
                        </a>
                    )}
                    {liveLink && (
                        <a 
                            href={liveLink} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="p-3 bg-black/80 hover:bg-primary/20 text-white hover:text-primary rounded-full border border-white/10 hover:border-primary/30 transition-all duration-300"
                        >
                            <ExternalLink className="w-5 h-5" />
                        </a>
                    )}
                </div>
            </div>

            {/* Project Details */}
            <div className="flex flex-col flex-grow p-6 space-y-4">
                <div className="space-y-2">
                    <h3 className="text-xl font-medium text-white group-hover:text-primary transition-colors duration-300">
                        {title || "Untitled Project"}
                    </h3>
                    <p className="text-sm text-white/60 line-clamp-3 leading-relaxed font-light">
                        {description || "No description provided for this project yet."}
                    </p>
                </div>

                <div className="mt-auto pt-4">
                    {/* Technologies list */}
                    <div className="flex flex-wrap gap-2">
                        {technologies && technologies.map((tech) => (
                            <span 
                                key={tech} 
                                className="px-2.5 py-0.5 text-xs text-white/70 bg-white/5 border border-white/10 rounded-md"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    );
};

export default ProjectCard;