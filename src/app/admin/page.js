"use client";

import { useState, useEffect } from "react";

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loading, setLoading] = useState(true);

  // Dashboard Data State
  const [profile, setProfile] = useState(null);
  const [skills, setSkills] = useState([]);
  const [projects, setProjects] = useState([]);
  const [qualifications, setQualifications] = useState([]);
  const [messages, setMessages] = useState([]);

  // Navigation Active Tab
  const [activeTab, setActiveTab] = useState("profile");

  // Form Submission Status
  const [statusMsg, setStatusMsg] = useState({ type: "", text: "" });

  // Forms Input States
  const [newSkill, setNewSkill] = useState({ name: "", proficiency: 80, category: "Technical Prowess", icon: "code" });
  const [newProject, setNewProject] = useState({ title: "", description: "", tags: "", liveLink: "", githubLink: "", image: "", category: "Web App" });
  const [newQual, setNewQual] = useState({ yearRange: "", title: "", organization: "", description: "", type: "experience" });

  // Inline editing states
  const [editingProject, setEditingProject] = useState(null);
  const [editingSkill, setEditingSkill] = useState(null);
  const [editingQual, setEditingQual] = useState(null);

  // Check auth on mount
  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const res = await fetch("/api/auth");
      const data = await res.json();
      if (data.authenticated) {
        setIsAuthenticated(true);
        fetchDashboardData();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError("");
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (res.ok) {
        setIsAuthenticated(true);
        fetchDashboardData();
      } else {
        setLoginError(data.error || "Login failed");
      }
    } catch (err) {
      setLoginError("An error occurred. Please try again.");
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth", { method: "DELETE" });
      setIsAuthenticated(false);
      setPassword("");
    } catch (err) {
      console.error(err);
    }
  };

  const fetchDashboardData = async () => {
    try {
      const pRes = await fetch("/api/profile");
      const pData = await pRes.json();
      setProfile(pData);

      const sRes = await fetch("/api/skills");
      const sData = await sRes.json();
      setSkills(sData);

      const prRes = await fetch("/api/projects");
      const prData = await prRes.json();
      setProjects(prData);

      const qRes = await fetch("/api/qualifications");
      const qData = await qRes.json();
      setQualifications(qData);

      const mRes = await fetch("/api/messages");
      if (mRes.ok) {
        const mData = await mRes.json();
        setMessages(mData);
      }
    } catch (err) {
      console.error("Error loading admin data:", err);
    }
  };

  const showStatus = (type, text) => {
    setStatusMsg({ type, text });
    setTimeout(() => setStatusMsg({ type: "", text: "" }), 4000);
  };

  // Profile Save
  const saveProfile = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      });
      if (res.ok) {
        const data = await res.json();
        setProfile(data);
        showStatus("success", "Profile updated successfully!");
      } else {
        showStatus("error", "Failed to update profile.");
      }
    } catch (err) {
      showStatus("error", "Network error updating profile.");
    }
  };

  // Skill Add
  const addSkill = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/skills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newSkill),
      });
      if (res.ok) {
        const data = await res.json();
        setSkills([...skills, data]);
        setNewSkill({ name: "", proficiency: 80, category: "Technical Prowess", icon: "code" });
        showStatus("success", "Skill added successfully!");
      } else {
        showStatus("error", "Failed to add skill.");
      }
    } catch (err) {
      showStatus("error", "Network error adding skill.");
    }
  };

  // Skill Update
  const updateSkill = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/skills", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: editingSkill._id, ...editingSkill }),
      });
      if (res.ok) {
        const updated = await res.json();
        setSkills(skills.map(s => s._id === updated._id ? updated : s));
        setEditingSkill(null);
        showStatus("success", "Skill updated successfully!");
      } else {
        showStatus("error", "Failed to update skill.");
      }
    } catch (err) {
      showStatus("error", "Network error updating skill.");
    }
  };

  // Skill Delete
  const deleteSkill = async (id) => {
    if (!confirm("Are you sure you want to delete this skill?")) return;
    try {
      const res = await fetch(`/api/skills?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setSkills(skills.filter(s => s._id !== id));
        showStatus("success", "Skill deleted.");
      } else {
        showStatus("error", "Failed to delete skill.");
      }
    } catch (err) {
      showStatus("error", "Network error.");
    }
  };

  // Project Add
  const addProject = async (e) => {
    e.preventDefault();
    const tagsArray = newProject.tags.split(",").map(t => t.trim()).filter(t => t !== "");
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...newProject, tags: tagsArray }),
      });
      if (res.ok) {
        const data = await res.json();
        setProjects([data, ...projects]);
        setNewProject({ title: "", description: "", tags: "", liveLink: "", githubLink: "", image: "", category: "Web App" });
        showStatus("success", "Project added successfully!");
      } else {
        showStatus("error", "Failed to add project.");
      }
    } catch (err) {
      showStatus("error", "Network error adding project.");
    }
  };

  // Project Update
  const updateProject = async (e) => {
    e.preventDefault();
    const tagsArray = typeof editingProject.tags === "string" 
      ? editingProject.tags.split(",").map(t => t.trim()).filter(t => t !== "")
      : editingProject.tags;
    try {
      const res = await fetch("/api/projects", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: editingProject._id, ...editingProject, tags: tagsArray }),
      });
      if (res.ok) {
        const updated = await res.json();
        setProjects(projects.map(p => p._id === updated._id ? updated : p));
        setEditingProject(null);
        showStatus("success", "Project updated successfully!");
      } else {
        showStatus("error", "Failed to update project.");
      }
    } catch (err) {
      showStatus("error", "Network error updating project.");
    }
  };

  // Project Delete
  const deleteProject = async (id) => {
    if (!confirm("Are you sure you want to delete this project?")) return;
    try {
      const res = await fetch(`/api/projects?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setProjects(projects.filter(p => p._id !== id));
        showStatus("success", "Project deleted.");
      } else {
        showStatus("error", "Failed to delete project.");
      }
    } catch (err) {
      showStatus("error", "Network error.");
    }
  };

  // Qualification Add
  const addQual = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/qualifications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newQual),
      });
      if (res.ok) {
        const data = await res.json();
        setQualifications([data, ...qualifications]);
        setNewQual({ yearRange: "", title: "", organization: "", description: "", type: "experience" });
        showStatus("success", "Qualification added successfully!");
      } else {
        showStatus("error", "Failed to add qualification.");
      }
    } catch (err) {
      showStatus("error", "Network error adding qualification.");
    }
  };

  // Qualification Update
  const updateQual = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/qualifications", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: editingQual._id, ...editingQual }),
      });
      if (res.ok) {
        const updated = await res.json();
        setQualifications(qualifications.map(q => q._id === updated._id ? updated : q));
        setEditingQual(null);
        showStatus("success", "Qualification updated successfully!");
      } else {
        showStatus("error", "Failed to update qualification.");
      }
    } catch (err) {
      showStatus("error", "Network error updating qualification.");
    }
  };

  // Qualification Delete
  const deleteQual = async (id) => {
    if (!confirm("Are you sure you want to delete this qualification?")) return;
    try {
      const res = await fetch(`/api/qualifications?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setQualifications(qualifications.filter(q => q._id !== id));
        showStatus("success", "Qualification deleted.");
      } else {
        showStatus("error", "Failed to delete qualification.");
      }
    } catch (err) {
      showStatus("error", "Network error.");
    }
  };

  // Message Delete
  const deleteMessage = async (id) => {
    if (!confirm("Delete this contact message?")) return;
    try {
      const res = await fetch(`/api/messages?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setMessages(messages.filter(m => m._id !== id));
        showStatus("success", "Message deleted from inbox.");
      } else {
        showStatus("error", "Failed to delete message.");
      }
    } catch (err) {
      showStatus("error", "Network error.");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center text-primary font-display font-semibold">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="animate-pulse">Authorizing session...</p>
        </div>
      </div>
    );
  }

  // Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background text-on-background flex items-center justify-center p-6 relative">
        <div className="absolute top-1/3 left-1/3 w-80 h-80 bg-primary-container/10 rounded-full blur-[90px] pointer-events-none"></div>
        <div className="absolute bottom-1/3 right-1/3 w-80 h-80 bg-secondary-container/10 rounded-full blur-[90px] pointer-events-none"></div>

        <div className="w-full max-w-md glass-card p-8 rounded-3xl border border-white/10 shadow-2xl relative z-10 space-y-6">
          <div className="text-center space-y-2">
            <span className="material-symbols-outlined text-4xl text-primary-container">lock</span>
            <h1 className="font-display text-2xl font-black text-on-surface">Admin Dashboard</h1>
            <p className="text-xs text-on-surface-variant">MD Maruf Hasan Portfolio CMS Login</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {loginError && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-xl text-xs text-center">
                {loginError}
              </div>
            )}
            <div className="space-y-2">
              <label className="font-display text-[10px] font-bold uppercase tracking-wider text-on-surface-variant px-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-on-surface focus:outline-none focus:border-primary transition-all placeholder:text-on-surface-variant/30"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-primary-container text-surface py-3.5 rounded-2xl font-display text-xs font-bold transition-all hover:shadow-[0_0_20px_rgba(0,240,255,0.3)]"
            >
              LOG IN
            </button>
          </form>
          <div className="text-center">
            <a href="/" className="text-xs text-on-surface-variant hover:text-primary transition-colors flex items-center justify-center gap-1">
              <span className="material-symbols-outlined text-sm">arrow_back</span> Return to Portfolio
            </a>
          </div>
        </div>
      </div>
    );
  }

  // Dashboard Interface
  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col">
      
      {/* Top Header */}
      <header className="bg-surface/50 border-b border-outline-variant/30 px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-3xl text-primary-container">dashboard</span>
          <div>
            <h1 className="font-display text-lg font-bold text-on-surface">Portfolio Control Center</h1>
            <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">Welcome back, MD Maruf Hasan</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <a href="/" target="_blank" className="text-xs text-on-surface-variant hover:text-primary px-4 py-2 rounded-full border border-white/10 flex items-center gap-1 transition-all">
            View Live Portfolio <span className="material-symbols-outlined text-sm">open_in_new</span>
          </a>
          <button onClick={handleLogout} className="bg-red-500/10 hover:bg-red-500/25 border border-red-500/30 text-red-400 text-xs font-semibold px-4 py-2 rounded-full transition-all">
            Logout
          </button>
        </div>
      </header>

      {/* Main Panel Content */}
      <div className="flex-1 max-w-7xl mx-auto w-full p-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Navigation Tabs (Sidebar) */}
        <div className="md:col-span-1 space-y-2">
          <div className="glass-card p-4 rounded-3xl border border-white/5 space-y-1">
            <button
              onClick={() => setActiveTab("profile")}
              className={`w-full text-left px-4 py-3 rounded-xl font-display text-xs font-bold transition-all flex items-center gap-3 ${activeTab === "profile" ? "bg-primary-container text-surface" : "text-on-surface-variant hover:bg-white/5 hover:text-on-surface"}`}
            >
              <span className="material-symbols-outlined text-lg">person</span> Profile Settings
            </button>
            <button
              onClick={() => setActiveTab("skills")}
              className={`w-full text-left px-4 py-3 rounded-xl font-display text-xs font-bold transition-all flex items-center gap-3 ${activeTab === "skills" ? "bg-primary-container text-surface" : "text-on-surface-variant hover:bg-white/5 hover:text-on-surface"}`}
            >
              <span className="material-symbols-outlined text-lg">terminal</span> Tech Stack / Skills
            </button>
            <button
              onClick={() => setActiveTab("projects")}
              className={`w-full text-left px-4 py-3 rounded-xl font-display text-xs font-bold transition-all flex items-center gap-3 ${activeTab === "projects" ? "bg-primary-container text-surface" : "text-on-surface-variant hover:bg-white/5 hover:text-on-surface"}`}
            >
              <span className="material-symbols-outlined text-lg">rocket_launch</span> Selected Works
            </button>
            <button
              onClick={() => setActiveTab("qualifications")}
              className={`w-full text-left px-4 py-3 rounded-xl font-display text-xs font-bold transition-all flex items-center gap-3 ${activeTab === "qualifications" ? "bg-primary-container text-surface" : "text-on-surface-variant hover:bg-white/5 hover:text-on-surface"}`}
            >
              <span className="material-symbols-outlined text-lg">school</span> Qualifications
            </button>
            <button
              onClick={() => setActiveTab("inbox")}
              className={`w-full text-left px-4 py-3 rounded-xl font-display text-xs font-bold transition-all flex items-center justify-between ${activeTab === "inbox" ? "bg-primary-container text-surface" : "text-on-surface-variant hover:bg-white/5 hover:text-on-surface"}`}
            >
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-lg">inbox</span> Messages / Inbox
              </div>
              {messages.length > 0 && (
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${activeTab === "inbox" ? "bg-surface text-primary" : "bg-primary-container text-surface"}`}>
                  {messages.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Dynamic Panels */}
        <div className="md:col-span-3 space-y-6">
          
          {/* Status Message Toast */}
          {statusMsg.text && (
            <div className={`p-4 rounded-2xl border text-xs md:text-sm shadow-md font-medium animate-pulse-subtle ${statusMsg.type === "success" ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" : "bg-red-500/10 border-red-500/30 text-red-400"}`}>
              {statusMsg.text}
            </div>
          )}

          {/* TAB 1: Profile Settings */}
          {activeTab === "profile" && profile && (
            <div className="glass-card p-6 md:p-8 rounded-3xl border border-white/5 space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold text-on-surface">Edit Profile Bio & Socials</h2>
                <p className="text-xs text-on-surface-variant">Update the metadata showcased in the Hero and About sections</p>
              </div>

              <form onSubmit={saveProfile} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-display font-semibold uppercase tracking-wider text-on-surface-variant px-1">Name</label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-all text-on-surface"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-display font-semibold uppercase tracking-wider text-on-surface-variant px-1">Job Title</label>
                    <input
                      type="text"
                      value={profile.title}
                      onChange={(e) => setProfile({ ...profile, title: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-all text-on-surface"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-display font-semibold uppercase tracking-wider text-on-surface-variant px-1">Biography / About Description</label>
                  <textarea
                    value={profile.bio}
                    onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-all text-on-surface"
                    rows="3"
                    required
                  ></textarea>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-display font-semibold uppercase tracking-wider text-on-surface-variant px-1">Avatar Photo URL</label>
                    <input
                      type="text"
                      value={profile.avatar}
                      onChange={(e) => setProfile({ ...profile, avatar: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-all text-on-surface"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-display font-semibold uppercase tracking-wider text-on-surface-variant px-1">Resume Link</label>
                    <input
                      type="text"
                      value={profile.resumeUrl}
                      onChange={(e) => setProfile({ ...profile, resumeUrl: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-all text-on-surface"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-display font-semibold uppercase tracking-wider text-on-surface-variant px-1">Email</label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-all text-on-surface"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-display font-semibold uppercase tracking-wider text-on-surface-variant px-1">Location</label>
                    <input
                      type="text"
                      value={profile.location}
                      onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-all text-on-surface"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-display font-semibold uppercase tracking-wider text-on-surface-variant px-1">GitHub Profile Link</label>
                    <input
                      type="text"
                      value={profile.githubUrl}
                      onChange={(e) => setProfile({ ...profile, githubUrl: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-all text-on-surface"
                    />
                  </div>
                </div>

                <div className="border-t border-white/5 pt-4">
                  <h3 className="text-xs font-display font-bold text-primary mb-3">Floating Bento Widget Counters</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-display font-semibold uppercase tracking-wider text-on-surface-variant px-1">Problem Solving Stat (e.g. 120+)</label>
                      <input
                        type="text"
                        value={profile.problemSolvingCount}
                        onChange={(e) => setProfile({ ...profile, problemSolvingCount: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-all text-on-surface"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-display font-semibold uppercase tracking-wider text-on-surface-variant px-1">Experience Stat (e.g. 1+ Years)</label>
                      <input
                        type="text"
                        value={profile.experienceYears}
                        onChange={(e) => setProfile({ ...profile, experienceYears: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-all text-on-surface"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-display font-semibold uppercase tracking-wider text-on-surface-variant px-1">Projects Done Stat (e.g. 25+)</label>
                      <input
                        type="text"
                        value={profile.projectsDoneCount}
                        onChange={(e) => setProfile({ ...profile, projectsDoneCount: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-all text-on-surface"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="bg-primary-container text-surface px-8 py-3 rounded-2xl font-display text-xs font-bold transition-all hover:shadow-[0_0_20px_rgba(0,240,255,0.3)]"
                  >
                    SAVE PROFILE SETTINGS
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 2: Skills Management */}
          {activeTab === "skills" && (
            <div className="space-y-6">
              
              {/* Add New Skill Form */}
              <div className="glass-card p-6 md:p-8 rounded-3xl border border-white/5 space-y-4">
                <h2 className="font-display text-lg font-bold text-on-surface">Add New Skill Item</h2>
                <form onSubmit={addSkill} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-[10px] font-display font-semibold uppercase tracking-wider text-on-surface-variant px-1">Skill Name</label>
                    <input
                      type="text"
                      value={newSkill.name}
                      onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
                      placeholder="e.g. React, Next.js, Vibe Coding"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-2 text-sm focus:outline-none focus:border-primary text-on-surface"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-display font-semibold uppercase tracking-wider text-on-surface-variant px-1">Proficiency % (0-100)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={newSkill.proficiency}
                      onChange={(e) => setNewSkill({ ...newSkill, proficiency: parseInt(e.target.value) || 0 })}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-2 text-sm focus:outline-none focus:border-primary text-on-surface"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-primary-container text-surface py-2.5 rounded-2xl font-display text-xs font-bold transition-all hover:shadow-[0_0_15px_rgba(0,240,255,0.2)]"
                  >
                    ADD SKILL
                  </button>
                </form>
              </div>

              {/* Edit Modal (if editing) */}
              {editingSkill && (
                <div className="p-6 bg-surface border border-primary/20 rounded-3xl space-y-4">
                  <h3 className="font-display text-sm font-bold text-primary">Edit: {editingSkill.name}</h3>
                  <form onSubmit={updateSkill} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                    <div className="space-y-2">
                      <label className="text-[10px] text-on-surface-variant">Name</label>
                      <input
                        type="text"
                        value={editingSkill.name}
                        onChange={(e) => setEditingSkill({ ...editingSkill, name: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs focus:outline-none focus:border-primary text-on-surface"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] text-on-surface-variant">Proficiency %</label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={editingSkill.proficiency}
                        onChange={(e) => setEditingSkill({ ...editingSkill, proficiency: parseInt(e.target.value) || 0 })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs focus:outline-none focus:border-primary text-on-surface"
                      />
                    </div>
                    <div className="flex gap-2">
                      <button type="submit" className="flex-1 bg-emerald-500 text-zinc-950 py-2 rounded-xl text-xs font-bold">Save</button>
                      <button type="button" onClick={() => setEditingSkill(null)} className="flex-1 bg-white/5 border border-white/10 py-2 rounded-xl text-xs">Cancel</button>
                    </div>
                  </form>
                </div>
              )}

              {/* Skills Grid */}
              <div className="glass-card p-6 rounded-3xl border border-white/5">
                <h3 className="font-display text-sm font-bold text-on-surface mb-4">Active Skills List</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {skills.map((skill, index) => (
                    <div key={skill._id || index} className="p-3 bg-white/5 border border-white/10 rounded-2xl flex justify-between items-center">
                      <div>
                        <p className="font-display text-sm font-semibold text-on-surface">{skill.name}</p>
                        <p className="text-xs text-primary">{skill.proficiency}% Proficiency</p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => setEditingSkill(skill)} className="text-primary hover:text-white transition-all text-xs font-bold">Edit</button>
                        <button onClick={() => deleteSkill(skill._id)} className="text-red-400 hover:text-red-200 transition-all text-xs font-bold">Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: Projects Management */}
          {activeTab === "projects" && (
            <div className="space-y-6">
              
              {/* Add New Project */}
              <div className="glass-card p-6 md:p-8 rounded-3xl border border-white/5 space-y-4">
                <h2 className="font-display text-lg font-bold text-on-surface">Add New Selected Work</h2>
                
                <form onSubmit={addProject} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-display font-semibold uppercase tracking-wider text-on-surface-variant px-1">Project Title</label>
                      <input
                        type="text"
                        value={newProject.title}
                        onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                        placeholder="e.g. Nebula Finance"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary text-on-surface"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-display font-semibold uppercase tracking-wider text-on-surface-variant px-1">Category (e.g. Web App, E-Commerce)</label>
                      <input
                        type="text"
                        value={newProject.category}
                        onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                        placeholder="e.g. Web App"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary text-on-surface"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-display font-semibold uppercase tracking-wider text-on-surface-variant px-1">Project Description</label>
                    <textarea
                      value={newProject.description}
                      onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                      placeholder="Enter details about what you built and the challenge solved."
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary text-on-surface"
                      rows="2"
                      required
                    ></textarea>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-display font-semibold uppercase tracking-wider text-on-surface-variant px-1">Tags (Comma-separated)</label>
                      <input
                        type="text"
                        value={newProject.tags}
                        onChange={(e) => setNewProject({ ...newProject, tags: e.target.value })}
                        placeholder="Next JS, Tailwind, MongoDB"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary text-on-surface"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-display font-semibold uppercase tracking-wider text-on-surface-variant px-1">Live URL Link</label>
                      <input
                        type="text"
                        value={newProject.liveLink}
                        onChange={(e) => setNewProject({ ...newProject, liveLink: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary text-on-surface"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-display font-semibold uppercase tracking-wider text-on-surface-variant px-1">Github URL Link</label>
                      <input
                        type="text"
                        value={newProject.githubLink}
                        onChange={(e) => setNewProject({ ...newProject, githubLink: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary text-on-surface"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-display font-semibold uppercase tracking-wider text-on-surface-variant px-1">Screenshot Image URL</label>
                    <input
                      type="text"
                      value={newProject.image}
                      onChange={(e) => setNewProject({ ...newProject, image: e.target.value })}
                      placeholder="https://images.unsplash.com/photo-..."
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary text-on-surface"
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-primary-container text-surface px-8 py-3 rounded-2xl font-display text-xs font-bold transition-all hover:shadow-[0_0_20px_rgba(0,240,255,0.3)]"
                  >
                    ADD PROJECT
                  </button>
                </form>
              </div>

              {/* Editing Project Inline Form */}
              {editingProject && (
                <div className="p-6 bg-surface border border-primary/20 rounded-3xl space-y-4">
                  <h3 className="font-display text-sm font-bold text-primary">Edit Work: {editingProject.title}</h3>
                  <form onSubmit={updateProject} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        value={editingProject.title}
                        onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs focus:outline-none focus:border-primary text-on-surface"
                      />
                      <input
                        type="text"
                        value={editingProject.category}
                        onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs focus:outline-none focus:border-primary text-on-surface"
                      />
                    </div>
                    <textarea
                      value={editingProject.description}
                      onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs focus:outline-none focus:border-primary text-on-surface"
                      rows="2"
                    ></textarea>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <input
                        type="text"
                        value={Array.isArray(editingProject.tags) ? editingProject.tags.join(", ") : editingProject.tags}
                        onChange={(e) => setEditingProject({ ...editingProject, tags: e.target.value })}
                        placeholder="Tags (comma-separated)"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs focus:outline-none focus:border-primary text-on-surface"
                      />
                      <input
                        type="text"
                        value={editingProject.liveLink}
                        onChange={(e) => setEditingProject({ ...editingProject, liveLink: e.target.value })}
                        placeholder="Live URL"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs focus:outline-none focus:border-primary text-on-surface"
                      />
                      <input
                        type="text"
                        value={editingProject.githubLink}
                        onChange={(e) => setEditingProject({ ...editingProject, githubLink: e.target.value })}
                        placeholder="Codebase URL"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs focus:outline-none focus:border-primary text-on-surface"
                      />
                    </div>
                    <input
                      type="text"
                      value={editingProject.image}
                      onChange={(e) => setEditingProject({ ...editingProject, image: e.target.value })}
                      placeholder="Image URL"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs focus:outline-none focus:border-primary text-on-surface"
                    />
                    <div className="flex gap-2">
                      <button type="submit" className="flex-1 bg-emerald-500 text-zinc-950 py-2 rounded-xl text-xs font-bold">Save Changes</button>
                      <button type="button" onClick={() => setEditingProject(null)} className="flex-1 bg-white/5 border border-white/10 py-2 rounded-xl text-xs">Cancel</button>
                    </div>
                  </form>
                </div>
              )}

              {/* Projects List */}
              <div className="glass-card p-6 rounded-3xl border border-white/5">
                <h3 className="font-display text-sm font-bold text-on-surface mb-4 font-black">Current Works ({projects.length})</h3>
                <div className="space-y-4">
                  {projects.map((project, index) => (
                    <div key={project._id || index} className="p-4 bg-white/5 border border-white/10 rounded-2xl flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                      <div>
                        <span className="text-[9px] font-display font-semibold uppercase tracking-wider text-primary">{project.category}</span>
                        <h4 className="font-display text-sm font-bold text-on-surface">{project.title}</h4>
                        <p className="text-xs text-on-surface-variant line-clamp-2 max-w-xl">{project.description}</p>
                      </div>
                      <div className="flex gap-3 justify-end">
                        <button onClick={() => setEditingProject(project)} className="text-primary hover:text-white transition-all text-xs font-semibold">Edit</button>
                        <button onClick={() => deleteProject(project._id)} className="text-red-400 hover:text-red-200 transition-all text-xs font-semibold">Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 4: Qualifications */}
          {activeTab === "qualifications" && (
            <div className="space-y-6">
              
              {/* Add New Qualification */}
              <div className="glass-card p-6 md:p-8 rounded-3xl border border-white/5 space-y-4">
                <h2 className="font-display text-lg font-bold text-on-surface">Add Qualification Timeline Item</h2>
                <form onSubmit={addQual} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-display font-semibold uppercase tracking-wider text-on-surface-variant px-1">Year Range (e.g. 2024 - Present)</label>
                      <input
                        type="text"
                        value={newQual.yearRange}
                        onChange={(e) => setNewQual({ ...newQual, yearRange: e.target.value })}
                        placeholder="2024 - Present"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-2 text-sm focus:outline-none focus:border-primary text-on-surface"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-display font-semibold uppercase tracking-wider text-on-surface-variant px-1">Role Title / Degree</label>
                      <input
                        type="text"
                        value={newQual.title}
                        onChange={(e) => setNewQual({ ...newQual, title: e.target.value })}
                        placeholder="Junior Frontend Developer"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-2 text-sm focus:outline-none focus:border-primary text-on-surface"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-display font-semibold uppercase tracking-wider text-on-surface-variant px-1">Organization / School</label>
                      <input
                        type="text"
                        value={newQual.organization}
                        onChange={(e) => setNewQual({ ...newQual, organization: e.target.value })}
                        placeholder="Creative Studio Agency"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-2 text-sm focus:outline-none focus:border-primary text-on-surface"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-[10px] font-display font-semibold uppercase tracking-wider text-on-surface-variant px-1">Description (Optional)</label>
                      <input
                        type="text"
                        value={newQual.description}
                        onChange={(e) => setNewQual({ ...newQual, description: e.target.value })}
                        placeholder="Details about responsibilities or major achievements."
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-2 text-sm focus:outline-none focus:border-primary text-on-surface"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-display font-semibold uppercase tracking-wider text-on-surface-variant px-1">Type</label>
                      <select
                        value={newQual.type}
                        onChange={(e) => setNewQual({ ...newQual, type: e.target.value })}
                        className="w-full bg-zinc-800 border border-white/10 rounded-2xl px-4 py-2 text-sm focus:outline-none focus:border-primary text-on-surface"
                      >
                        <option value="experience">Experience / Work</option>
                        <option value="education">Education / Degree</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="bg-primary-container text-surface px-8 py-3 rounded-2xl font-display text-xs font-bold transition-all hover:shadow-[0_0_20px_rgba(0,240,255,0.3)]"
                  >
                    ADD TIMELINE ITEM
                  </button>
                </form>
              </div>

              {/* Editing Qualification Inline Form */}
              {editingQual && (
                <div className="p-6 bg-surface border border-primary/20 rounded-3xl space-y-4">
                  <h3 className="font-display text-sm font-bold text-primary">Edit Qualification</h3>
                  <form onSubmit={updateQual} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <input
                        type="text"
                        value={editingQual.yearRange}
                        onChange={(e) => setEditingQual({ ...editingQual, yearRange: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs text-on-surface"
                      />
                      <input
                        type="text"
                        value={editingQual.title}
                        onChange={(e) => setEditingQual({ ...editingQual, title: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs text-on-surface"
                      />
                      <input
                        type="text"
                        value={editingQual.organization}
                        onChange={(e) => setEditingQual({ ...editingQual, organization: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs text-on-surface"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                      <input
                        type="text"
                        value={editingQual.description}
                        onChange={(e) => setEditingQual({ ...editingQual, description: e.target.value })}
                        placeholder="Description"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs text-on-surface md:col-span-2"
                      />
                      <select
                        value={editingQual.type}
                        onChange={(e) => setEditingQual({ ...editingQual, type: e.target.value })}
                        className="w-full bg-zinc-800 border border-white/10 rounded-xl px-4 py-2 text-xs text-on-surface"
                      >
                        <option value="experience">Experience</option>
                        <option value="education">Education</option>
                      </select>
                    </div>
                    <div className="flex gap-2">
                      <button type="submit" className="flex-1 bg-emerald-500 text-zinc-950 py-2 rounded-xl text-xs font-bold">Save Changes</button>
                      <button type="button" onClick={() => setEditingQual(null)} className="flex-1 bg-white/5 border border-white/10 py-2 rounded-xl text-xs">Cancel</button>
                    </div>
                  </form>
                </div>
              )}

              {/* Qualifications List */}
              <div className="glass-card p-6 rounded-3xl border border-white/5">
                <h3 className="font-display text-sm font-bold text-on-surface mb-4">Qualifications List</h3>
                <div className="space-y-4">
                  {qualifications.map((item, index) => (
                    <div key={item._id || index} className="p-4 bg-white/5 border border-white/10 rounded-2xl flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                      <div>
                        <span className={`text-[9px] font-display font-semibold uppercase tracking-wider ${item.type === "experience" ? "text-primary" : "text-secondary-fixed-dim"}`}>{item.type}</span>
                        <h4 className="font-display text-sm font-bold text-on-surface">{item.title} at {item.organization}</h4>
                        <p className="text-xs text-on-surface-variant font-medium">{item.yearRange}</p>
                      </div>
                      <div className="flex gap-3 justify-end">
                        <button onClick={() => setEditingQual(item)} className="text-primary hover:text-white transition-all text-xs font-semibold">Edit</button>
                        <button onClick={() => deleteQual(item._id)} className="text-red-400 hover:text-red-200 transition-all text-xs font-semibold">Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 5: Messages (Inbox) */}
          {activeTab === "inbox" && (
            <div className="glass-card p-6 md:p-8 rounded-3xl border border-white/5 space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold text-on-surface">Inbox / Messages ({messages.length})</h2>
                <p className="text-xs text-on-surface-variant">View contact queries submitted by users through the live website form.</p>
              </div>

              <div className="space-y-4">
                {messages.length === 0 ? (
                  <p className="text-center text-xs text-on-surface-variant py-8 bg-white/5 border border-white/5 rounded-2xl">
                    Your inbox is currently empty.
                  </p>
                ) : (
                  messages.map((msg, index) => (
                    <div key={msg._id || index} className="p-5 bg-white/5 border border-white/10 rounded-2xl space-y-3 relative group">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-display text-sm font-bold text-on-surface">{msg.name}</h4>
                          <a href={`mailto:${msg.email}`} className="text-xs text-primary-container hover:underline">{msg.email}</a>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-[10px] text-on-surface-variant">
                            {new Date(msg.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                          </span>
                          <button
                            onClick={() => deleteMessage(msg._id)}
                            className="bg-red-500/10 text-red-400 group-hover:bg-red-500/25 p-1 rounded transition-all"
                            title="Delete query"
                          >
                            <span className="material-symbols-outlined text-sm">delete</span>
                          </button>
                        </div>
                      </div>
                      <p className="text-xs md:text-sm text-on-surface-variant/90 leading-relaxed whitespace-pre-wrap">
                        {msg.message}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
