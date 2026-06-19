import React, { useState } from "react";
import { FolderGit2, Search, ExternalLink, X, HelpCircle, CheckCircle, Cpu } from "lucide-react";
import { projects, categories } from "../data/projects";
import FadeIn from "../components/animation/FadeIn";
import RadialGradientBackground from "../components/backgrounds/RadialGradientBackground";
import { TbBrandGithub } from "react-icons/tb";

const projectCaseStudies = {
  1: {
    challenge: "Analyzing design guidelines dynamically across arbitrary websites is complex due to nested stylesheets, canvas layouts, CORS restrictions, and shadow DOM elements.",
    solution: "Implemented a Node.js scraper using Playwright to render target sites in headless browser environments, traversing computed DOM trees to map unique HSL color bounds and font stacks.",
    features: [
      "Headless computed style parsing",
      "Figma and Tailwind token config output",
      "WCAG color contrast analyzer",
      "Responsive token preview playground"
    ]
  },
  2: {
    challenge: "Handling stateless web sessions securely while blocking Cross-Site Scripting (XSS) and Cross-Site Request Forgery (CSRF) vulnerabilities.",
    solution: "Engineered a double-token verification workflow using secure HTTP-only cookies for JWT storage, combined with short-lived memory tokens and custom Express rate-limiters.",
    features: [
      "Secure HTTP-only JWT exchange",
      "Refresh token rotation logic",
      "Robust bcrypt hashing and salt controls",
      "Context-guarded React router middleware"
    ]
  },
  3: {
    challenge: "Delivering responsive card-swapping mechanics that are smooth on mobile without adding massive drag-and-drop third-party bundle dependencies.",
    solution: "Leveraged native HTML5 drag-and-drop APIs wrapped inside responsive React state structures, optimized with debounce helpers to avoid excessive layout computations.",
    features: [
      "Native HTML5 drag handling with drop bounds",
      "localStorage state synchronization",
      "Dynamic column task sorting and counts",
      "Query-based keyword searches"
    ]
  },
  4: {
    challenge: "Preventing order-execution loop failures during rapid crypto price fluctuations and dealing with sudden Binance REST API timeouts.",
    solution: "Structured a Python command-line scheduler implementing backoff retry loops, modular trade validation modules, and thread-safe file logging outputs.",
    features: [
      "Asynchronous trade-order execution pipelines",
      "Configurable trading strategy variables (market, limit, stop-market)",
      "HMAC-SHA256 direct REST request signing without SDK dependencies",
      "Dual console and file output logging systems"
    ]
  }
};

const ProjectsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      selectedCategory === "All" || project.category.trim() === selectedCategory.trim();
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.technologies.some((tech) =>
        tech.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return matchesCategory && matchesSearch;
  });

  const openProjectDetails = (project) => {
    const details = projectCaseStudies[project.id] || {
      challenge: "Building a functional, interactive, and responsive interface designed to perform reliably under high-traffic user interactions.",
      solution: "Engineered modular React hooks, custom styling sheets, and backend optimizations mapping API requests securely and caching outputs.",
      features: ["Modular, scalable code", "Responsive UI controls", "Optimized loading states"]
    };
    setSelectedProject({ ...project, ...details });
  };

  const closeProjectDetails = () => {
    setSelectedProject(null);
  };

  return (
    <div className="relative min-h-screen pt-32 pb-24 bg-black overflow-hidden">
      <RadialGradientBackground variant="about" />

      <div className="relative z-10 max-w-[1240px] mx-auto px-6 md:px-16">
        {/* Page Header */}
        <div className="space-y-4 mb-12 text-center lg:text-left">
          <FadeIn delay={100}>
            <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-xs md:text-sm font-semibold tracking-wider uppercase">
              <FolderGit2 className="w-4 h-4" />
              <span>Project Catalog</span>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-white tracking-tight leading-tight">
              My Created <span className="text-primary font-medium">Creations</span>
            </h1>
          </FadeIn>
        </div>

        {/* Filter Controls & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 pb-6 border-b border-white/5">
          {/* Category Tabs */}
          <FadeIn delay={300}>
            <div className="flex flex-wrap gap-2.5">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-2.5 rounded-xl text-sm font-medium border capitalize transition-all duration-300 cursor-pointer ${
                    selectedCategory === category
                      ? "bg-primary/20 text-primary border-primary/40 shadow-[0_0_15px_rgba(128,255,105,0.15)]"
                      : "bg-white/5 text-white/60 border-white/10 hover:text-white hover:border-white/20"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </FadeIn>

          {/* Search Box */}
          <FadeIn delay={300} className="w-full md:w-80">
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input
                type="text"
                placeholder="Search by name or technology..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-hidden focus:border-primary/50 text-sm transition-colors"
              />
            </div>
          </FadeIn>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <FadeIn key={project.id || index} delay={100 + index * 50}>
              <div 
                onClick={() => openProjectDetails(project)}
                className="bg-white/[0.02] border border-white/10 hover:border-primary/30 hover:bg-white/[0.04] rounded-2xl overflow-hidden transition-all duration-300 group cursor-pointer h-full flex flex-col"
              >
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300" />
                  <span className="absolute top-4 right-4 text-xs font-mono font-medium text-primary bg-black/60 border border-primary/20 px-2.5 py-1 rounded-md">
                    {project.category}
                  </span>
                </div>

                {/* Project Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-xl font-medium text-white group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-white/60 line-clamp-3 leading-relaxed font-light">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech stack & Action */}
                  <div className="space-y-4 pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 3).map((tech, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-white/5 border border-white/10 text-white/55 px-2 py-0.5 rounded-sm"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="text-xs text-primary font-mono self-center">
                          +{project.technologies.length - 3} more
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-primary font-medium group-hover:translate-x-1.5 transition-transform duration-300">
                      <span>View Project Details</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}

          {filteredProjects.length === 0 && (
            <div className="col-span-full py-16 text-center">
              <p className="text-white/40 text-lg">No projects match your current keywords.</p>
            </div>
          )}
        </div>
      </div>

      {/* Case Study Detail Modal Overlay */}
      {selectedProject && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-[800px] max-h-[90vh] overflow-y-auto bg-black/90 border border-white/15 rounded-3xl p-6 md:p-8 space-y-6 shadow-[0_0_50px_rgba(128,255,105,0.1)] custom-scrollbar">
            {/* Close Button */}
            <button
              onClick={closeProjectDetails}
              className="absolute right-4 md:right-6 top-4 md:top-6 p-2 rounded-xl bg-white/5 border border-white/10 text-white/60 hover:text-white hover:border-white/20 transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Title & Category */}
            <div>
              <span className="text-xs font-mono font-semibold text-primary bg-primary/10 border border-primary/20 px-2.5 py-1 rounded-md uppercase tracking-wider">
                {selectedProject.category}
              </span>
              <h2 className="text-2xl md:text-3.5xl font-normal text-white mt-3">
                {selectedProject.title}
              </h2>
            </div>

            {/* Cover Image inside modal */}
            <div className="h-64 md:h-80 rounded-2xl overflow-hidden border border-white/10">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Project Overview */}
            <div className="space-y-2">
              <h4 className="text-white font-medium text-lg">Overview</h4>
              <p className="text-white/70 text-sm md:text-base leading-relaxed font-light">
                {selectedProject.description}
              </p>
            </div>

            {/* Challenge & Solution Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/5">
              {/* Challenge */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-[#ff6b6b]">
                  <HelpCircle className="w-5 h-5" />
                  <h4 className="font-medium">The Challenge</h4>
                </div>
                <p className="text-sm text-white/60 leading-relaxed font-light">
                  {selectedProject.challenge}
                </p>
              </div>

              {/* Solution */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-primary">
                  <CheckCircle className="w-5 h-5" />
                  <h4 className="font-medium">The Solution</h4>
                </div>
                <p className="text-sm text-white/60 leading-relaxed font-light">
                  {selectedProject.solution}
                </p>
              </div>
            </div>

            {/* Core Features */}
            <div className="space-y-3 pt-4 border-t border-white/5">
              <div className="flex items-center gap-2 text-white">
                <Cpu className="w-5 h-5 text-primary" />
                <h4 className="font-medium">Key Features & Modules</h4>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-white/70">
                {selectedProject.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 font-light">
                    <span className="text-primary mt-1">•</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Full Tech Stack */}
            <div className="space-y-3 pt-4 border-t border-white/5">
              <h4 className="text-white font-medium text-sm">Technologies Utilized</h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-white/5 border border-white/10 text-white/80 px-3 py-1.5 rounded-lg"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* External Links */}
            <div className="flex flex-wrap gap-4 pt-6 border-t border-white/5">
              {selectedProject.githubLink && (
                <a
                  href={selectedProject.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-white/5 border border-white/10 text-white font-medium text-sm rounded-xl hover:bg-white/10 hover:border-white/20 transition-all"
                >
                  <TbBrandGithub className="w-5 h-5" />
                  Source Code
                </a>
              )}
              {selectedProject.liveLink && (
                <a
                  href={selectedProject.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-primary text-black font-semibold text-sm rounded-xl hover:bg-primary/95 hover:shadow-[0_0_15px_rgba(128,255,105,0.3)] transition-all"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Deployment
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectsPage;
