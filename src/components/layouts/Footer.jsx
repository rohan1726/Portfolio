import { TbBrandGithub, TbBrandLinkedin, TbBrandInstagram } from 'react-icons/tb';
import { SOCIAL_LINKS } from "../../utils/constants";

const Footer = () => {
  return (
    <footer className="w-full bg-black border-t border-white/5 py-10 relative z-10">
      <div className="max-w-[1240px] mx-auto px-6 md:px-16 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Side - Copyright */}
        <div className="text-white/40 text-sm font-light text-center md:text-left">
          &copy; {new Date().getFullYear()} Rohan Bhalkar. All rights reserved.
        </div>

        {/* Middle - Tech Stack Info */}
        <div className="text-xs text-white/30 font-light text-center">
          Designed & Built with <span className="text-primary/70">React</span> + <span className="text-primary/70">Tailwind</span>
        </div>

        {/* Right Side - Social Links */}
        <div className="flex items-center gap-5">
          {SOCIAL_LINKS.github && (
            <a 
              href={SOCIAL_LINKS.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white/40 hover:text-primary hover:scale-110 transition-all duration-300"
              aria-label="GitHub"
            >
              <TbBrandGithub className="w-5 h-5" />
            </a>
          )}
          {SOCIAL_LINKS.linkedin && (
            <a 
              href={SOCIAL_LINKS.linkedin} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white/40 hover:text-primary hover:scale-110 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <TbBrandLinkedin className="w-5 h-5" />
            </a>
          )}
          {SOCIAL_LINKS.instagram && (
            <a 
              href={SOCIAL_LINKS.instagram} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white/40 hover:text-primary hover:scale-110 transition-all duration-300"
              aria-label="Instagram"
            >
              <TbBrandInstagram className="w-5 h-5" />
            </a>
          )}
        </div>

      </div>
    </footer>
  );
};

export default Footer;