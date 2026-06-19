import React, { useState, useEffect } from "react";
import { Search, Sparkles, Cpu } from "lucide-react";
import { skills } from "../data/skills";
import FadeIn from "../components/animation/FadeIn";
import RadialGradientBackground from "../components/backgrounds/RadialGradientBackground";

// Import Lucide or brand icons
import {
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiJavascript,
  SiFigma,
  SiRedux,
  SiGit,
  SiVite,
  SiTypescript
} from "react-icons/si";
import { Globe, Smartphone, Server, FileText, Zap } from "lucide-react";

const getIcon = (iconName) => {
  const name = iconName.toLowerCase();
  switch (name) {
    case "code2":
    case "react.js":
      return <SiReact className="w-6 h-6 text-primary" />;
    case "javascript":
    case "filecode":
      return <SiJavascript className="w-6 h-6 text-[#f7df1e]" />;
    case "typescript":
    case "filetype":
      return <SiTypescript className="w-6 h-6 text-[#3178c6]" />;
    case "next.js":
    case "zap":
      return <SiNextdotjs className="w-6 h-6 text-white" />;
    case "tailwind css":
    case "palette":
      return <SiTailwindcss className="w-6 h-6 text-[#38bdf8]" />;
    case "node.js":
    case "server":
      return <SiNodedotjs className="w-6 h-6 text-[#339933]" />;
    case "git & github":
    case "gitbranch":
      return <SiGit className="w-6 h-6 text-[#f05032]" />;
    case "redux":
    case "database":
      return <SiRedux className="w-6 h-6 text-[#764abc]" />;
    case "rest api":
    case "globe":
      return <Globe className="w-6 h-6 text-primary" />;
    case "responsive design":
    case "smartphone":
      return <Smartphone className="w-6 h-6 text-primary" />;
    case "figma":
      return <SiFigma className="w-6 h-6 text-[#f24e1e]" />;
    case "vite":
    case "rocket":
      return <SiVite className="w-6 h-6 text-[#646cff]" />;
    default:
      return <Cpu className="w-6 h-6 text-primary" />;
  }
};

const SkillsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    // Trigger progress bar load animation
    const timer = setTimeout(() => setAnimated(true), 200);
    return () => clearTimeout(timer);
  }, [activeTab]);

  // Map levels to numerical percentages for visual bar displays
  const getLevelPercentage = (level) => {
    const lvl = level.toLowerCase();
    if (lvl === "expert") return 95;
    if (lvl === "intermediate") return 75;
    if (lvl === "beginner") return 50;
    return 85;
  };

  // Group skills by rough domains
  const getCategory = (skillName) => {
    const name = skillName.toLowerCase();
    if (["react.js", "next.js", "javascript", "typescript", "tailwind css", "redux", "responsive design"].includes(name)) {
      return "frontend";
    }
    if (["node.js", "rest api", "vite"].includes(name)) {
      return "backend";
    }
    if (["git & github", "figma"].includes(name)) {
      return "tools";
    }
    return "frontend";
  };

  const filteredSkills = skills.filter((skill) => {
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase());
    const skillCategory = getCategory(skill.name);
    const matchesTab = activeTab === "all" || skillCategory === activeTab;
    return matchesSearch && matchesTab;
  });

  return (
    <div className="relative min-h-screen pt-32 pb-24 bg-black overflow-hidden">
      <RadialGradientBackground variant="skills" />

      <div className="relative z-10 max-w-[1240px] mx-auto px-6 md:px-16">
        {/* Page Header */}
        <div className="space-y-4 mb-12 text-center lg:text-left">
          <FadeIn delay={100}>
            <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-xs md:text-sm font-semibold tracking-wider uppercase">
              <Cpu className="w-4 h-4" />
              <span>Skills Dashboard</span>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-white tracking-tight leading-tight">
              My Technical <span className="text-primary font-medium">Core</span>
            </h1>
          </FadeIn>
        </div>

        {/* Filter Controls & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 pb-6 border-b border-white/5">
          {/* Category Tabs */}
          <FadeIn delay={300}>
            <div className="flex flex-wrap gap-2.5">
              {["all", "frontend", "backend", "tools"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveTab(tab);
                    setAnimated(false);
                  }}
                  className={`px-5 py-2.5 rounded-xl text-sm font-medium border capitalize transition-all duration-300 cursor-pointer ${
                    activeTab === tab
                      ? "bg-primary/20 text-primary border-primary/40 shadow-[0_0_15px_rgba(128,255,105,0.15)]"
                      : "bg-white/5 text-white/60 border-white/10 hover:text-white hover:border-white/20"
                  }`}
                >
                  {tab}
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
                placeholder="Search tools & tech..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-hidden focus:border-primary/50 text-sm transition-colors"
              />
            </div>
          </FadeIn>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, index) => {
            const percentage = getLevelPercentage(skill.level);
            return (
              <FadeIn key={skill.id || index} delay={100 + index * 30}>
                <div className="bg-white/[0.02] border border-white/10 hover:border-primary/30 hover:bg-white/[0.04] rounded-2xl p-6 transition-all duration-300 group">
                  {/* Skill Card Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-white/[0.02] border border-white/10 group-hover:border-primary/20 group-hover:bg-primary/5 transition-all duration-300">
                        {getIcon(skill.name)}
                      </div>
                      <div>
                        <h3 className="text-lg font-medium text-white group-hover:text-primary transition-colors capitalize">
                          {skill.name}
                        </h3>
                        <span className="text-xs text-white/40 capitalize font-light">
                          {getCategory(skill.name)}
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-semibold text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-md">
                      {skill.level}
                    </span>
                  </div>

                  {/* Skill Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-white/50">
                      <span>Proficiency</span>
                      <span>{percentage}%</span>
                    </div>
                    <div className="w-full h-2 bg-white/5 border border-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-linear-to-r from-primary to-primary/60 rounded-full transition-all duration-1000 ease-out shadow-[0_0_8px_rgba(128,255,105,0.5)]"
                        style={{
                          width: animated ? `${percentage}%` : "0%",
                        }}
                      />
                    </div>
                  </div>
                </div>
              </FadeIn>
            );
          })}

          {filteredSkills.length === 0 && (
            <div className="col-span-full py-12 text-center">
              <p className="text-white/40 text-lg">No technologies found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SkillsPage;
