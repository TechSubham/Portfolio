import nptelImg from '../assets/nptel.png';
import eatImg from '../assets/eat.jpeg';
import qubitImg from '../assets/qubit.png';
import faceImg from '../assets/face.png';
import homeImg from '../assets/home.png';
import nimblefeetImg from '../assets/nimblefeet.png';
import nsutLogo from '../assets/NSUT_logo.png';
import SolarImg from '../assets/Solar.png';

export const personalInfo = {
  name: "Shubham",
  lastName: "Chauhan",
  title: "Full-Stack Developer",
  tagline: "Hello I'm Shubham Chauhan",
  bio: "Passionate Computer Science student at Netaji Subhas University of Technology, building scalable web applications and contributing to open-source projects. I specialize in React, Node.js, Python, and cloud-native technologies — crafting solutions that solve real problems.",
  email: "subhamchauhan523@gmail.com",
  phone: "+91-7253996982",
  linkedin: "https://www.linkedin.com/in/shubham-chauhan-b9b661290/",
  github: "https://github.com/TechSubham",
};

export const stats = [
  { value: 6, suffix: "+", label: "Projects Built" },
  { value: 3, suffix: "+", label: "Open Source PRs" },
  { value: 10, suffix: "+", label: "Technologies" },
  { value: 2, suffix: "+", label: "Years Learning" },
];

export const services = [
  {
    id: "fullstack",
    title: "Full-Stack Development",
    description:
      "End-to-end web application development with React, Node.js, and modern databases. From responsive frontends to robust REST APIs — built for scale.",
    icon: "code",
  },
  {
    id: "backend",
    title: "API & Backend Systems",
    description:
      "Designing and building FastAPI, Flask, and Express backends with JWT authentication, real-time features via SSE, and automated data pipelines.",
    icon: "server",
  },
  {
    id: "devops",
    title: "DevOps & Cloud",
    description:
      "Containerized deployments with Docker and Kubernetes, CI/CD pipelines via GitHub Actions, and cloud hosting on AWS, Vercel, and Render.",
    icon: "cloud",
  },
];

export const projects = [
  {
    id: "nptelize",
    title: "NPTELIZE",
    subtitle: "Certificate Validation Platform",
    description:
      "Full-stack NPTEL certificate validation platform (AVLOKAN) deployed at NSUT using FastAPI, React, and PostgreSQL. Automates QR-based PDF validation, certificate retrieval, and cross-checking of student, course, and marks data. Includes role-based dashboards with JWT authentication, submission history tracking, and Docker Compose containerization.",
    tech: ["Python", "FastAPI", "React", "TypeScript", "PostgreSQL", "JWT", "Docker"],
    date: "Jan 2025 – Feb 2025",
    status: "Live",
    color: "#C9F31D",
    url: "https://avlokan.nsut.ac.in/",
    image: nptelImg,
  },
  {
    id: "Solar Sync",
    title: "Solar Sync",
    subtitle: "Solar Flare Prediction System",
    description:
      "Developed an ISRO-aligned solar flare prediction system on Aditya-L1 satellite soft/hard X-ray time-series data, with a FastAPI + PyTorch backend delivering real-time nowcasting and forecasting. Designed and integrated a two-stage N-BEATS cascade classifier for B/C/M/X flare-class detection, then deployed CNN-based forecasting across 15/30/60-minute horizons, exposed via REST APIs to a typed Next.js dashboard with Recharts visualizations",
    tech: ["Python", "FastAPI", "React", "TypeScript" ,"Recharts"],
    date: "Jun 2026",
    status: "Live",
    color: "#ff8f33",
    url: "https://isro-frontend-ruby.vercel.app/",
    image: SolarImg,
  },
  {
    id: "easy-eats",
    title: "Easy-Eats",
    subtitle: "Food Ordering Platform",
    description:
      "Full-stack food ordering platform with separate customer and admin portals. Built with Firebase Authentication, Redux state management, and role-based access control. Supports real-time order tracking via SSE, analytics dashboards with Chart.js, and complete inventory and menu management APIs.",
    tech: ["React.js", "Node.js", "Firebase", "PostgreSQL", "Redux", "Chart.js"],
    date: "Jan 2025 – Mar 2025",
    status: "Live",
    color: "#F59E0B",
    url: "https://food-ordering-software.vercel.app/",
    image: eatImg,
  },
   {
    id: "vulnerability-alert",
    title: "Vulnerability Alert System",
    subtitle: "Cybersecurity Monitoring",
    description:
      "Cybersecurity monitoring platform that aggregates and tracks 100+ CVEs daily from 5+ threat intelligence sources including NVD, Adobe, and Microsoft Security. Features a Scrapy-based pipeline processing 500+ vulnerability records per crawl, MongoDB storage, and SMTP-powered real-time email alerts when critical CVEs are detected.",
    tech: ["Scrapy", "Flask", "MongoDB", "Firebase", "SMTP"],
    date: "Nov 2024 – Dec 2024",
    status: "Video",
    color: "#EF4444",
    url: "https://drive.google.com/file/d/1E4rIz5GwFRaI7ZOCGtmyatL-XoAs-E8a/view",
    image: qubitImg,
  },
  {
    id: "shree-homes",
    title: "Shree Homes Construction",
    subtitle: "Construction Company Website",
    description:
      "Modern, responsive website for a construction and real estate company showcasing ongoing projects, services, and contact information. Features a clean landing page with project galleries, service highlights, and a mobile-first design deployed on Vercel for fast global delivery.",
    tech: ["React", "Next.js", "Tailwind CSS", "Vercel"],
    date: "2025",
    status: "Live",
    color: "#3B82F6",
    url: "https://shreeconstrutionweb-beta-1.vercel.app/",
    image: homeImg,
  },
  {
    id: "nimblefeet",
    title: "Nimblefeet",
    subtitle: "Footwear E-Commerce Platform",
    description:
      "Developed a responsive healthcare services platform featuring service discovery, appointment booking, and informational content management. Focused on performance, accessibility, and an intuitive user experience to help users easily navigate services and connect with specialists.",
    tech: ["React", "Next.js", "Tailwind CSS", "Vercel"],
    date: "2025",
    status: "Live",
    color: "#10B981",
    url: "https://www.nimblefeet.in/",
    image: nimblefeetImg,
  },
  {
    id: "facial-emotion",
    title: "Facial Emotion Recognition",
    subtitle: "ML-Powered Emotion Detection",
    description:
      "EfficientNetB2-based emotion recognition model trained on the FER2013 dataset using transfer learning, data augmentation, and class balancing techniques. Includes a Flask web app with OpenCV-powered face detection for real-time emotion classification across seven emotion categories.",
    tech: ["Python", "Flask", "TensorFlow", "OpenCV", "NumPy"],
    date: "Jan 2026 – Mar 2026",
    status: "Code",
    color: "#8B5CF6",
    url: "https://github.com/TechSubham/face-emotion-recognition",
    image: faceImg,
  }
];

export const openSource = {
  project: "Plone CMS",
  period: "Dec 2024 – Present",
  highlights: [
    "Owned the full lifecycle of 3 pull requests — from issue triage and root cause analysis to code implementation and review",
    "Reduced reported interface inconsistencies by 20% through targeted component-level fixes in a 10,000+ contributor codebase",
  ],
};

export const education = [
  {
    institution: "Netaji Subhas University of Technology",
    degree: "B.Tech, Computer Science and Engineering",
    period: "Aug 2023 – Present",
  },
  {
    institution: "Army Public School Delhi Cantt",
    degree: "Class XII",
    period: "April 2021 – April 2022",
  },
];

export const skills = {
  Languages: ["Python", "JavaScript", "TypeScript", "C++", "SQL"],
  "Frameworks & Libraries": ["React", "Next.js", "Node.js", "Express.js", "OpenCV", "Flask", "Scrapy"],
  Databases: ["MongoDB", "PostgreSQL"],
  "DevOps & Cloud": ["AWS", "Docker", "Kubernetes", "GitHub Actions", "CI/CD"],
  "Tools & Platforms": ["Git", "GitHub", "Vercel", "Netlify", "Render", "Firebase"],
};

export const experiences = [
  {
    role: "Software Developer",
    company: "AVLOKAN",
    location: "New Delhi",
    period: "April 2026 - July 2026",
    logo: nsutLogo,
    bullets: [
      "Architected and launched 2 production full-stack modules for the Avlokan platform under CSE faculty mentorship at NSUT, replacing manual workflows for live campus users.",
      "Spearheaded a Scholarship Management System with role-based access control across 3 portal types automating an application workflow that previously ran on manual, paper-based processing and reducing review turnaround from days to minutes."
    ]
  }
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];
