import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import { Profile, Skill, Project, Qualification } from '@/lib/models';

export async function GET() {
  try {
    await dbConnect();

    // 1. Clear existing database contents
    await Profile.deleteMany({});
    await Skill.deleteMany({});
    await Project.deleteMany({});
    await Qualification.deleteMany({});

    // 2. Seed Profile
    const profile = await Profile.create({
      name: "MD Maruf Hasan",
      title: "Junior Frontend Developer",
      bio: "I am a passionate junior frontend developer who specializes in building responsive, pixel-perfect, and modern web applications using React, Next.js, and MongoDB. I focus on writing clean code and creating exceptional user experiences.",
      avatar: "/avatar.jpg", // Saved user avatar
      resumeUrl: "#",
      githubUrl: "https://github.com",
      linkedinUrl: "https://linkedin.com",
      email: "hello@marufhasan.design",
      location: "Dhaka, Bangladesh",
      problemSolvingCount: "120+",
      experienceYears: "1+ Years",
      projectsDoneCount: "25+"
    });

    // 3. Seed Skills (from B-13 batch list in the wireframe image)
    const skillsToSeed = [
      { name: "HTML5", proficiency: 95, category: "Frontend", icon: "html" },
      { name: "CSS3", proficiency: 90, category: "Frontend", icon: "css" },
      { name: "Tailwind CSS", proficiency: 95, category: "Frontend", icon: "style" },
      { name: "JavaScript(Basic, DOM, ES6 & API)", proficiency: 88, category: "Frontend", icon: "javascript" },
      { name: "React(Basic, react router)", proficiency: 85, category: "Frontend", icon: "token" },
      { name: "Next JS", proficiency: 80, category: "Frontend", icon: "terminal" },
      { name: "Hero UI", proficiency: 75, category: "Frontend", icon: "widgets" },
      { name: "BetterAuth", proficiency: 70, category: "Security", icon: "shield" },
      { name: "NodeJS", proficiency: 75, category: "Backend", icon: "dns" },
      { name: "ExpressJS", proficiency: 80, category: "Backend", icon: "api" },
      { name: "MongoDB", proficiency: 82, category: "Backend", icon: "database" },
      { name: "API Integration", proficiency: 90, category: "Frontend", icon: "settings_ethernet" },
      { name: "Payment Method(Stripe)", proficiency: 70, category: "Integration", icon: "payments" },
      { name: "Role Based Access Control", proficiency: 75, category: "Security", icon: "admin_panel_settings" },
      { name: "Vibe Coding", proficiency: 100, category: "Fun", icon: "bolt" }
    ];
    const skills = await Skill.insertMany(skillsToSeed);

    // 4. Seed Projects
    const projectsToSeed = [
      {
        title: "Nebula Finance",
        description: "A decentralized crypto dashboard focused on high-precision data visualization, secure wallet connection simulation, and fully responsive layout.",
        image: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&w=800&q=80",
        tags: ["Next JS", "Tailwind CSS", "MongoDB", "BetterAuth"],
        liveLink: "https://nebula-finance.demo",
        githubLink: "https://github.com",
        category: "Web App",
        priority: 1
      },
      {
        title: "Aether Space",
        description: "A sleek e-commerce catalog featuring custom glassmorphism styling, Stripe payment API integration, and smooth motion layout animations.",
        image: "https://images.unsplash.com/photo-1508873535684-277a3cbcc4e8?auto=format&fit=crop&w=800&q=80",
        tags: ["React", "Tailwind CSS", "Stripe", "Hero UI"],
        liveLink: "https://aether-space.demo",
        githubLink: "https://github.com",
        category: "E-Commerce",
        priority: 2
      },
      {
        title: "Your Third Project Name",
        description: "Write your project description here. Keep it brief and professional.",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
        tags: ["React", "Next JS", "Tailwind CSS"],
        liveLink: "https://example.com",
        githubLink: "https://github.com",
        category: "Web App",
        priority: 3
      }
    ];
    const projects = await Project.insertMany(projectsToSeed);

    // 5. Seed Qualifications
    const qualificationsToSeed = [
      {
        yearRange: "2024 - Present",
        title: "Junior Frontend Developer",
        organization: "Tech Innovators Lab",
        description: "Developing modern React web apps, styling responsive user interfaces using Tailwind CSS, and maintaining component libraries.",
        type: "experience",
        priority: 1
      },
      {
        yearRange: "2023 - 2024",
        title: "Frontend Engineering Intern",
        organization: "Vibe Digital Studio",
        description: "Collaborated on building landing pages, slicing designs from Figma, and assisting in integrating Node.js REST APIs.",
        type: "experience",
        priority: 2
      },
      {
        yearRange: "2020 - 2024",
        title: "Bachelor of Science in CSE",
        organization: "Metropolitan Technical University",
        description: "Acquired strong foundations in data structures, algorithms, object-oriented programming, and web development fundamentals.",
        type: "education",
        priority: 3
      }
    ];
    const qualifications = await Qualification.insertMany(qualificationsToSeed);

    return NextResponse.json({
      success: true,
      message: "Database seeded successfully!",
      data: {
        profile,
        skillsCount: skills.length,
        projectsCount: projects.length,
        qualificationsCount: qualifications.length
      }
    });
  } catch (error) {
    console.error("Seeding Error:", error);
    return NextResponse.json({ error: 'Server error', details: error.message }, { status: 500 });
  }
}
