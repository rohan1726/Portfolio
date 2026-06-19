import React from 'react';
import { services } from '../../data/services';
import { Layout, Smartphone, Code, Palette, Code2, GitBranch, Briefcase } from 'lucide-react';
import FadeIn from '../animation/FadeIn';
import RadialGradientBackground from '../backgrounds/RadialGradientBackground';

// Map string icons from data to Lucide Components
const iconMap = {
    layout: Layout,
    Smartphone: Smartphone,
    Code: Code,
    palette: Palette,
    code2: Code2,
    GitBranch: GitBranch
};

const Services = () => {
    return (
        <section id="services" className="relative py-24 bg-black overflow-hidden border-t border-white/5">
            <RadialGradientBackground variant="hero" />

            <div className="relative z-10 w-full px-6 md:px-16">
                <div className="max-w-[1240px] mx-auto space-y-16">
                    
                    {/* Header */}
                    <div className="text-center space-y-4">
                        <FadeIn delay={100}>
                            <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-xs md:text-sm font-semibold tracking-wider uppercase">
                                <Briefcase className="w-4 h-4" />
                                <span>My Services</span>
                            </div>
                        </FadeIn>
                        
                        <FadeIn delay={200}>
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight leading-tight">
                                Solutions I Deliver
                            </h2>
                        </FadeIn>
                    </div>

                    {/* Services Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {services.map((service, index) => {
                            const IconComponent = iconMap[service.icon] || Briefcase;
                            return (
                                <FadeIn key={service.id || index} delay={100 + index * 50}>
                                    <div className="group relative flex flex-col h-full bg-white/[0.02] border border-white/10 rounded-3xl p-8 hover:border-primary/20 hover:bg-white/[0.04] transition-all duration-300 hover:shadow-[0_10px_30px_-15px_rgba(128,255,105,0.05)] overflow-hidden">
                                        
                                        {/* Brand Glow Overlay */}
                                        <div 
                                            className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-[0.02] transition-opacity duration-300 pointer-events-none bg-primary"
                                        />

                                        {/* Icon Container */}
                                        <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 text-primary mb-6 group-hover:scale-110 transition-transform duration-300 shrink-0">
                                            <IconComponent className="w-5 h-5" />
                                        </div>

                                        {/* Content */}
                                        <div className="space-y-3 flex-grow">
                                            <h3 className="text-xl font-medium text-white group-hover:text-primary transition-colors duration-300">
                                                {service.title}
                                            </h3>
                                            <p className="text-sm text-white/60 leading-relaxed font-light">
                                                {service.description}
                                            </p>
                                        </div>

                                    </div>
                                </FadeIn>
                            );
                        })}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Services;
