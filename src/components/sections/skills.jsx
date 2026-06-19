import React, { useState, useEffect } from 'react';
import {
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiMongodb,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiC,
  SiPython,
} from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";
import { Cpu } from 'lucide-react';
import FadeIn from "../animation/FadeIn";
import RadialGradientBackground from "../backgrounds/RadialGradientBackground";

const Skills = () => {
    const [activeTab, setActiveTab] = useState('All');
    const [hoveredSkill, setHoveredSkill] = useState(null);
    const [isAnimated, setIsAnimated] = useState(false);

    const skillsData = [
        { name: 'React.js', icon: SiReact, color: '#61DAFB', category: 'Frontend', experience: '3+ years', level: 'Expert', percentage: 90 },
        { name: 'Next.js', icon: SiNextdotjs, color: '#ffffff', category: 'Frontend', experience: '2+ years', level: 'Advanced', percentage: 80 },
        { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38BDF8', category: 'Frontend', experience: '3+ years', level: 'Expert', percentage: 95 },
        { name: 'HTML5', icon: SiHtml5, color: '#E34F26', category: 'Frontend', experience: '4+ years', level: 'Expert', percentage: 95 },
        { name: 'CSS3', icon: SiCss, color: '#1572B6', category: 'Frontend', experience: '4+ years', level: 'Expert', percentage: 90 },
        { name: 'Node.js', icon: SiNodedotjs, color: '#68A063', category: 'Backend', experience: '2+ years', level: 'Intermediate', percentage: 70 },
        { name: 'MongoDB', icon: SiMongodb, color: '#4DB33D', category: 'Backend', experience: '3+ years', level: 'Advanced', percentage: 75 },
        { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E', category: 'Languages', experience: '4+ years', level: 'Expert', percentage: 90 },
        { name: 'Python', icon: SiPython, color: '#3776AB', category: 'Languages', experience: '2+ years', level: 'Advanced', percentage: 80 },
        { name: 'C', icon: SiC, color: '#A8B9CC', category: 'Languages', experience: '1+ years', level: 'Intermediate', percentage: 65 },
        { name: 'C#', icon: TbBrandCSharp, color: '#239120', category: 'Languages', experience: '2+ years', level: 'Intermediate', percentage: 70 }
    ];

    const tabs = ['All', 'Frontend', 'Backend', 'Languages'];

    const filteredSkills = activeTab === 'All' 
        ? skillsData 
        : skillsData.filter(skill => skill.category === activeTab);

    // Trigger loading animation on tab switch
    useEffect(() => {
        setIsAnimated(false);
        const timer = setTimeout(() => {
            setIsAnimated(true);
        }, 50);
        return () => clearTimeout(timer);
    }, [activeTab]);

    return (
        <section id="skills" className="relative py-24 bg-black overflow-hidden border-t border-white/5">
            <RadialGradientBackground variant="about" />

            <div className="relative z-10 w-full px-6 md:px-16">
                <div className="max-w-[1200px] mx-auto space-y-12">
                    
                    {/* Header */}
                    <div className="text-center space-y-4">
                        <FadeIn delay={100}>
                            <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-xs md:text-sm font-semibold tracking-wider uppercase">
                                <Cpu className="w-4 h-4" />
                                <span>My Skillset</span>
                            </div>
                        </FadeIn>
                        
                        <FadeIn delay={200}>
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight leading-tight">
                                Technologies I Work With
                            </h2>
                        </FadeIn>
                    </div>

                    {/* Filter Tabs */}
                    <FadeIn delay={300}>
                        <div className="flex flex-wrap justify-center gap-3 md:gap-4 pb-4">
                            {tabs.map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`px-5 py-2 rounded-xl text-sm font-medium border transition-all duration-300 cursor-pointer ${
                                        activeTab === tab 
                                            ? 'bg-primary/20 text-primary border-primary/40 shadow-[0_0_15px_rgba(128,255,105,0.15)]' 
                                            : 'bg-white/5 text-white/60 border-white/10 hover:text-white hover:border-white/20'
                                    }`}
                                >
                                    {tab === 'Backend' ? 'Backend & DB' : tab}
                                </button>
                            ))}
                        </div>
                    </FadeIn>

                    {/* Skills Content Display */}
                    {activeTab === 'All' ? (
                        /* Grid Layout for "All" tab */
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 justify-center">
                            {filteredSkills.map(({ name, icon: Icon, color }, index) => (
                                <FadeIn key={name} delay={100 + index * 40}>
                                    <div
                                        className="relative flex flex-col items-center justify-center p-6 rounded-2xl bg-white/5 border border-white/10 cursor-pointer transition-all duration-300 group"
                                        style={{
                                            transform: hoveredSkill === name ? 'translateY(-6px)' : 'none',
                                            borderColor: hoveredSkill === name ? color + '50' : '',
                                            boxShadow: hoveredSkill === name ? `0 12px 25px -4px ${color}20` : '',
                                        }}
                                        onMouseEnter={() => setHoveredSkill(name)}
                                        onMouseLeave={() => setHoveredSkill(null)}
                                    >
                                        <div 
                                            className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-[0.03] transition-opacity duration-300 pointer-events-none"
                                            style={{ backgroundColor: color }}
                                        />
                                        <Icon 
                                            className="w-12 h-12 mb-3.5 transition-all duration-300 group-hover:scale-110"
                                            style={{ 
                                                color: color,
                                                filter: hoveredSkill === name ? `drop-shadow(0 0 10px ${color}80)` : 'none'
                                            }}
                                        />
                                        <span className="text-sm font-medium text-white/80 group-hover:text-white text-center transition-colors">
                                            {name}
                                        </span>
                                    </div>
                                </FadeIn>
                            ))}
                        </div>
                    ) : (
                        /* Progress Bars List Layout for specific categories */
                        <FadeIn delay={100}>
                            <div className="max-w-2xl mx-auto bg-white/[0.03] border border-white/10 rounded-3xl p-6 md:p-8 space-y-6 hover:border-primary/20 hover:bg-white/[0.05] transition-all duration-300">
                                <div className="border-l-[3px] border-primary pl-4">
                                    <h3 className="text-xl font-medium text-white">
                                        {activeTab === 'Frontend' ? 'Frontend Development' :
                                         activeTab === 'Backend' ? 'Backend & APIs' :
                                         'Programming Languages'}
                                    </h3>
                                </div>
                                <div className="space-y-5">
                                    {filteredSkills.map(({ name, icon: Icon, color, experience, level, percentage }, index) => (
                                        <div key={name} className={`space-y-3 ${index > 0 ? 'border-t border-white/5 pt-5' : ''}`}>
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 text-primary shrink-0">
                                                        <Icon className="w-5 h-5" style={{ color }} />
                                                    </div>
                                                    <div>
                                                        <div className="text-white font-medium text-base leading-none">{name}</div>
                                                        <div className="text-white/40 text-xs mt-1.5 font-light leading-none">{experience}</div>
                                                    </div>
                                                </div>
                                                <div className={`px-3 py-1 rounded-full text-[11px] font-medium border leading-none ${
                                                    level === 'Expert' ? 'text-primary border-primary/30 bg-primary/5' :
                                                    level === 'Advanced' ? 'text-cyan-400 border-cyan-500/30 bg-cyan-500/5' :
                                                    'text-green-400 border-green-500/30 bg-green-500/5'
                                                }`}>
                                                    {level}
                                                </div>
                                            </div>
                                            
                                            {/* Sleek Animated Progress Bar */}
                                            <div className="w-full h-1.5 bg-black/40 rounded-full overflow-hidden">
                                                <div 
                                                    className="h-full bg-linear-to-r from-primary/70 to-primary rounded-full transition-all duration-1000 ease-out"
                                                    style={{ width: isAnimated ? `${percentage}%` : '0%' }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </FadeIn>
                    )}

                </div>
            </div>
        </section>
    );
};

export default Skills;