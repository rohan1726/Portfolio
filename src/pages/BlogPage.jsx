import React, { useState } from "react";
import { BookOpen, Calendar, Clock, ArrowRight, X, Heart, Share2, CornerDownRight } from "lucide-react";
import FadeIn from "../components/animation/FadeIn";
import RadialGradientBackground from "../components/backgrounds/RadialGradientBackground";

const blogPosts = [
  {
    id: 1,
    title: "Supercharging React Canvas Animations at 60FPS",
    summary: "How to avoid heavy React state triggers inside high-speed requestAnimationFrame cycles by writing optimized mathematical physics directly to local canvas buffers.",
    date: "June 15, 2026",
    readTime: "6 min read",
    tags: ["React", "Performance", "Canvas"],
    content: `
      <p class="mb-4">Creating interactive 3D particle systems or grid backgrounds in React is a great way to engage visitors, but integrating them directly with React state leads to continuous rendering cycles and stuttering scroll animations.</p>
      <p class="mb-6">To maintain a consistent 60fps refresh rate, we must separate the visual rendering loops from the React virtual DOM lifecycles. This guide details how to leverage local canvas reference nodes and vanilla browser animation frames.</p>
      
      <h3 class="text-xl font-medium text-white mb-3">The Problem: React State Overhead</h3>
      <p class="mb-4">Updating an array of particle positions using React state triggers thousands of diffing operations per second. The browser main thread quickly gets blocked, causing framerate drops.</p>
      
      <h3 class="text-xl font-medium text-white mb-3">The Solution: Canvas Refs</h3>
      <p class="mb-4">Instead of hooks, keep coordinate states inside a simple mutable class or standard array variable, updating them in a continuous requestAnimationFrame loop targeting an HTML5 Canvas node:</p>

      <pre class="bg-black/60 border border-white/10 p-5 rounded-xl font-mono text-sm text-primary overflow-x-auto mb-6">
// In your component:
const canvasRef = useRef(null);

useEffect(() => {
  const canvas = canvasRef.current;
  const ctx = canvas.getContext('2d');
  let frameId;

  // Track coordinates in ref variables, NOT state
  const particles = Array.from({ length: 50 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 2,
    vy: (Math.random() - 0.5) * 2
  }));

  const tick = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#80ff69";

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;

      // Draw particle
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
      ctx.fill();
    });

    frameId = requestAnimationFrame(tick);
  };

  tick();
  return () => cancelAnimationFrame(frameId);
}, []);
      </pre>

      <h3 class="text-xl font-medium text-white mb-3">Key Takeaways</h3>
      <ul class="list-disc pl-6 space-y-2 mb-4 text-white/70">
        <li>Maintain all dynamic physics values in clean JS variables rather than component hook states.</li>
        <li>Remember to bind a window resize handler to update canvas buffer scale sizes.</li>
        <li>Clean up and terminate animation frames when the parent component unmounts.</li>
      </ul>
    `
  },
  {
    id: 2,
    title: "Styling Redesigns in Tailwind CSS v4.0",
    summary: "A deep dive into Tailwind CSS v4's new engine, the deprecation of config files, the transition to CSS-first styling, and configuring custom themes.",
    date: "May 28, 2026",
    readTime: "4 min read",
    tags: ["Tailwind", "CSS", "Frontend"],
    content: `
      <p class="mb-4">Tailwind CSS v4.0 is built on a brand new Rust compiler engine, making build times up to 10x faster. However, the most significant shift is how developers configure design variables.</p>
      <p class="mb-6">The standard <code>tailwind.config.js</code> file has been completely replaced by a CSS-first layout. Custom theme extensions are now defined directly inside stylesheet files using custom <code>@theme</code> blocks.</p>

      <h3 class="text-xl font-medium text-white mb-3">Transitioning to CSS-First Configurations</h3>
      <p class="mb-4">Instead of writing JavaScript configurations, v4 uses standard CSS declarations. Simply import tailwind and use the theme tag:</p>

      <pre class="bg-black/60 border border-white/10 p-5 rounded-xl font-mono text-sm text-primary overflow-x-auto mb-6">
/* index.css */
@import "tailwindcss";

@theme {
  --font-display: "Urbanist", sans-serif;
  --color-primary: #80ff69;
  --color-secondary: #0a0a0a;
}
      </pre>

      <h3 class="text-xl font-medium text-white mb-3">Why This Approach is Superior</h3>
      <p class="mb-4">By shifting configurations to raw CSS properties, the compiler can map design tokens directly to native CSS variables. This speeds up build pipelines, matches standard stylesheet paradigms, and enables instant runtime access to styling tokens via vanilla Javascript.</p>
    `
  },
  {
    id: 3,
    title: "Securing REST APIs: Best Token-Based Auth Practices",
    summary: "Why you should never store user web tokens inside local browser storage, and how to structure secure HttpOnly cookies alongside rotating authorization cycles.",
    date: "April 10, 2026",
    readTime: "8 min read",
    tags: ["Node.js", "Security", "Backend"],
    content: `
      <p class="mb-4">Frontend developers frequently choose <code>localStorage</code> to store JSON Web Tokens (JWT) due to simple read/write access. However, this leaves tokens exposed to Cross-Site Scripting (XSS) scripts.</p>
      <p class="mb-6">If an attacker successfully runs a third-party script on your site (e.g. from an unverified package or compromised CDN), they can read the active storage instantly and hijack sessions.</p>

      <h3 class="text-xl font-medium text-white mb-3">The Secure Alternative: HttpOnly Cookies</h3>
      <p class="mb-4">The secure approach stores tokens inside browser cookies flagged with <code>HttpOnly</code> and <code>Secure</code>. This blocks access from any client-side JavaScript execution:</p>

      <pre class="bg-black/60 border border-white/10 p-5 rounded-xl font-mono text-sm text-primary overflow-x-auto mb-6">
// Express login route:
res.cookie('token', token, {
  httpOnly: true, // Prevents Javascript client-side read
  secure: process.env.NODE_ENV === 'production', // Transmits on HTTPS only
  sameSite: 'strict', // Blocks CSRF requests
  maxAge: 3600000 // Expire in 1 hour
});
      </pre>

      <h3 class="text-xl font-medium text-white mb-3">Implementing Short-Lived Access Tokens</h3>
      <p class="mb-4">To further limit exposure, combine short-lived memory access tokens with persistent refresh tokens in HTTP cookies. This ensures credentials rotate frequently and unauthorized sessions can be terminated dynamically.</p>
    `
  }
];

const BlogPage = () => {
  const [selectedPost, setSelectedPost] = useState(null);

  const openPost = (post) => {
    setSelectedPost(post);
  };

  const closePost = () => {
    setSelectedPost(null);
  };

  return (
    <div className="relative min-h-screen pt-32 pb-24 bg-black overflow-hidden">
      <RadialGradientBackground variant="hero" />

      <div className="relative z-10 max-w-[1000px] mx-auto px-6">
        {/* Page Header */}
        <div className="space-y-4 mb-16 text-center">
          <FadeIn delay={100}>
            <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-xs md:text-sm font-semibold tracking-wider uppercase">
              <BookOpen className="w-4 h-4" />
              <span>Technical Blog</span>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <h1 className="text-4xl md:text-5xl font-light text-white tracking-tight leading-tight">
              Insights & <span className="text-primary font-medium">Articles</span>
            </h1>
          </FadeIn>
          
          <FadeIn delay={300}>
            <p className="text-white/50 text-sm md:text-base max-w-lg mx-auto font-light">
              Tutorials, updates, and documentation explaining modern frontend and backend development principles.
            </p>
          </FadeIn>
        </div>

        {/* Blog Post List */}
        <div className="space-y-8">
          {blogPosts.map((post, index) => (
            <FadeIn key={post.id} delay={150 + index * 100}>
              <div 
                onClick={() => openPost(post)}
                className="bg-white/[0.02] border border-white/10 hover:border-primary/30 hover:bg-white/[0.04] rounded-2xl p-6 md:p-8 transition-all duration-300 group cursor-pointer flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
              >
                <div className="space-y-4 max-w-2xl text-left">
                  {/* Meta items */}
                  <div className="flex items-center gap-4 text-xs font-mono text-white/40">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  {/* Title & summary */}
                  <div className="space-y-2">
                    <h3 className="text-xl md:text-2xl font-medium text-white group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm md:text-base text-white/60 leading-relaxed font-light line-clamp-2">
                      {post.summary}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-white/5 border border-white/10 text-white/50 px-2.5 py-0.5 rounded-md"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Arrow CTA */}
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-white/5 border border-white/10 group-hover:border-primary/30 group-hover:bg-primary/10 text-white/60 group-hover:text-primary transition-all shrink-0">
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* Full Post Reader Overlay */}
      {selectedPost && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-[800px] max-h-[90vh] overflow-y-auto bg-black/90 border border-white/15 rounded-3xl p-6 md:p-10 space-y-6 shadow-[0_0_50px_rgba(128,255,105,0.1)] custom-scrollbar text-left">
            {/* Close Button */}
            <button
              onClick={closePost}
              className="absolute right-4 md:right-8 top-4 md:top-8 p-2 rounded-xl bg-white/5 border border-white/10 text-white/60 hover:text-white hover:border-white/20 transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Post Meta */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-white/40">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {selectedPost.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {selectedPost.readTime}
                </span>
                <div className="flex items-center gap-1">
                  {selectedPost.tags.map((tag, idx) => (
                    <span key={idx} className="text-primary font-light">#{tag}</span>
                  ))}
                </div>
              </div>

              <h1 className="text-2xl md:text-3.5xl font-normal text-white leading-tight">
                {selectedPost.title}
              </h1>
            </div>

            {/* Post Content */}
            <div 
              className="text-white/80 leading-relaxed font-light text-base md:text-lg pt-6 border-t border-white/10"
              dangerouslySetInnerHTML={{ __html: selectedPost.content }}
            />

            {/* Post Footer */}
            <div className="flex items-center justify-between pt-8 border-t border-white/10 text-white/40 text-sm font-mono">
              <div className="flex items-center gap-4">
                <button className="flex items-center gap-1.5 hover:text-primary transition-colors">
                  <Heart className="w-4 h-4" />
                  <span>Like</span>
                </button>
                <button className="flex items-center gap-1.5 hover:text-primary transition-colors">
                  <Share2 className="w-4 h-4" />
                  <span>Share</span>
                </button>
              </div>
              <span>Written by Rohan</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BlogPage;
