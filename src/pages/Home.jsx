import React from "react";
import Hero from "../components/sections/hero";
import About from "../components/sections/About";
import Skills from "../components/sections/skills";
import Project from "../components/sections/project";
import Services from "../components/sections/services";
import Contact from "../components/sections/contact";

const Home = () => {
  return (
    <div className="relative z-10">
      <Hero />
      <About />
      <Skills />
      <Project />
      <Services />
      <Contact />
    </div>
  );
};

export default Home;
