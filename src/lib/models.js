import mongoose from 'mongoose';

// Profile Schema
const ProfileSchema = new mongoose.Schema({
  name: { type: String, default: "MD Maruf Hasan" },
  title: { type: String, default: "Junior Frontend Developer" },
  bio: { type: String, default: "I am a frontend developer who loves building premium and interactive web applications." },
  avatar: { type: String, default: "" },
  resumeUrl: { type: String, default: "" },
  githubUrl: { type: String, default: "" },
  linkedinUrl: { type: String, default: "" },
  email: { type: String, default: "hello@marufhasan.design" },
  location: { type: String, default: "Remote, Worldwide" },
  problemSolvingCount: { type: String, default: "120+" },
  experienceYears: { type: String, default: "3+ Years" },
  projectsDoneCount: { type: String, default: "150+" },
}, { timestamps: true });

// Skill Schema
const SkillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  proficiency: { type: Number, default: 80 }, // 0 to 100
  category: { type: String, default: "Frontend" }, // e.g. "Design Mastery", "Technical Prowess", or chips
  icon: { type: String, default: "code" } // Material Symbols Outlined name
}, { timestamps: true });

// Project Schema
const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, default: "" },
  tags: [{ type: String }],
  liveLink: { type: String, default: "" },
  githubLink: { type: String, default: "" },
  category: { type: String, default: "Web App" }, // e.g. "Web App", "Branding", "E-Commerce"
  priority: { type: Number, default: 0 } // For ordering projects
}, { timestamps: true });

// Qualification Schema (Experience & Education)
const QualificationSchema = new mongoose.Schema({
  yearRange: { type: String, required: true }, // e.g. "2021 - Present"
  title: { type: String, required: true }, // e.g. "Junior Frontend Developer"
  organization: { type: String, required: true }, // e.g. "Creative Studio"
  description: { type: String, default: "" },
  type: { type: String, enum: ['experience', 'education'], default: 'experience' },
  priority: { type: Number, default: 0 }
}, { timestamps: true });

// Contact Message Schema
const MessageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

// Compile and export models. Use mongoose.models to check if the model already exists in serverless environments.
export const Profile = mongoose.models.Profile || mongoose.model('Profile', ProfileSchema);
export const Skill = mongoose.models.Skill || mongoose.model('Skill', SkillSchema);
export const Project = mongoose.models.Project || mongoose.model('Project', ProjectSchema);
export const Qualification = mongoose.models.Qualification || mongoose.model('Qualification', QualificationSchema);
export const Message = mongoose.models.Message || mongoose.model('Message', MessageSchema);
