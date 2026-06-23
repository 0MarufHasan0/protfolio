import ClientPage from './ClientPage';
import dbConnect from '@/lib/db';
import { Profile, Skill, Project, Qualification } from '@/lib/models';
import { fallbackProfile, fallbackSkills, fallbackProjects, fallbackQualifications } from '@/lib/fallbackData';

export const dynamic = 'force-dynamic';

export default async function Home() {
  let profile = fallbackProfile;
  let skills = fallbackSkills;
  let projects = fallbackProjects;
  let qualifications = fallbackQualifications;

  try {
    // Attempt database connection
    await dbConnect();
    
    // Fetch profile
    const profileDb = await Profile.findOne();
    if (profileDb) {
      profile = JSON.parse(JSON.stringify(profileDb));
    }

    // Fetch skills
    const skillsDb = await Skill.find().sort({ createdAt: 1 });
    if (skillsDb && skillsDb.length > 0) {
      skills = JSON.parse(JSON.stringify(skillsDb));
    }

    // Fetch projects
    const projectsDb = await Project.find().sort({ priority: 1, createdAt: -1 });
    if (projectsDb && projectsDb.length > 0) {
      projects = JSON.parse(JSON.stringify(projectsDb));
    }

    // Fetch qualifications
    const qualificationsDb = await Qualification.find().sort({ priority: 1, createdAt: -1 });
    if (qualificationsDb && qualificationsDb.length > 0) {
      qualifications = JSON.parse(JSON.stringify(qualificationsDb));
    }
  } catch (error) {
    console.warn("Database connection failed, rendering page with default fallback data:", error.message);
  }

  return (
    <ClientPage
      initialProfile={profile}
      initialSkills={skills}
      initialProjects={projects}
      initialQualifications={qualifications}
    />
  );
}
