import React, { useState, useRef, useEffect } from 'react';
import { projects, categories } from "../../data/projects";
import ProjectCard from "../ui/projectCard";
import FadeIn from "../animation/FadeIn";
import RadialGradientBackground from "../backgrounds/RadialGradientBackground";
import { FolderGit2, ChevronLeft, ChevronRight } from 'lucide-react';

const Project = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const scrollRef = useRef(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    const filteredProjects = selectedCategory === 'All'
        ? projects
        : projects.filter(project => project.category.trim() === selectedCategory.trim());

    const checkScroll = () => {
        if (scrollRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
            setCanScrollLeft(scrollLeft > 10);
            setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
        }
    };

    useEffect(() => {
        const el = scrollRef.current;
        if (el) {
            el.addEventListener('scroll', checkScroll);
            checkScroll();
            // Recheck after rendering layout transitions
            const timer = setTimeout(checkScroll, 100);
            window.addEventListener('resize', checkScroll);
            return () => {
                el.removeEventListener('scroll', checkScroll);
                window.removeEventListener('resize', checkScroll);
                clearTimeout(timer);
            };
        }
    }, [filteredProjects]);

    const handleScroll = (direction) => {
        if (scrollRef.current) {
            const { clientWidth } = scrollRef.current;
            const scrollAmount = clientWidth * 0.8; 
            scrollRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    return (
        <section id="projects" className="relative py-24 bg-black overflow-hidden border-t border-white/5">
            <RadialGradientBackground variant="about" />

            <div className="relative z-10 w-full px-6 md:px-16">
                <div className="max-w-[1240px] mx-auto space-y-12">
                    
                    {/* Header */}
                    <div className="text-center space-y-4">
                        <FadeIn delay={100}>
                            <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-xs md:text-sm font-semibold tracking-wider uppercase">
                                <FolderGit2 className="w-4 h-4" />
                                <span>My Work</span>
                            </div>
                        </FadeIn>
                        
                        <FadeIn delay={200}>
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight leading-tight">
                                Featured Projects
                            </h2>
                        </FadeIn>
                    </div>

                    {/* Filter Tabs */}
                    <FadeIn delay={300}>
                        <div className="flex flex-wrap justify-center gap-3 md:gap-4 pb-4">
                            {categories.map((category) => {
                                const displayCategory = category.trim();
                                return (
                                    <button
                                        key={category}
                                        onClick={() => setSelectedCategory(displayCategory)}
                                        className={`px-5 py-2 rounded-xl text-sm font-medium border transition-all duration-300 cursor-pointer ${
                                            selectedCategory === displayCategory 
                                                ? 'bg-primary/20 text-primary border-primary/40 shadow-[0_0_15px_rgba(128,255,105,0.15)]' 
                                                : 'bg-white/5 text-white/60 border-white/10 hover:text-white hover:border-white/20'
                                        }`}
                                    >
                                        {displayCategory}
                                    </button>
                                );
                            })}
                        </div>
                    </FadeIn>

                    {/* Projects Carousel Slider */}
                    <div className="relative group/slider px-4 md:px-12">
                        
                        {/* Left Arrow Button */}
                        <button
                            onClick={() => handleScroll('left')}
                            disabled={!canScrollLeft}
                            className="absolute -left-2 sm:-left-6 md:-left-12 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/80 border border-white/10 text-white flex items-center justify-center hover:bg-primary/20 hover:border-primary/40 hover:text-primary transition-all duration-300 disabled:opacity-20 disabled:pointer-events-none cursor-pointer hover:scale-105 shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
                            aria-label="Scroll Left"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>

                        {/* Horizontal Scroll Area */}
                        <div 
                            ref={scrollRef}
                            className="flex overflow-x-auto gap-6 pb-6 pt-2 scroll-smooth hide-scrollbar snap-x snap-mandatory"
                        >
                            {filteredProjects.map((project, index) => (
                                <div 
                                    key={project.id || index} 
                                    className="snap-start shrink-0 w-[280px] sm:w-[325px] lg:w-[350px]"
                                >
                                    <FadeIn delay={100 + index * 50}>
                                        <ProjectCard project={project} />
                                    </FadeIn>
                                </div>
                            ))}
                        </div>

                        {/* Right Arrow Button */}
                        <button
                            onClick={() => handleScroll('right')}
                            disabled={!canScrollRight}
                            className="absolute -right-2 sm:-right-6 md:-right-12 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/80 border border-white/10 text-white flex items-center justify-center hover:bg-primary/20 hover:border-primary/40 hover:text-primary transition-all duration-300 disabled:opacity-20 disabled:pointer-events-none cursor-pointer hover:scale-105 shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
                            aria-label="Scroll Right"
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>
                        
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Project;
