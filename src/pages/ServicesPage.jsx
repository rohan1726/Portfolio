import React, { useState } from "react";
import { Terminal, Shield, Check, HelpCircle, ChevronDown, DollarSign, Clock, Code, Layout, Smartphone, Palette, Code2, GitBranch } from "lucide-react";
import { services } from "../data/services"; // Or we can use the service details
import FadeIn from "../components/animation/FadeIn";
import RadialGradientBackground from "../components/backgrounds/RadialGradientBackground";

// List of services with associated lucide icons
const servicesList = [
  {
    id: 1,
    icon: <Layout className="w-6 h-6 text-primary" />,
    title: "Web Development",
    description: "I build responsive, high-performance web applications using React, HTML5, CSS3, and JavaScript. I focus on semantic layouts, SEO optimization, and premium, custom user interfaces."
  },
  {
    id: 2,
    icon: <Smartphone className="w-6 h-6 text-primary" />,
    title: "Mobile App Development",
    description: "I construct cross-platform mobile solutions using React Native, delivering smooth interfaces and high-speed local data handling for both iOS and Android platforms."
  },
  {
    id: 3,
    icon: <Code className="w-6 h-6 text-primary" />,
    title: "Backend Development",
    description: "I engineer scalable server-side systems, RESTful API endpoints, and database models using Node.js, Express, MongoDB, and SQL databases with strict authentication measures."
  },
  {
    id: 4,
    icon: <Palette className="w-6 h-6 text-primary" />,
    title: "UI/UX Design Integration",
    description: "I translate complex Figma visual styles, wireframes, and design guidelines into pixel-perfect modular React codebases, preserving clean typography and smooth micro-animations."
  },
  {
    id: 5,
    icon: <Code2 className="w-6 h-6 text-primary" />,
    title: "Custom Software Solutions",
    description: "I develop tailor-made automation scripts, internal workflows, data-scraping components, and utility microservices tailored to solve specific backend bottlenecks."
  },
  {
    id: 6,
    icon: <GitBranch className="w-6 h-6 text-primary" />,
    title: "Code Review & Consulting",
    description: "I audit existing frontend codebases, suggest modern structural patterns, perform performance profiling, and resolve layout reflow issues to boost site vitals."
  }
];

const pricingModels = [
  {
    name: "Hourly Rate",
    price: "$25",
    period: "per hour",
    description: "Best for ongoing support, consulting, custom scripts, and small component modifications.",
    features: [
      "Flexible task priorities",
      "Direct Slack/Discord updates",
      "Git commit-level billing logs",
      "Same-week delivery windows"
    ],
    recommended: false
  },
  {
    name: "Fixed Project Base",
    price: "Custom",
    period: "per project",
    description: "Perfect for fully defined web applications, landing designs, and complete product launches.",
    features: [
      "Rigorous discovery scope phase",
      "Detailed project timeline milestones",
      "30 days complimentary support",
      "Full API & database handoff docs"
    ],
    recommended: true
  },
  {
    name: "Monthly Retainer",
    price: "$2,000",
    period: "per month",
    description: "Ideal for startups needing dedicated, high-priority full-stack engineering support on tap.",
    features: [
      "25 hours per week dedicated focus",
      "Daily standup sync calls",
      "Full priority support queues",
      "Code quality & pipeline audits"
    ],
    recommended: false
  }
];

const faqs = [
  {
    question: "What does the initial onboarding process look like?",
    answer: "We begin with a thorough requirements review call to gather project briefs. Then, I deliver a detailed development proposal outlining key milestones, tech stack selection, and delivery dates. Once approved, development starts with active git push updates."
  },
  {
    question: "What coding standards and practices do you follow?",
    answer: "I write clean, modular code conforming to modern guidelines (ES6+ standard). I use TypeScript for type-safety, ESLint for pattern verification, compile with high performance in mind, and layout styling leveraging clean, responsive Tailwind v4 styles."
  },
  {
    question: "Do you supply documentation and source controls?",
    answer: "Absolutely. Every handoff includes the complete GitHub repository ownership, a README file containing installation/deployment variables, system requirements, script explanations, and API endpoint documentation where applicable."
  },
  {
    question: "What is your revision and post-delivery policy?",
    answer: "Every fixed-price milestone includes up to 3 rounds of design/structural revisions. Once launched, I provide 30 days of free support to resolve bugs, configuration adjustments, or deployment configurations."
  }
];

const ServicesPage = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="relative min-h-screen pt-32 pb-24 bg-black overflow-hidden">
      <RadialGradientBackground variant="hero" />

      <div className="relative z-10 max-w-[1240px] mx-auto px-6 md:px-16">
        {/* Page Header */}
        <div className="space-y-4 mb-16 text-center lg:text-left">
          <FadeIn delay={100}>
            <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-xs md:text-sm font-semibold tracking-wider uppercase">
              <Terminal className="w-4 h-4" />
              <span>Services Details</span>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-white tracking-tight leading-tight">
              Professional <span className="text-primary font-medium">Offerings</span>
            </h1>
          </FadeIn>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {servicesList.map((service, index) => (
            <FadeIn key={service.id} delay={150 + index * 50}>
              <div className="bg-white/[0.02] border border-white/10 hover:border-primary/30 hover:bg-white/[0.04] rounded-2xl p-6 transition-all duration-300 space-y-4 h-full flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 border border-primary/20">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-medium text-white">{service.title}</h3>
                  <p className="text-sm text-white/60 leading-relaxed font-light">
                    {service.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Pricing / Engagement Panels */}
        <div className="mb-24">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-light text-white">Engagement Models</h2>
            <p className="text-white/60 max-w-xl mx-auto text-sm md:text-base font-light">
              Choose the structural plan that best aligns with your speed and timeline.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {pricingModels.map((model, index) => (
              <FadeIn key={index} delay={150 + index * 50}>
                <div
                  className={`relative bg-white/[0.02] border rounded-3xl p-8 flex flex-col justify-between h-full transition-all duration-300 ${
                    model.recommended
                      ? "border-primary/50 bg-primary/[0.01] shadow-[0_0_30px_rgba(128,255,105,0.05)]"
                      : "border-white/10"
                  }`}
                >
                  {model.recommended && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-xs font-mono font-bold tracking-wider uppercase text-black bg-primary px-4 py-1 rounded-full shadow-[0_0_10px_rgba(128,255,105,0.5)]">
                      Highly Popular
                    </span>
                  )}

                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-medium text-white">{model.name}</h3>
                      <p className="text-sm text-white/50 mt-1 font-light">{model.description}</p>
                    </div>

                    <div className="flex items-baseline gap-1 text-white">
                      <span className="text-4xl md:text-5xl font-mono font-medium text-primary">
                        {model.price}
                      </span>
                      <span className="text-white/40 text-sm font-light">/{model.period}</span>
                    </div>

                    <ul className="space-y-3 pt-6 border-t border-white/5 text-sm">
                      {model.features.map((feat, idx) => (
                        <li key={idx} className="flex items-center gap-3 text-white/70 font-light">
                          <Check className="w-4 h-4 text-primary shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-8">
                    <a
                      href="/contact"
                      className={`block w-full py-3 text-center font-semibold text-sm rounded-xl transition-all duration-300 ${
                        model.recommended
                          ? "bg-primary text-black hover:bg-primary/95 hover:shadow-[0_0_20px_rgba(128,255,105,0.3)]"
                          : "bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20"
                      }`}
                    >
                      Choose Engagement
                    </a>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-[800px] mx-auto">
          <div className="text-center space-y-4 mb-12">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 text-primary">
              <HelpCircle className="w-5 h-5" />
            </div>
            <h2 className="text-3xl md:text-4xl font-light text-white">Common Inquiries</h2>
            <p className="text-white/60 text-sm md:text-base font-light">
              Clear, transparent answers to questions regarding my operations and delivery processes.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <FadeIn key={index} delay={100 + index * 50}>
                  <div className="bg-white/[0.02] border border-white/10 rounded-2xl overflow-hidden transition-all duration-300">
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full flex items-center justify-between p-6 text-left text-white hover:text-primary transition-colors cursor-pointer"
                    >
                      <span className="font-medium text-base md:text-lg">{faq.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-white/50 transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-primary" : ""
                        }`}
                      />
                    </button>
                    <div
                      className={`transition-all duration-300 ease-in-out overflow-hidden ${
                        isOpen ? "max-h-60 border-t border-white/5" : "max-h-0"
                      }`}
                    >
                      <p className="p-6 text-sm md:text-base text-white/60 leading-relaxed font-light bg-white/[0.005]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
