import { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { Mail, Menu, User, X } from "lucide-react";
import { NAV_LINKS, PERSONAL_INFO } from "../../utils/constants";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[1000] w-full py-4 transition-all duration-300 ${
        isScrolled
          ? "bg-black/30 backdrop-blur-lg border-b border-white/5"
          : "bg-transparent"
      }`}
      style={{ transform: "translate3d(0, 0, 0)" }}
    >
      <div className="w-full px-6 md:px-16 mx-auto">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <User className="w-6 h-6 text-primary" />

            <Link
              to="/"
              className="text-2xl font-bold bg-gradient-to-r from-primary via-primary/50 to-primary/30 bg-clip-text text-transparent hover:opacity-80 transition-opacity"
              aria-label="home"
            >
              {PERSONAL_INFO.name.split(" ")[0]}
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className="relative group text-base font-medium transition-all duration-300 pb-1"
                >
                  {/* Label text */}
                  <span
                    className={`transition-all duration-300 ${
                      active
                        ? "text-primary drop-shadow-[0_0_8px_rgba(128,255,105,0.6)]"
                        : "text-white/60 group-hover:text-primary group-hover:drop-shadow-[0_0_6px_rgba(128,255,105,0.4)]"
                    }`}
                  >
                    {link.label}
                  </span>
                  {/* Animated underline glow */}
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-primary transition-all duration-300 shadow-[0_0_6px_2px_rgba(128,255,105,0.5)] ${
                      active
                        ? "w-full opacity-100"
                        : "w-0 opacity-0 group-hover:w-full group-hover:opacity-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary/10 text-primary font-medium text-base rounded-[17px] border border-primary/40 hover:bg-primary/20 hover:border-primary/70 transition-all duration-300"
            >
              <Mail className="w-4 h-4" />
              Hire Me
            </Link>
          </div>

          {/* Mobile Menu button*/}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-4 text-white hover:text-white/80 transition-colors"
            aria-label="menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu*/}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          isMenuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-black/95 backdrop-blur-lg border-t border-white/10 px-5 py-6 space-y-3">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`block w-full text-left px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                  active
                    ? "text-white bg-white/10"
                    : "text-white/70 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            to="/contact"
            className="block w-full px-7 py-3.5 bg-white text-[#212121] font-semibold text-center text-base rounded-[17px] hover:bg-white/90 transition-all duration-300 mt-2"
          >
            Hire me
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;