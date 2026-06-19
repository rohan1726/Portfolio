import React, { useState } from "react";
import { Briefcase, GraduationCap, Award, Eye, ArrowRight, User, X } from "lucide-react";
import { PERSONAL_INFO } from "../utils/constants";
import FadeIn from "../components/animation/FadeIn";
import RadialGradientBackground from "../components/backgrounds/RadialGradientBackground";

const timelineData = [
  {
    id: 1,
    type: "experience",
    date: "Jan 2025 - Dec 2025",
    title: "Software Development Intern",
    institution: "IT Preneur, Pune, Maharashtra",
    description: "Worked on real-time web development projects using HTML, CSS, JavaScript, and basic backend technologies. Assisted in designing and developing responsive user interfaces, and collaborated on version control using Git. Gained hands-on experience in database integration and CRUD operations while debugging, testing, and improving application performance.",
    skills: ["HTML", "CSS", "JavaScript", "Git", "CRUD Operations", "Responsive Design"]
  },
  {
    id: 2,
    type: "education",
    date: "2024 - 2026",
    title: "MCA (Cloud Computing)",
    institution: "Parul University, Vadodara, Gujarat",
    description: "Master of Computer Applications specializing in Cloud Computing, focusing on scalable infrastructure, distributed networks, and modern software architectures.",
    skills: ["Cloud Computing", "Distributed Systems", "SQL", "Web Technologies"]
  },
  {
    id: 3,
    type: "education",
    date: "2021 - 2024",
    title: "B.SC (Computer Science)",
    institution: "M.G.M. University, Sambhajinagar, Maharashtra",
    description: "Bachelor of Science in Computer Science focusing on data structures, object-oriented programming, systems development, and database administration.",
    skills: ["Algorithms", "Java", "SQL", "Data Structures"]
  },
  {
    id: 4,
    type: "certification",
    date: "NPTEL",
    title: "Computer Networks and Internet Protocol",
    institution: "NPTEL / SWAYAM",
    description: "Completed professional academic certification verifying comprehension of routing rules, OSI/TCP layers, routing algorithms, and network protocol standards.",
    skills: ["Networking Protocols", "Routing", "TCP/IP Security"]
  },
  {
    id: 5,
    type: "certification",
    date: "NPTEL",
    title: "Data Science Using Python",
    institution: "NPTEL / SWAYAM",
    description: "Acquired certification validating proficiency in standard data parsing models, numerical compute arrays, and regression modeling using Python.",
    skills: ["Python", "Data Analysis", "Pandas & NumPy"]
  }
];

const AboutPage = () => {
  const [filter, setFilter] = useState("all");
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const filteredTimeline = timelineData.filter(item => {
    if (filter === "all") return true;
    return item.type === filter;
  });

  const getIcon = (type) => {
    switch (type) {
      case "experience":
        return <Briefcase className="w-5 h-5 text-primary" />;
      case "education":
        return <GraduationCap className="w-5 h-5 text-primary" />;
      case "certification":
        return <Award className="w-5 h-5 text-primary" />;
      default:
        return <User className="w-5 h-5 text-primary" />;
    }
  };

  return (
    <div className="relative min-h-screen pt-32 pb-24 bg-black overflow-hidden">
      <RadialGradientBackground variant="about" />

      <div className="relative z-10 max-w-[1240px] mx-auto px-6 md:px-16">
        {/* Page Header */}
        <div className="space-y-4 mb-16 text-center lg:text-left">
          <FadeIn delay={100}>
            <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-xs md:text-sm font-semibold tracking-wider uppercase">
              <User className="w-4 h-4" />
              <span>About Me</span>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-white tracking-tight leading-tight">
              My Professional <span className="text-primary font-medium">Journey</span>
            </h1>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column - Biography, Details & Action */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <FadeIn delay={300}>
              <h3 className="text-2xl font-light text-white leading-snug">
                I design, construct, and launch sleek digital products with code.
              </h3>
            </FadeIn>

            <FadeIn delay={400}>
              <div className="space-y-6 text-white/70 text-base md:text-lg leading-relaxed font-light">
                <p>
                  As a Full Stack Developer, I have a passion for engineering intuitive user interfaces combined with clean, efficient server logic. I bridge the gap between aesthetics and raw performance.
                </p>
                <p>
                  My goal is to construct applications that solve real business problems while providing a memorable, delightful user experience. I continuously learn and adapt to the newest frontend and backend technologies.
                </p>
              </div>
            </FadeIn>

            {/* Quick Details Card */}
            <FadeIn delay={500}>
              <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-6 space-y-4">
                <h4 className="text-white font-medium text-lg">Contact Information</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-white/40 block">Name</span>
                    <span className="text-white font-light">{PERSONAL_INFO.name}</span>
                  </div>
                  <div>
                    <span className="text-white/40 block">Email</span>
                    <a href={`mailto:${PERSONAL_INFO.email}`} className="text-primary hover:underline font-light break-words">{PERSONAL_INFO.email}</a>
                  </div>
                  <div>
                    <span className="text-white/40 block">Location</span>
                    <span className="text-white font-light">{PERSONAL_INFO.location}</span>
                  </div>
                  <div>
                    <span className="text-white/40 block">Role</span>
                    <span className="text-white font-light">{PERSONAL_INFO.title}</span>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Resume Button */}
            <FadeIn delay={600}>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => setIsResumeOpen(true)}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-primary text-black font-semibold text-base rounded-2xl hover:bg-primary/95 hover:shadow-[0_0_20px_rgba(128,255,105,0.4)] transition-all duration-300 group cursor-pointer border-none outline-none"
                >
                  <Eye className="w-5 h-5" />
                  View Resume
                </button>
              </div>
            </FadeIn>
          </div>

          {/* Right Column - Interactive Journey Timeline */}
          <div className="lg:col-span-7 space-y-8">
            {/* Filter Buttons */}
            <FadeIn delay={300}>
              <div className="flex flex-wrap gap-2.5 justify-start lg:justify-end">
                {["all", "experience", "education", "certification"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setFilter(tab)}
                    className={`px-4 py-2 rounded-xl text-xs md:text-sm font-medium border capitalize transition-all duration-300 cursor-pointer ${
                      filter === tab
                        ? "bg-primary/20 text-primary border-primary/40 shadow-[0_0_15px_rgba(128,255,105,0.15)]"
                        : "bg-white/5 text-white/60 border-white/10 hover:text-white hover:border-white/20"
                    }`}
                  >
                    {tab === "all" ? "All Journey" : tab}
                  </button>
                ))}
              </div>
            </FadeIn>

            {/* Vertical Timeline */}
            <div className="relative border-l border-white/10 pl-6 md:pl-8 ml-4 md:ml-6 space-y-10">
              {filteredTimeline.map((item, index) => (
                <div key={item.id} className="relative group">
                  {/* Timeline Node Icon Container */}
                  <div className="absolute -left-[43px] md:-left-[51px] top-1.5 w-9 h-9 md:w-11 md:h-11 rounded-xl bg-black border border-white/10 text-primary flex items-center justify-center group-hover:border-primary/50 group-hover:shadow-[0_0_15px_rgba(128,255,105,0.3)] transition-all duration-300">
                    {getIcon(item.type)}
                  </div>

                  {/* Content Container */}
                  <FadeIn delay={150 + index * 50}>
                    <div className="bg-white/[0.02] border border-white/10 hover:border-white/20 hover:bg-white/[0.04] rounded-2xl p-6 transition-all duration-300 space-y-4">
                      {/* Timeline Header */}
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                        <div>
                          <span className="text-xs font-mono text-primary font-semibold tracking-wider uppercase bg-primary/10 px-2.5 py-1 rounded-md">
                            {item.date}
                          </span>
                          <h3 className="text-xl font-medium text-white mt-2">
                            {item.title}
                          </h3>
                        </div>
                        <span className="text-sm text-white/50 md:text-right font-light">
                          {item.institution}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="text-sm text-white/60 leading-relaxed font-light">
                        {item.description}
                      </p>

                      {/* Associated Tags */}
                      <div className="flex flex-wrap gap-2 pt-2">
                        {item.skills.map((skill, idx) => (
                          <span
                            key={idx}
                            className="text-xs bg-white/5 border border-white/10 text-white/60 px-2.5 py-1 rounded-md"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </FadeIn>
                </div>
              ))}

              {filteredTimeline.length === 0 && (
                <p className="text-white/50 text-left py-8">No milestones found in this category.</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Resume Viewer Modal Overlay */}
      {isResumeOpen && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="relative w-full max-w-[900px] bg-black/95 border border-white/15 rounded-3xl p-6 md:p-8 space-y-4 shadow-[0_0_50px_rgba(128,255,105,0.15)] animate-fadeIn text-left">
            {/* Close Button */}
            <button
              onClick={() => setIsResumeOpen(false)}
              className="absolute right-4 md:right-6 top-4 md:top-6 p-2 rounded-xl bg-white/5 border border-white/10 text-white/60 hover:text-white hover:border-white/20 transition-all cursor-pointer z-50"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Title */}
            <div>
              <h2 className="text-xl md:text-2xl font-normal text-white">
                Rohan Bhalkar — <span className="text-primary font-medium">Resume PDF</span>
              </h2>
            </div>

            {/* Iframe */}
            <div className="w-full h-[70vh] md:h-[75vh] rounded-2xl overflow-hidden border border-white/10 bg-zinc-900">
              <iframe
                src={PERSONAL_INFO.resume}
                title="Rohan Bhalkar Resume"
                className="w-full h-full"
                frameBorder="0"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AboutPage;
