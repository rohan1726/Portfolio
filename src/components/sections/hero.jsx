import { useState } from "react";
import { ChevronDown, Mail, Star } from "lucide-react";

import { PERSONAL_INFO, STATS } from "../../utils/constants";
import { Link } from "react-router-dom";
import FadeIn from "../animation/FadeIn";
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
import RadialGradientBackground from "../backgrounds/RadialGradientBackground";

const Hero = () => {
  const [hoveredIcon, setHoveredIcon] = useState(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    
    const maxRotation = 12; // Maximum tilt angle in degrees
    const rotateX = -(y / (box.height / 2)) * maxRotation;
    const rotateY = (x / (box.width / 2)) * maxRotation;

    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotate({ x: 0, y: 0 });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-black">
      <RadialGradientBackground variant="hero" />

      <div className="relative z-10 w-full px-6 md:px-16 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-left lg:pl-12">
            <FadeIn delay={0}>
              <div className="inline-flex items-center gap-2.5 px-[18px] py-[11px] mb-8 bg-linear-to-r from-primary/10 via-primary/15 to-primary/20 border border-primary/20 rounded-full">
                <Star className="w-4 h-4 text-white fill-white" />
                <span className="text-xs md:text-sm text-white tracking-[1.2px]">
                  {PERSONAL_INFO.title} | Based in {PERSONAL_INFO.location}
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={100}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-normal text-white mb-6 leading-tight">
                FullStack Developer Portfolio
              </h1>
            </FadeIn>

            <FadeIn delay={200}>
              <p className="text-lg md:text-xl text-white/70 max-w-[550px] mb-8">
                Building modern, scalable web applications with React,
                JavaScript, and cutting-edge technologies. Transforming ideas
                into exceptional digital experiences.
              </p>
            </FadeIn>

            <FadeIn delay={300}>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2.5 mb-12 px-7 py-3.5 bg-primary/10 text-primary font-medium text-base rounded-[17px] border border-primary/40 hover:bg-primary/20 hover:border-primary/70 hover:shadow-[0_0_20px_rgba(128,255,105,0.2)] transition-all duration-300 group"
              >
                <Mail className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-[-2px]" />
                Get in Touch
              </Link>
            </FadeIn>

            <FadeIn delay={400}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-10 max-w-full">
                {STATS.map((stat, index) => (
                  <div
                    key={index}
                    className="text-left border-r border-white/50 pr-10 last:border-r-0"
                  >
                    <div className="text-2xl font-normal text-primary mb-[8px] font-mono">
                      {stat.value}
                    </div>
                    <p className="text-sm text-white leading-snug">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Right column- Developer Image*/}
            <FadeIn delay={200}>
                <div className="relative">
                    <div 
                        className="relative overflow-hidden rounded-2xl aspect-4/5 max-w-[450px] xl:max-w-[600px] m-auto group cursor-pointer"
                        onMouseMove={handleMouseMove}
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                        style={{
                            transform: isHovered 
                                ? `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale3d(1.02, 1.02, 1.02)` 
                                : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
                            transition: isHovered ? 'none' : 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                            transformStyle: 'preserve-3d',
                        }}
                    >
                        <div className="absolute inset-0 rounded-2xl overflow-hidden" style={{ transform: 'translateZ(10px)' }}>
                            <div className="absolute inset-[-2px] bg-linear-to-r from-primary/20 via-primary/10 to-primary animate-spin-slow rounded-2xl">
                            </div>
                        </div>

                        {/* Image Container */}
                        <div className="relative rounded-2xl overflow-hidden m-[1px] h-[calc(100%-2px)]" style={{ transform: 'translateZ(20px)' }}>
                            <img src="/images/self.webp"
                             alt="img"
                             className="w-full h-full object-cover"
                              />
                        </div>

                        {/* Technology logos */}
                        <div 
                            className="absolute bottom-6 left-6 right-6 z-20"
                            style={{ 
                                transform: 'translateZ(45px)',
                                transformStyle: 'preserve-3d'
                            }}
                        >
                                <FadeIn delay={500}>
                                    <div className="flex flex-wrap items-center justify-center gap-2 bg-black/50 backdrop-blur-md border border-white/10 rounded-2xl px-3 py-2">
                                        {[
                                            { Icon: SiReact, label: 'React', color: '#61DAFB' },
                                            { Icon: SiNextdotjs, label: 'Next.js', color: '#ffffff' },
                                            { Icon: SiNodedotjs, label: 'Node.js', color: '#68A063' },
                                            { Icon: SiTailwindcss, label: 'Tailwind', color: '#38BDF8' },
                                            { Icon: SiMongodb, label: 'MongoDB', color: '#4DB33D' },
                                            { Icon: SiJavascript, label: 'JavaScript', color: '#F7DF1E' },
                                            { Icon: SiHtml5, label: 'HTML5', color: '#E34F26' },
                                            { Icon: SiCss, label: 'CSS3', color: '#1572B6' },
                                            { Icon: SiC, label: 'C', color: '#A8B9CC' },
                                            { Icon: TbBrandCSharp, label: 'C#', color: '#239120' },
                                            { Icon: SiPython, label: 'Python', color: '#3776AB' },
                                        ].map(({ Icon, label, color }) => (
                                            <div
                                                key={label}
                                                className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-white/5 border border-white/10 cursor-pointer"
                                                style={{
                                                    transform: hoveredIcon === label ? 'scale(1.25)' : 'scale(1)',
                                                    borderColor: hoveredIcon === label ? color + '60' : '',
                                                    boxShadow: hoveredIcon === label ? `0 0 12px 2px ${color}30` : '',
                                                    transition: 'transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
                                                }}
                                                onMouseEnter={() => setHoveredIcon(label)}
                                                onMouseLeave={() => setHoveredIcon(null)}
                                            >
                                                <Icon
                                                    className="w-5 h-5 transition-all duration-300"
                                                    style={{
                                                        color: color,
                                                        filter: hoveredIcon === label ? `drop-shadow(0 0 10px ${color})` : 'none',
                                                        transition: 'filter 0.3s ease',
                                                    }}
                                                />
                                                {/* Tooltip — only renders for the hovered icon */}
                                                {hoveredIcon === label && (
                                                    <div className="absolute -top-11 left-1/2 -translate-x-1/2 pointer-events-none z-50 animate-fadeIn">
                                                        <div
                                                            className="px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap"
                                                            style={{
                                                                backgroundColor: 'rgba(0,0,0,0.88)',
                                                                border: `1px solid ${color}50`,
                                                                color: color,
                                                                textShadow: `0 0 8px ${color}80`,
                                                                boxShadow: `0 0 10px ${color}25`,
                                                            }}
                                                        >
                                                            {label}
                                                        </div>
                                                        {/* Arrow */}
                                                        <div
                                                            className="w-2 h-2 mx-auto -mt-[1px] rotate-45"
                                                            style={{
                                                                backgroundColor: color + '50',
                                                                borderRight: `1px solid ${color}50`,
                                                                borderBottom: `1px solid ${color}50`,
                                                            }}
                                                        />
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </FadeIn>
                            </div>
                    </div>
                </div>
            </FadeIn>
        </div>
      </div>  
        <button 
              onClick={() => {
                const target = document.getElementById('about');
                if (target) {
                  target.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
        > 
           <ChevronDown className="w-8 h-8 text-primary"/>
        </button>
         
    </section>
  );
};

export default Hero;