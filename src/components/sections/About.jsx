import React from 'react';
import { Code2, Sparkles, Download } from 'lucide-react';
import { PERSONAL_INFO, ABOUT_STATS } from "../../utils/constants";
import FadeIn from "../animation/FadeIn";
import RadialGradientBackground from "../backgrounds/RadialGradientBackground";

const About = () => {
    return (
        <section id="about" className="relative py-24 bg-black overflow-hidden border-t border-white/5">
            <RadialGradientBackground variant="about" />

            <div className="relative z-10 w-full px-6 md:px-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    
                    {/* Left Column - Heading, Biography & Bottom Stats */}
                    <div className="text-left lg:pl-12 max-w-[750px] w-full mx-auto lg:mx-0 space-y-8">
                        <FadeIn delay={100}>
                            <h2 className="text-4xl md:text-5xl font-light text-white tracking-tight leading-tight">
                                Crafting Digital <br />
                                Experiences That Matter
                            </h2>
                        </FadeIn>

                        <FadeIn delay={200}>
                            <div className="space-y-6 text-white/70 text-base md:text-lg leading-relaxed font-light">
                                {PERSONAL_INFO.bio.map((paragraph, index) => (
                                    <p key={index}>{paragraph}</p>
                                ))}
                            </div>
                        </FadeIn>

                        {/* Bottom Stats (Left Column) */}
                        <FadeIn delay={350}>
                            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/5">
                                {ABOUT_STATS.map((stat, index) => (
                                    <div key={index} className="border-l-[3px] border-primary pl-4">
                                        <div className="text-3xl font-semibold text-white font-mono leading-none mb-2">
                                            {stat.value}
                                        </div>
                                        <div className="text-sm text-white/50 leading-tight">
                                            {stat.label}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </FadeIn>
                    </div>

                    {/* Right Column - Premium Card Grid */}
                    <div className="max-w-[450px] xl:max-w-[600px] w-full m-auto">
                        <FadeIn delay={250}>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                
                                {/* Expertise Card - Full Width */}
                                <div className="sm:col-span-2 bg-white/[0.03] border border-white/10 rounded-2xl p-6 flex items-start gap-4 hover:border-primary/20 hover:bg-white/[0.05] transition-all duration-300">
                                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 text-primary shrink-0">
                                        <Code2 className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-medium text-white">Expertise</h3>
                                        <p className="text-sm text-white/60 mt-1 leading-relaxed font-light">
                                            Specialized in building scalable web applications with modern technologies and best practices.
                                        </p>
                                    </div>
                                </div>

                                {/* Clean Code Card */}
                                <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 flex flex-col items-start hover:border-primary/20 hover:bg-white/[0.05] transition-all duration-300">
                                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 text-primary shrink-0">
                                        <Sparkles className="w-5 h-5" />
                                    </div>
                                    <h3 className="text-lg font-medium text-white mt-4">Clean Code</h3>
                                    <p className="text-sm text-white/60 mt-2 leading-relaxed font-light">
                                        Writing maintainable, well-documented code that scales.
                                    </p>
                                </div>

                                {/* Performance Card */}
                                <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 flex flex-col items-start hover:border-primary/20 hover:bg-white/[0.05] transition-all duration-300">
                                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 text-primary shrink-0">
                                        <Download className="w-5 h-5" />
                                    </div>
                                    <h3 className="text-lg font-medium text-white mt-4">Performance</h3>
                                    <p className="text-sm text-white/60 mt-2 leading-relaxed font-light">
                                        Optimizing for speed and efficiency in every project.
                                    </p>
                                </div>

                                {/* Bottom Stats Card - Full Width */}
                                <div className="sm:col-span-2 bg-white/[0.03] border border-white/10 rounded-2xl p-6 hover:border-primary/20 hover:bg-white/[0.05] transition-all duration-300">
                                    <div className="grid grid-cols-3 divide-x divide-white/10 text-center">
                                        <div>
                                            <div className="text-2xl font-semibold text-primary mb-1">100%</div>
                                            <div className="text-xs text-white/50 font-light">Client Satisfaction</div>
                                        </div>
                                        <div>
                                            <div className="text-2xl font-semibold text-primary mb-1">24/7</div>
                                            <div className="text-xs text-white/50 font-light">Support Available</div>
                                        </div>
                                        <div>
                                            <div className="text-2xl font-semibold text-primary mb-1">Fast</div>
                                            <div className="text-xs text-white/50 font-light">Delivery Time</div>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </FadeIn>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default About;