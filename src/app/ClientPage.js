"use client";

import { useState, useEffect, useRef } from "react";

export default function ClientPage({ initialProfile, initialSkills, initialProjects, initialQualifications }) {
  const [profile, setProfile] = useState(initialProfile);
  const [skills, setSkills] = useState(initialSkills);
  const [projects, setProjects] = useState(initialProjects);
  const [qualifications, setQualifications] = useState(initialQualifications);

  // Dhaka Live Clock State
  const [dhakaTime, setDhakaTime] = useState("");

  // Skill category filter state
  const [activeSkillTab, setActiveSkillTab] = useState("All");
  const skillCategories = ["All", "Frontend", "Backend", "Others"];

  // Contact form state
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitStatus, setSubmitStatus] = useState({ loading: false, success: null, error: null });

  // Cursor glow element ref
  const glowRef = useRef(null);

  // Track cursor movement for ambient flashlight glow
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  // Dhaka Live Clock Effect
  useEffect(() => {
    const updateDhakaTime = () => {
      const now = new Date();
      const options = {
        timeZone: "Asia/Dhaka",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      };
      const formatter = new Intl.DateTimeFormat("en-US", options);
      setDhakaTime(formatter.format(now));
    };
    updateDhakaTime();
    const interval = setInterval(updateDhakaTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Handle message submit
  const handleMessageSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setSubmitStatus({ loading: false, success: false, error: "Please fill in all fields." });
      return;
    }

    setSubmitStatus({ loading: true, success: null, error: null });

    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        setSubmitStatus({ loading: false, success: true, error: null });
        setFormData({ name: "", email: "", message: "" });
        // Clear message after 5 seconds
        setTimeout(() => setSubmitStatus({ loading: false, success: null, error: null }), 5000);
      } else {
        setSubmitStatus({ loading: false, success: false, error: data.error || "Failed to send message." });
      }
    } catch (err) {
      setSubmitStatus({ loading: false, success: false, error: "Network error. Please try again later." });
    }
  };

  // Smooth scroll
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Helper for skill icons matching B-13
  const getSkillIcon = (skillName) => {
    const name = skillName.toLowerCase();
    if (name.includes("html")) return { 
      char: "5", bg: "bg-orange-600", text: "HTML5", 
      hover: "hover:border-orange-500/40 hover:shadow-[0_10px_30px_rgba(249,115,22,0.12)] hover:bg-orange-500/[0.02]", 
      bar: "from-orange-600 to-orange-400" 
    };
    if (name.includes("css")) return { 
      char: "3", bg: "bg-blue-600", text: "CSS3", 
      hover: "hover:border-blue-500/40 hover:shadow-[0_10px_30px_rgba(59,130,246,0.12)] hover:bg-blue-500/[0.02]", 
      bar: "from-blue-600 to-blue-400" 
    };
    if (name.includes("tailwind")) return { 
      char: "⚡", bg: "bg-cyan-500", text: "Tailwind", 
      hover: "hover:border-cyan-400/40 hover:shadow-[0_10px_30px_rgba(34,211,238,0.12)] hover:bg-cyan-500/[0.02]", 
      bar: "from-cyan-500 to-cyan-300" 
    };
    if (name.includes("javascript") || name.includes("js")) {
      if (name.includes("next")) return { 
        char: "N", bg: "bg-black border border-white/25", text: "NextJS", 
        hover: "hover:border-white/30 hover:shadow-[0_10px_30px_rgba(255,255,255,0.06)] hover:bg-white/[0.02]", 
        bar: "from-white/60 to-white/90" 
      };
      if (name.includes("node")) return { 
        char: "Node", bg: "bg-green-600", text: "NodeJS", 
        hover: "hover:border-green-500/40 hover:shadow-[0_10px_30px_rgba(34,197,94,0.12)] hover:bg-green-500/[0.02]", 
        bar: "from-green-600 to-green-400" 
      };
      if (name.includes("express")) return { 
        char: "ex", bg: "bg-gray-700", text: "ExpressJS", 
        hover: "hover:border-zinc-500/40 hover:shadow-[0_10px_30px_rgba(115,115,115,0.12)] hover:bg-zinc-700/[0.02]", 
        bar: "from-zinc-500 to-zinc-300" 
      };
      return { 
        char: "JS", bg: "bg-yellow-500 text-black", text: "JavaScript", 
        hover: "hover:border-yellow-500/40 hover:shadow-[0_10px_30px_rgba(234,179,8,0.12)] hover:bg-yellow-500/[0.02]", 
        bar: "from-yellow-500 to-yellow-300" 
      };
    }
    if (name.includes("react")) return { 
      char: "⚛️", bg: "bg-sky-500", text: "React", 
      hover: "hover:border-sky-400/40 hover:shadow-[0_10px_30px_rgba(56,189,248,0.12)] hover:bg-sky-500/[0.02]", 
      bar: "from-sky-500 to-sky-300" 
    };
    if (name.includes("hero")) return { 
      char: "H", bg: "bg-indigo-600", text: "Hero UI", 
      hover: "hover:border-indigo-500/40 hover:shadow-[0_10px_30px_rgba(99,102,241,0.12)] hover:bg-indigo-600/[0.02]", 
      bar: "from-indigo-600 to-indigo-400" 
    };
    if (name.includes("auth")) return { 
      char: "🔒", bg: "bg-red-500", text: "BetterAuth", 
      hover: "hover:border-red-500/40 hover:shadow-[0_10px_30px_rgba(239,68,68,0.12)] hover:bg-red-500/[0.02]", 
      bar: "from-red-600 to-red-400" 
    };
    if (name.includes("mongo")) return { 
      char: "🍃", bg: "bg-emerald-600", text: "MongoDB", 
      hover: "hover:border-emerald-500/40 hover:shadow-[0_10px_30px_rgba(16,185,129,0.12)] hover:bg-emerald-500/[0.02]", 
      bar: "from-emerald-600 to-emerald-400" 
    };
    if (name.includes("api")) return { 
      char: "API", bg: "bg-pink-600", text: "API Integration", 
      hover: "hover:border-pink-500/40 hover:shadow-[0_10px_30px_rgba(236,72,153,0.12)] hover:bg-pink-500/[0.02]", 
      bar: "from-pink-600 to-pink-400" 
    };
    if (name.includes("stripe") || name.includes("payment")) return { 
      char: "$", bg: "bg-purple-600", text: "Stripe", 
      hover: "hover:border-purple-500/40 hover:shadow-[0_10px_30px_rgba(168,85,247,0.12)] hover:bg-purple-500/[0.02]", 
      bar: "from-purple-600 to-purple-400" 
    };
    if (name.includes("role") || name.includes("rbac") || name.includes("control")) return { 
      char: "🛡️", bg: "bg-slate-700", text: "RBAC", 
      hover: "hover:border-slate-500/40 hover:shadow-[0_10px_30px_rgba(100,116,139,0.12)] hover:bg-slate-500/[0.02]", 
      bar: "from-slate-500 to-slate-400" 
    };
    if (name.includes("vibe")) return { 
      char: "🤖", bg: "bg-blue-500 animate-pulse", text: "Vibe Coding", 
      hover: "hover:border-blue-400/40 hover:shadow-[0_10px_30px_rgba(59,130,246,0.15)] hover:bg-blue-500/[0.02]", 
      bar: "from-blue-500 to-cyan-400 animate-pulse" 
    };
    return { 
      char: "🛠️", bg: "bg-primary-container text-surface", text: skillName, 
      hover: "hover:border-primary-container/40 hover:shadow-[0_10px_30px_rgba(0,240,255,0.12)] hover:bg-primary-container/[0.02]", 
      bar: "from-primary-container to-surface-tint" 
    };
  };

  return (
    <div className="min-h-screen bg-background text-on-background relative blueprint-bg overflow-hidden">
      
      {/* Interactive Cursor Ambient Glow (Desktop Only) */}
      <div 
        ref={glowRef} 
        className="pointer-events-none fixed top-0 left-0 w-[550px] h-[550px] rounded-full bg-[radial-gradient(circle,_rgba(0,240,255,0.06)_0%,_rgba(112,0,255,0.015)_60%,_transparent_100%)] blur-[50px] -translate-x-1/2 -translate-y-1/2 z-0 hidden md:block" 
        style={{ willChange: "transform" }}
      />
      
      {/* Top Navbar */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[92%] max-w-7xl rounded-full bg-surface/75 backdrop-blur-xl border border-white/10 shadow-[0_0_30px_rgba(0,240,255,0.12)] z-50 flex justify-between items-center px-6 md:px-8 py-3">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection("home")}>
          <div className="w-8 h-8 rounded-full bg-primary-container overflow-hidden border border-white/10">
            {profile.avatar ? (
              <img className="w-full h-full object-cover" alt={profile.name} src={profile.avatar} />
            ) : (
              <div className="w-full h-full bg-primary-container flex items-center justify-center text-surface font-bold text-sm">
                {profile.name.charAt(0)}
              </div>
            )}
          </div>
          <span className="font-display font-bold text-lg md:text-xl text-primary tracking-tight">{profile.name}</span>
        </div>
        <div className="hidden md:flex gap-6 items-center">
          <button onClick={() => scrollToSection("about")} className="text-on-surface-variant hover:text-primary transition-all text-sm font-medium">About</button>
          <button onClick={() => scrollToSection("tech-stack")} className="text-on-surface-variant hover:text-primary transition-all text-sm font-medium">Skills</button>
          <button onClick={() => scrollToSection("qualifications")} className="text-on-surface-variant hover:text-primary transition-all text-sm font-medium">Qualifications</button>
          <button onClick={() => scrollToSection("projects")} className="text-on-surface-variant hover:text-primary transition-all text-sm font-medium">Works</button>
        </div>
        <button 
          onClick={() => scrollToSection("contact")}
          className="flex items-center gap-2 font-display text-xs font-semibold text-primary hover:bg-white/5 transition-all px-4 py-2 rounded-full border border-primary/20"
        >
          Say Hello
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-28 pb-16 px-6 overflow-hidden" id="home">
        {/* Ambient Glows */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-container/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary-container/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center gap-12 z-10">
          
          {/* Left Hero */}
          <div className="flex-1 text-center md:text-left space-y-6">
            <div className="inline-block px-4 py-1.5 rounded-full glass-card border border-primary/20">
              <span className="font-display text-[10px] font-bold text-primary tracking-widest uppercase animate-pulse-subtle">
                🟢 Available for projects
              </span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-extrabold text-on-surface leading-tight">
              Hey, I'm <br />
              <span className="text-primary-container bg-gradient-to-r from-primary-container to-surface-tint bg-clip-text text-transparent">
                {profile.name} 👋
              </span>
            </h1>
            <p className="font-display text-lg md:text-xl text-on-surface-variant max-w-lg leading-relaxed">
              {profile.bio}
            </p>

            {/* Interactive VS Code Style Status Terminal */}
            <div className="glass-card rounded-2xl border border-white/5 overflow-hidden text-left font-mono text-[11px] w-full max-w-lg shadow-2xl relative group my-6">
              <div className="bg-zinc-950 px-4 py-2 flex items-center justify-between border-b border-white/5 select-none">
                <div className="flex gap-1.5 items-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                </div>
                <div className="flex items-center gap-1.5 text-zinc-500 text-[9px] font-sans">
                  <span className="material-symbols-outlined text-[10px]">javascript</span>
                  <span>developer.json</span>
                </div>
              </div>
              <div className="p-4 space-y-1 text-zinc-300 bg-zinc-900/40">
                <div>
                  <span className="text-zinc-500 font-bold">1</span>&nbsp;&nbsp;<span className="text-pink-400">const</span> <span className="text-blue-400">developer</span> = &#123;
                </div>
                <div>
                  <span className="text-zinc-500 font-bold">2</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-zinc-400">name:</span> <span className="text-emerald-400">"{profile.name}"</span>,
                </div>
                <div>
                  <span className="text-zinc-500 font-bold">3</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-zinc-400">role:</span> <span className="text-emerald-400">"Frontend Web Developer"</span>,
                </div>
                <div>
                  <span className="text-zinc-500 font-bold">4</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-zinc-400">coreStack:</span> <span className="text-yellow-300">[</span><span className="text-emerald-400">"React"</span>, <span className="text-emerald-400">"Next.js"</span>, <span className="text-emerald-400">"MongoDB"</span><span className="text-yellow-300">]</span>,
                </div>
                <div>
                  <span className="text-zinc-500 font-bold">5</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-zinc-400">status:</span> <span className="text-emerald-400">"🟢 Open for Opportunities"</span>,
                </div>
                <div>
                  <span className="text-zinc-500 font-bold">6</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-zinc-400">experience:</span> <span className="text-purple-400">{profile.experienceYears}</span>
                </div>
                <div>
                  <span className="text-zinc-500 font-bold">7</span>&nbsp;&nbsp;&#125;;
                </div>
              </div>
            </div>

            <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-2">
              <button 
                onClick={() => scrollToSection("contact")}
                className="bg-primary-container text-surface px-8 py-4 rounded-full font-display text-xs font-bold transition-all hover:scale-105 hover:shadow-[0_0_25px_rgba(0,240,255,0.4)] flex items-center gap-2"
              >
                Say Hello <span className="material-symbols-outlined text-[18px]">send</span>
              </button>
              
              <div className="flex gap-4 items-center">
                {profile.githubUrl && (
                  <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="w-12 h-12 flex items-center justify-center rounded-full glass-card text-on-surface hover:text-primary transition-all hover:scale-110">
                    <span className="material-symbols-outlined">link</span>
                  </a>
                )}
                {profile.linkedinUrl && (
                  <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="w-12 h-12 flex items-center justify-center rounded-full glass-card text-on-surface hover:text-primary transition-all hover:scale-110">
                    <span className="material-symbols-outlined">language</span>
                  </a>
                )}
                <a href="/admin" className="w-12 h-12 flex items-center justify-center rounded-full glass-card text-on-surface hover:text-primary transition-all hover:scale-110" title="Admin Panel">
                  <span className="material-symbols-outlined">terminal</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Hero (Bento Stats & Image) */}
          <div className="flex-1 relative w-full max-w-md aspect-square mt-8 md:mt-0 flex items-center justify-center">
            
            {/* Main Portrait with Glow */}
            <div className="relative w-[85%] aspect-square rounded-[40px] glass-card overflow-hidden neon-glow rotate-3 hover:rotate-0 hover:scale-[1.02] transition-all duration-500">
              {profile.avatar ? (
                <img 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" 
                  alt={profile.name} 
                  src={profile.avatar} 
                />
              ) : (
                <div className="w-full h-full bg-surface-container flex items-center justify-center text-primary font-bold text-4xl">
                  {profile.name}
                </div>
              )}
            </div>

            {/* Floating Stats */}
            <div className="absolute -top-4 -right-4 glass-card p-4 rounded-2xl shadow-xl animate-pulse-subtle border border-white/10">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary-container text-2xl">speed</span>
                <div>
                  <p className="font-display text-xs font-bold text-primary">{profile.problemSolvingCount}</p>
                  <p className="text-[9px] text-on-surface-variant uppercase tracking-tighter">Problem Solving</p>
                </div>
              </div>
            </div>

            <div className="absolute top-1/2 -left-8 -translate-y-1/2 glass-card p-4 rounded-2xl shadow-xl border border-white/10">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary-container text-2xl">work_history</span>
                <div>
                  <p className="font-display text-xs font-bold text-primary">{profile.experienceYears}</p>
                  <p className="text-[9px] text-on-surface-variant uppercase tracking-tighter">Experience</p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 right-8 glass-card p-4 rounded-2xl shadow-xl border border-white/10">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary-container text-2xl">check_circle</span>
                <div>
                  <p className="font-display text-xs font-bold text-primary">{profile.projectsDoneCount}</p>
                  <p className="text-[9px] text-on-surface-variant uppercase tracking-tighter">Projects Done</p>
                </div>
              </div>
            </div>
            
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 cursor-pointer" onClick={() => scrollToSection("about")}>
          <span className="font-display text-[9px] uppercase tracking-widest">Scroll Down</span>
          <div className="w-1 h-10 bg-gradient-to-b from-primary/50 to-transparent rounded-full overflow-hidden">
            <div className="w-full h-1/2 bg-primary animate-bounce"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 px-6 bg-surface-container-lowest relative overflow-hidden" id="about">
        {/* Ambient Top Background Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-container/5 via-transparent to-transparent opacity-60 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto space-y-12 relative z-10">
          
          {/* Section Header */}
          <div className="text-center space-y-4 mb-12">
            <span className="font-display text-[10px] font-bold tracking-widest text-primary-container uppercase px-3 py-1 rounded-full bg-primary-container/10 border border-primary-container/20">
              Who I Am
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-on-surface">
              About <span className="text-primary bg-gradient-to-r from-primary to-surface-tint bg-clip-text text-transparent">Me</span>
            </h2>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Box 1: Main Bio (Spans 2 columns on lg) */}
            <div className="lg:col-span-2 glass-card p-8 rounded-3xl border border-white/5 flex flex-col justify-between space-y-6 hover:border-primary-container/20 hover:shadow-[0_10px_30px_rgba(0,240,255,0.04)] hover:scale-[1.005] transition-all duration-300 relative overflow-hidden group">
              {/* Inner ambient glow orb */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-[60px] pointer-events-none"></div>
              
              <div className="space-y-5 relative z-10">
                <h3 className="font-display text-lg font-bold text-on-surface flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary-container p-2 rounded-xl bg-primary-container/10 border border-primary-container/20">person</span> MD Maruf Hasan
                </h3>
                <div className="text-on-surface-variant/90 space-y-4 leading-relaxed text-sm md:text-base">
                  <p>
                    Hi! I'm <span className="text-on-surface font-semibold">MD Maruf Hasan</span>. I am a <span className="text-primary-container font-semibold bg-primary-container/10 border border-primary-container/20 px-2 py-0.5 rounded-lg text-xs md:text-sm">frontend developer</span> based in the digital realm. I specialize in building <span className="text-primary font-semibold bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-lg text-xs md:text-sm">immersive, high-performance web experiences</span> that live at the intersection of modern frontend tools and elegant, user-focused interfaces.
                  </p>
                  <p>
                    As a developer, I am highly motivated, constantly learning, and eager to build <span className="text-secondary font-semibold bg-secondary/10 border border-secondary/20 px-2 py-0.5 rounded-lg text-xs md:text-sm">clean interfaces that make an impact</span>. I love turning complex designs into <span className="text-primary-container font-semibold bg-primary-container/10 border border-primary-container/20 px-2 py-0.5 rounded-lg text-xs md:text-sm">interactive, functional code</span>. Let's work together to build something beautiful!
                  </p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/5 relative z-10">
                <div className="flex flex-wrap gap-2">
                  <span className="px-3.5 py-1 text-[10px] font-bold text-on-surface bg-white/5 rounded-full border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all flex items-center gap-1.5 cursor-default">💻 Frontend</span>
                  <span className="px-3.5 py-1 text-[10px] font-bold text-on-surface bg-white/5 rounded-full border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all flex items-center gap-1.5 cursor-default">⚡ Performance</span>
                  <span className="px-3.5 py-1 text-[10px] font-bold text-on-surface bg-white/5 rounded-full border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all flex items-center gap-1.5 cursor-default">🎨 Responsive Layouts</span>
                </div>
                <div className="font-display text-xl font-bold italic text-primary-container/40 select-none text-right pr-2">
                  Maruf Hasan
                </div>
              </div>
            </div>

            {/* Box 2: Tech Portal / Image (Spans 1 column) */}
            <div className="glass-card p-6 rounded-3xl border border-white/5 flex items-center justify-center relative overflow-hidden group hover:border-primary-container/20 hover:shadow-[0_10px_30px_rgba(0,240,255,0.04)] hover:scale-[1.005] transition-all duration-300 min-h-[300px]">
              {/* Outer Pulsing Glow */}
              <div className="absolute w-56 h-56 bg-primary-container/10 rounded-full blur-[80px] pointer-events-none animate-pulse-subtle"></div>
              
              {/* Rotating Sci-Fi Dashed Ring */}
              <div className="absolute w-[80%] aspect-square rounded-full border border-dashed border-primary-container/30 animate-spin-slow pointer-events-none"></div>
              
              {/* Image Frame */}
              <div className="w-[72%] aspect-square glass-card rounded-full p-3 border border-primary-container/20 relative flex items-center justify-center animate-float shadow-[0_0_30px_rgba(0,240,255,0.1)]">
                <div className="w-full h-full rounded-full overflow-hidden border border-white/10 relative">
                  <img 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
                    alt="MD Maruf Hasan" 
                    src="/avatar.jpg" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-background/30 to-transparent"></div>
                </div>
              </div>
            </div>

            {/* Box 3: Pixel-Perfect Dev (Spans 1 column) */}
            <div className="glass-card p-6 rounded-3xl border border-white/5 hover:border-primary-container/20 hover:shadow-[0_10px_30px_rgba(0,240,255,0.04)] hover:scale-[1.005] transition-all duration-300 flex flex-col justify-between space-y-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl pointer-events-none"></div>
              
              <div className="space-y-3 relative z-10">
                <div className="w-10 h-10 rounded-xl bg-primary-container/10 border border-primary-container/20 flex items-center justify-center text-primary-container">
                  <span className="material-symbols-outlined text-[20px]">integration_instructions</span>
                </div>
                <h4 className="font-display text-sm font-bold text-on-surface">Pixel-Perfect Dev</h4>
                <p className="text-[11px] text-on-surface-variant/80 leading-relaxed">
                  Translating Figma designs into responsive, identical, and clean code. I focus on matching the exact dimensions, spacing, typography, and visual assets of the designer's intent.
                </p>
              </div>
              
              {/* Visual Figma Workspace Split Mock */}
              <div className="bg-black/50 border border-white/5 rounded-2xl overflow-hidden select-none relative z-10">
                {/* Figma Topbar */}
                <div className="bg-zinc-900 px-3 py-1.5 flex items-center justify-between border-b border-white/5 text-[8px] text-zinc-400">
                  <div className="flex gap-2 items-center">
                    <span className="w-2.5 h-2.5 rounded bg-primary-container/20 flex items-center justify-center text-[7px] text-primary-container font-black">F</span>
                    <span>Drafts / Portfolio</span>
                  </div>
                  <span className="text-primary-container font-bold">100%</span>
                </div>
                {/* Figma Workspace Content */}
                <div className="p-3 flex items-center justify-between gap-1.5 bg-[#1e1e1e] relative min-h-[75px]">
                  {/* Left: Design Object */}
                  <div className="flex-1 flex justify-center">
                    <div className="relative border border-cyan-500 bg-cyan-500/10 px-2 py-1.5 rounded-md text-center text-[8px] text-cyan-400 font-mono scale-95">
                      <span className="absolute -top-0.5 -left-0.5 w-1 h-1 bg-white border border-cyan-500"></span>
                      <span className="absolute -top-0.5 -right-0.5 w-1 h-1 bg-white border border-cyan-500"></span>
                      <span className="absolute -bottom-0.5 -left-0.5 w-1 h-1 bg-white border border-cyan-500"></span>
                      <span className="absolute -bottom-0.5 -right-0.5 w-1 h-1 bg-white border border-cyan-500"></span>
                      <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-cyan-500 text-white text-[5px] px-0.5 rounded leading-none">w-full</span>
                      &lt;Card /&gt;
                    </div>
                  </div>
                  
                  {/* Middle Arrow */}
                  <span className="material-symbols-outlined text-primary-container text-xs animate-pulse">double_arrow</span>
                  
                  {/* Right: Code Block */}
                  <div className="flex-1 font-mono text-[7px] text-emerald-400 bg-black/40 p-1.5 rounded border border-white/5">
                    <p className="text-purple-400">const <span className="text-cyan-400">Card</span> = () =&gt; (</p>
                    <p className="pl-1 text-zinc-400">&lt;<span className="text-blue-400">div</span> className=<span className="text-yellow-300">"w-full..."</span> /&gt;</p>
                    <p className="text-purple-400">)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Box 4: Modern Web Stack (Spans 1 column) */}
            <div className="glass-card p-6 rounded-3xl border border-white/5 hover:border-primary-container/20 hover:shadow-[0_10px_30px_rgba(0,240,255,0.04)] hover:scale-[1.005] transition-all duration-300 flex flex-col justify-between space-y-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl pointer-events-none"></div>
              
              <div className="space-y-3 relative z-10">
                <div className="w-10 h-10 rounded-xl bg-primary-container/10 border border-primary-container/20 flex items-center justify-center text-primary-container">
                  <span className="material-symbols-outlined text-[20px]">code</span>
                </div>
                <h4 className="font-display text-sm font-bold text-on-surface">Modern Web Stack</h4>
                <p className="text-[11px] text-on-surface-variant/80 leading-relaxed">
                  Developing robust applications using React, Next.js, and MongoDB. I focus on writing fast API routes, server component rendering, and clean schema architectures.
                </p>
              </div>
              
              {/* Premium Technology squirrel cards with custom hover glows */}
              <div className="grid grid-cols-3 gap-2 relative z-10 text-[9px]">
                <div className="bg-black/30 border border-white/5 hover:border-white/20 hover:shadow-[0_0_12px_rgba(255,255,255,0.07)] hover:-translate-y-0.5 transition-all duration-300 rounded-xl p-2.5 flex flex-col items-center justify-center gap-1 cursor-default">
                  <div className="w-5 h-5 rounded-md bg-white/5 flex items-center justify-center font-bold text-[10px] text-white">N</div>
                  <span className="font-bold text-[8px] text-on-surface-variant">NextJS</span>
                </div>
                <div className="bg-black/30 border border-white/5 hover:border-sky-500/20 hover:shadow-[0_0_12px_rgba(14,165,233,0.12)] hover:-translate-y-0.5 transition-all duration-300 rounded-xl p-2.5 flex flex-col items-center justify-center gap-1 cursor-default">
                  <div className="w-5 h-5 rounded-md bg-sky-500/10 text-sky-400 flex items-center justify-center font-bold text-[10px]">⚛️</div>
                  <span className="font-bold text-[8px] text-on-surface-variant">React</span>
                </div>
                <div className="bg-black/30 border border-white/5 hover:border-emerald-500/20 hover:shadow-[0_0_12px_rgba(16,185,129,0.12)] hover:-translate-y-0.5 transition-all duration-300 rounded-xl p-2.5 flex flex-col items-center justify-center gap-1 cursor-default">
                  <div className="w-5 h-5 rounded-md bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-[10px]">🍃</div>
                  <span className="font-bold text-[8px] text-on-surface-variant">MongoDB</span>
                </div>
                <div className="bg-black/30 border border-white/5 hover:border-green-500/20 hover:shadow-[0_0_12px_rgba(34,197,94,0.12)] hover:-translate-y-0.5 transition-all duration-300 rounded-xl p-2.5 flex flex-col items-center justify-center gap-1 cursor-default">
                  <div className="w-5 h-5 rounded-md bg-green-500/10 text-green-400 flex items-center justify-center font-bold text-[10px]">Node</div>
                  <span className="font-bold text-[8px] text-on-surface-variant">NodeJS</span>
                </div>
                <div className="bg-black/30 border border-white/5 hover:border-cyan-500/20 hover:shadow-[0_0_12px_rgba(6,182,212,0.12)] hover:-translate-y-0.5 transition-all duration-300 rounded-xl p-2.5 flex flex-col items-center justify-center gap-1 cursor-default">
                  <div className="w-5 h-5 rounded-md bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold text-[10px]">⚡</div>
                  <span className="font-bold text-[8px] text-on-surface-variant">Tailwind</span>
                </div>
                <div className="bg-black/30 border border-white/5 hover:border-purple-500/20 hover:shadow-[0_0_12px_rgba(168,85,247,0.12)] hover:-translate-y-0.5 transition-all duration-300 rounded-xl p-2.5 flex flex-col items-center justify-center gap-1 cursor-default">
                  <div className="w-5 h-5 rounded-md bg-purple-500/10 text-purple-400 flex items-center justify-center font-bold text-[10px]">$</div>
                  <span className="font-bold text-[8px] text-on-surface-variant">Stripe</span>
                </div>
              </div>
            </div>

            {/* Box 5: Location & Availability (Spans 1 column) */}
            <div className="glass-card p-6 rounded-3xl border border-white/5 hover:border-primary-container/20 hover:shadow-[0_10px_30px_rgba(0,240,255,0.04)] hover:scale-[1.005] transition-all duration-300 flex flex-col justify-between space-y-4 relative overflow-hidden">
              {/* Grid map overlay styling */}
              <div className="absolute inset-0 opacity-[0.08] bg-[linear-gradient(to_right,#00f0ff_1px,transparent_1px),linear-gradient(to_bottom,#00f0ff_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none"></div>
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl pointer-events-none"></div>
              
              <div className="space-y-3 relative z-10">
                <div className="w-10 h-10 rounded-xl bg-primary-container/10 border border-primary-container/20 flex items-center justify-center text-primary-container">
                  <span className="material-symbols-outlined text-[20px]">near_me</span>
                </div>
                <h4 className="font-display text-sm font-bold text-on-surface">Location & Status</h4>
                <p className="text-[11px] text-on-surface-variant/80 leading-relaxed">
                  Currently coding based in **Dhaka, Bangladesh 🇧🇩** and open to worldwide opportunities. Available for full-time remote roles or contract work.
                </p>
              </div>
              
              {/* Dynamic Weather & Time Widget */}
              <div className="flex justify-between items-center bg-black/40 border border-white/5 rounded-xl p-3.5 select-none text-xs relative z-10 overflow-hidden">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-primary/5 border border-primary/20 flex items-center justify-center radar-sweep-indicator">
                    <span className="material-symbols-outlined text-primary text-sm animate-pulse-subtle">partly_cloudy_day</span>
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-[10px] text-on-surface">Dhaka, BD</p>
                    <p className="text-[8px] text-on-surface-variant/80 leading-none mt-1">28°C • Cloud/Vibe</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1.5 justify-end">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    <p className="font-mono font-bold text-primary-container text-xs leading-none tracking-wider">{dhakaTime || "00:00:00 AM"}</p>
                  </div>
                  <p className="text-[7px] text-on-surface-variant/75 uppercase tracking-wider mt-1.5">Local Time (GMT+6)</p>
                </div>
              </div>
              
              <div className="space-y-2 relative z-10 pt-2.5 border-t border-white/5">
                <div className="flex items-center gap-3">
                  <span className="relative flex h-2.5 w-2.5 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                  <span className="text-[10px] font-display font-bold text-on-surface uppercase tracking-wider">Available for work</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Tech Stack & Skills Section */}
      <section className="py-24 px-6 relative" id="tech-stack">
        <div className="max-w-7xl mx-auto space-y-16">
          
          {/* Centered Header */}
          <div className="text-center space-y-4">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-on-surface">
              My <span className="text-primary bg-gradient-to-r from-primary to-surface-tint bg-clip-text text-transparent">Tech Stack</span>
            </h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto leading-relaxed text-sm md:text-base">
              These are the cutting-edge frameworks, tools, and libraries I use to build dynamic and functional web experiences.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {skillCategories.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveSkillTab(tab)}
                className={`px-5 py-2 rounded-full font-display text-xs font-semibold border transition-all duration-300 cursor-pointer ${
                  activeSkillTab === tab
                    ? "bg-primary-container text-surface border-primary-container shadow-[0_0_20px_rgba(0,240,255,0.3)] scale-105"
                    : "bg-white/5 text-on-surface-variant border-white/10 hover:border-primary-container/30 hover:text-on-surface"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {skills.filter(skill => {
              if (activeSkillTab === "All") return true;
              const cat = (skill.category || "Frontend").toLowerCase();
              if (activeSkillTab === "Frontend") return cat === "frontend";
              if (activeSkillTab === "Backend") return cat === "backend";
              if (activeSkillTab === "Others") return cat !== "frontend" && cat !== "backend";
              return true;
            }).length === 0 ? (
              <p className="text-center text-xs text-on-surface-variant py-12 col-span-full">No skills found in this category.</p>
            ) : (
              skills.filter(skill => {
                if (activeSkillTab === "All") return true;
                const cat = (skill.category || "Frontend").toLowerCase();
                if (activeSkillTab === "Frontend") return cat === "frontend";
                if (activeSkillTab === "Backend") return cat === "backend";
                if (activeSkillTab === "Others") return cat !== "frontend" && cat !== "backend";
                return true;
              }).map((skill, index) => {
                const info = getSkillIcon(skill.name);
                return (
                  <div 
                    key={skill._id || index} 
                    className={`glass-card p-5 rounded-2xl border border-white/5 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group ${info.hover}`}
                  >
                    <div className="flex items-center gap-4 mb-4">
                      {/* Skill Icon */}
                      <div className={`w-10 h-10 rounded-xl ${info.bg} flex items-center justify-center font-bold text-sm text-white shadow-md overflow-hidden shrink-0 border border-white/10 group-hover:scale-105 transition-transform duration-300`}>
                        {info.char}
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-display text-sm font-bold text-on-surface truncate group-hover:text-primary transition-colors" title={skill.name}>
                          {skill.name}
                        </h4>
                        <p className="text-[8px] text-on-surface-variant/60 uppercase tracking-widest font-semibold mt-0.5">
                          {skill.category || "Frontend"}
                        </p>
                      </div>
                    </div>

                    {/* Progress Indicator */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-on-surface-variant/60 text-[9px]">Proficiency</span>
                        <span className="font-mono font-bold text-primary-container text-[11px]">{skill.proficiency}%</span>
                      </div>
                      <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                        <div 
                          className={`bg-gradient-to-r ${info.bar} h-full rounded-full transition-all duration-1000 group-hover:brightness-125`}
                          style={{ width: `${skill.proficiency}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

        </div>
      </section>

      {/* Qualification Section */}
      <section className="py-24 px-6 bg-surface-container-low" id="qualifications">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          <div className="lg:col-span-1 space-y-4">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-on-surface">
              Qualification
            </h2>
            <p className="text-on-surface-variant leading-relaxed text-sm md:text-base">
              My educational milestones and development experiences along my journey.
            </p>
          </div>

          <div className="lg:col-span-2 space-y-8 relative">
            {/* Vertical Line */}
            <div className="absolute left-0 md:left-8 top-4 bottom-4 w-px bg-white/10"></div>
            
            {qualifications.length === 0 ? (
              <p className="text-center text-xs text-on-surface-variant py-6">No credentials listed yet.</p>
            ) : (
              qualifications.map((item, index) => (
                <div key={item._id || index} className="relative pl-6 md:pl-20 group">
                  {/* Dot */}
                  <div className="absolute left-[-4px] md:left-[28px] top-1.5 w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-primary/20 group-hover:bg-primary-container transition-all"></div>
                  
                  {/* Card */}
                  <div className="glass-card p-6 rounded-2xl border border-white/5 hover:border-primary/25 hover:scale-[1.01] transition-all duration-300">
                    <span className="font-display text-xs font-semibold text-primary-container mb-2 block">{item.yearRange}</span>
                    <h4 className="font-display text-lg font-bold text-on-surface mb-1">{item.title}</h4>
                    <p className="text-on-surface-variant text-sm font-medium mb-3">{item.organization}</p>
                    {item.description && (
                      <p className="text-on-surface-variant/75 text-xs md:text-sm leading-relaxed">{item.description}</p>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

        </div>
      </section>

      {/* Selected Works (Projects) Section */}
      <section className="py-24 px-6" id="projects">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="flex flex-col md:flex-row justify-between items-end gap-6">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold text-on-surface">
                Selected <span className="text-primary bg-gradient-to-r from-primary to-surface-tint bg-clip-text text-transparent">Works</span>
              </h2>
              <p className="text-on-surface-variant mt-2 text-sm md:text-base">
                A showcase of innovative projects and responsive frontend applications.
              </p>
            </div>
            <button onClick={() => scrollToSection("contact")} className="font-display text-xs font-bold text-primary border-b border-primary/30 pb-1 hover:border-primary transition-all">
              Request Custom Demo
            </button>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.length === 0 ? (
              <p className="text-center text-xs text-on-surface-variant py-12 col-span-2">No projects added yet.</p>
            ) : (
              projects.map((project, index) => (
                <div key={project._id || index} className="glass-card group overflow-hidden rounded-[32px] neon-border-hover transition-all duration-500 flex flex-col justify-between h-full">
                  <div>
                    {/* Project Image */}
                    <div className="relative aspect-video overflow-hidden">
                      {project.image ? (
                        <img 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                          alt={project.title} 
                          src={project.image} 
                        />
                      ) : (
                        <div className="w-full h-full bg-surface-container flex items-center justify-center text-primary font-bold text-lg">
                          No Image Preview
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60"></div>
                      
                      {/* Tags */}
                      <div className="absolute bottom-6 left-6 flex flex-wrap gap-2">
                        {project.tags && project.tags.map((tag, tIdx) => (
                          <span key={tIdx} className="px-3 py-1 glass-card rounded-full text-[9px] font-display font-semibold text-primary">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 md:p-8 space-y-4">
                      <div className="flex justify-between items-center">
                        <h3 className="font-display text-xl md:text-2xl font-bold text-on-surface">{project.title}</h3>
                        <span className="px-3 py-1 bg-white/5 rounded-full text-[9px] font-display font-bold text-on-surface-variant">{project.category || "Web App"}</span>
                      </div>
                      <p className="text-on-surface-variant text-sm leading-relaxed">{project.description}</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="px-6 md:px-8 pb-6 md:pb-8 flex gap-4">
                    {project.liveLink && (
                      <a 
                        href={project.liveLink} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="flex-1 py-3 glass-card rounded-xl font-display text-[10px] font-bold text-on-surface hover:bg-primary hover:text-surface text-center transition-all flex items-center justify-center gap-2"
                      >
                        Live Link <span className="material-symbols-outlined text-sm">open_in_new</span>
                      </a>
                    )}
                    {project.githubLink && (
                      <a 
                        href={project.githubLink} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="flex-1 py-3 glass-card rounded-xl font-display text-[10px] font-bold text-on-surface-variant hover:text-on-surface text-center transition-all flex items-center justify-center gap-2"
                      >
                        Codebase <span className="material-symbols-outlined text-sm">terminal</span>
                      </a>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 px-6 bg-surface-container-lowest" id="contact">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16">
          
          <div className="flex-1 space-y-8">
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-on-surface">
              Let's <span className="text-primary bg-gradient-to-r from-primary to-surface-tint bg-clip-text text-transparent">Talk</span>
            </h2>
            <p className="text-on-surface-variant leading-relaxed text-sm md:text-base">
              Have a project or open role? Let's build something exceptional together. Drop a message or reach out on socials.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-lg">mail</span>
                </div>
                <div>
                  <p className="text-[9px] font-display font-semibold text-on-surface-variant uppercase tracking-wider">Email Me</p>
                  <p className="text-xs md:text-sm font-medium text-on-surface">{profile.email}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-lg">near_me</span>
                </div>
                <div>
                  <p className="text-[9px] font-display font-semibold text-on-surface-variant uppercase tracking-wider">Location</p>
                  <p className="text-xs md:text-sm font-medium text-on-surface">{profile.location}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1">
            <form onSubmit={handleMessageSubmit} className="glass-card p-6 md:p-8 rounded-3xl space-y-6 border border-white/5">
              
              {submitStatus.success && (
                <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-4 rounded-xl text-xs md:text-sm">
                  Success! Your message was saved in our database. I will get back to you shortly.
                </div>
              )}
              {submitStatus.error && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-xl text-xs md:text-sm">
                  Error: {submitStatus.error}
                </div>
              )}

              <div className="space-y-2">
                <label className="font-display text-[9px] font-semibold uppercase text-on-surface-variant px-1">Your Name</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-sm text-on-surface focus:outline-none focus:border-primary transition-all placeholder:text-on-surface-variant/30"
                  placeholder="John Doe"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="font-display text-[9px] font-semibold uppercase text-on-surface-variant px-1">Email Address</label>
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-sm text-on-surface focus:outline-none focus:border-primary transition-all placeholder:text-on-surface-variant/30"
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="font-display text-[9px] font-semibold uppercase text-on-surface-variant px-1">Message</label>
                <textarea 
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-sm text-on-surface focus:outline-none focus:border-primary transition-all placeholder:text-on-surface-variant/30"
                  placeholder="Describe your project, timeline, or query..." 
                  rows="4"
                  required
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={submitStatus.loading}
                className="w-full bg-primary-container text-surface py-4 rounded-2xl font-display text-xs font-bold transition-all hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitStatus.loading ? "SENDING..." : "SEND MESSAGE"}
              </button>

            </form>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="w-full border-t border-outline-variant/20 bg-background py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-2 text-center md:text-left">
            <p className="font-display text-xl text-on-surface font-bold tracking-tight">{profile.name}</p>
            <p className="text-xs text-on-surface-variant">© {new Date().getFullYear()} {profile.name}. Crafted with Next.js & MongoDB.</p>
          </div>
          <div className="flex gap-6 items-center">
            <button onClick={() => scrollToSection("about")} className="text-xs text-on-surface-variant hover:text-primary transition-colors">About</button>
            <button onClick={() => scrollToSection("tech-stack")} className="text-xs text-on-surface-variant hover:text-primary transition-colors">Skills</button>
            <button onClick={() => scrollToSection("qualifications")} className="text-xs text-on-surface-variant hover:text-primary transition-colors">Qualifications</button>
            <button onClick={() => scrollToSection("projects")} className="text-xs text-on-surface-variant hover:text-primary transition-colors">Works</button>
          </div>
        </div>
      </footer>

      {/* Sticky Bottom Navigation (Mobile Only) */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 rounded-full px-5 py-3 md:hidden bg-surface-container/80 backdrop-blur-lg border border-white/10 shadow-2xl flex gap-6 items-center justify-center z-50">
        <button onClick={() => scrollToSection("home")} className="text-primary bg-primary/10 rounded-full p-2 flex items-center justify-center">
          <span className="material-symbols-outlined">home</span>
        </button>
        <button onClick={() => scrollToSection("tech-stack")} className="text-on-surface-variant hover:text-primary transition-all p-1">
          <span className="material-symbols-outlined">terminal</span>
        </button>
        <button onClick={() => scrollToSection("qualifications")} className="text-on-surface-variant hover:text-primary transition-all p-1">
          <span className="material-symbols-outlined">school</span>
        </button>
        <button onClick={() => scrollToSection("projects")} className="text-on-surface-variant hover:text-primary transition-all p-1">
          <span className="material-symbols-outlined">rocket_launch</span>
        </button>
        <button onClick={() => scrollToSection("contact")} className="text-on-surface-variant hover:text-primary transition-all p-1">
          <span className="material-symbols-outlined">mail</span>
        </button>
      </nav>

    </div>
  );
}
