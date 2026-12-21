const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
  name: { type: String, required: true, default: 'Venkata Siva Reddy' },
  role: { type: String, required: true, default: 'Full Stack Developer & Software Engineer' },
  shortBio: { type: String, default: 'B.Tech CSE Student (2023-2027) passionate about MERN, Cloud, and AI Integration.' },
  longBio: { type: String, default: 'Computer Science student capable of building scalable full-stack applications, designing robust backend architectures, and integrating AI/ML solutions into modern web platforms.' },
  profileImage: { type: String, default: '/Avatar.png' },
  careerGoal: { type: String, default: 'Become a strong software engineer capable of building scalable applications and integrating AI-driven solutions into modern web platforms.' },
  currentFocus: { type: String, default: 'MERN Stack, Data Structures & Algorithms, Cloud Infrastructure, AI Integration' },
  location: { type: String, default: 'Andhra Pradesh, India' },
  availability: { type: String, default: 'Open for Internships & Software Engineering Roles' },
  email: { type: String, default: 'vasanthavenkatasiva@gmail.com' },
  phone: { type: String, default: '+91 9502486918' },
  github: { type: String, default: 'https://github.com/Siva6918' },
  linkedin: { type: String, default: 'https://www.linkedin.com/in/venkatasiva-reddy/' },
  degree: { type: String, default: 'B.Tech' },
  branch: { type: String, default: 'Computer Science and Engineering' },
  college: { type: String, default: 'Rajeev Gandhi Memorial College of Engineering and Technology' },
  collegeUrl: { type: String, default: 'https://www.rgmcet.edu.in/' },
  resumeUrl: { type: String, default: '/Venkata_Siva_Reddy_Resume.pdf' },
  graduationYear: { type: Number, default: 2027 },
  cgpa: { type: Number, default: 8.1 },
  // Home Status lines
  homeStatusCurrentlyBuilding: { type: String, default: 'Agentic AI systems & Scalable web apps' },
  homeStatusRecentlyExplored: { type: String, default: 'AWS Serverless & Advanced React Patterns' },
  homeStatusOpenTo: { type: String, default: 'Software Engineering Internships' },
  // Now page
  nowCurrentlyBuilding: { type: String, default: 'A personal web application redesign' },
  nowLearning: { type: String, default: 'Go, microservices architecture, and cloud deployment' },
  nowExploring: { type: String, default: 'Building autonomous AI agents' },
  nowNext: { type: String, default: 'Landing a high-impact internship' },
  // New Arrival
  newArrival: {
    enabled: { type: Boolean, default: true },
    type: { type: String, default: 'Project' }, // Project, Note, Milestone, Status
    title: { type: String, default: 'NEW ARRIVAL' },
    label: { type: String, default: 'A new project just landed.' },
    contentName: { type: String, default: 'Portfolio Redesign' },
    url: { type: String, default: '/work/portfolio' },
    animationStyle: { type: String, default: 'slide' }
  }
}, { timestamps: true });

module.exports = mongoose.model('Profile', profileSchema);
