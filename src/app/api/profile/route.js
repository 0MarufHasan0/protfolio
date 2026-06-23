import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import { Profile } from '@/lib/models';
import { isAdminAuthenticated } from '@/lib/authHelper';

export async function GET() {
  try {
    await dbConnect();
    let profile = await Profile.findOne();
    if (!profile) {
      profile = await Profile.create({
        name: "MD Maruf Hasan",
        title: "Junior Frontend Developer",
        bio: "I am a frontend developer who loves building premium and interactive web applications.",
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCJdKwHMZjEMCwfL1yRGtWOpw3Yh2TA3mbjTp_Ke7Xq1m_Cwxwg59l5ES_Tp0SMNicA8Ho4yBsv_1ztNh2uMR44U6mCGMhwxiEVKUM_-S3kZgLCMSInq11gs97ZFAcNXL-pqRC91xTNR2jzvTB_op-bkAHsMgSlXJOQcL3FBh3GtvM6-8Do-NJldVfMRCzrZLCg-LnQ2-do0HX0Adt4D5Zq9bQVy3o1SR-s7ei9p9fFXV2nYBOdueShDdNyURuRcW4skg38edy5DAfU", // default placeholder
        resumeUrl: "",
        githubUrl: "https://github.com",
        linkedinUrl: "https://linkedin.com",
        email: "hello@marufhasan.design",
        location: "Remote, Worldwide",
        problemSolvingCount: "120+",
        experienceYears: "Fresher / Jr. Dev",
        projectsDoneCount: "15+"
      });
    }
    return NextResponse.json(profile);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    if (!await isAdminAuthenticated()) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();
    const data = await req.json();

    let profile = await Profile.findOne();
    if (profile) {
      profile = await Profile.findByIdAndUpdate(profile._id, data, { new: true });
    } else {
      profile = await Profile.create(data);
    }

    return NextResponse.json(profile);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
