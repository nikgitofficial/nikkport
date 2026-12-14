// Edit your portfolio content here.
export const sections = [
  { id: "about", title: "About" },
  { id: "experience", title: "Experience" },
  { id: "skills", title: "Skills" },
  { id: "projects", title: "Projects" },
  { id: "contact", title: "Contact" },
];

export const stats = [
  ["20+", "Projects built"],
  ["5+", "Years experience"],
  ["MERN / Next.js", "Focus"],
];

export const skillGroups = [
  { label: "Core technologies", skills: ["Next.js 15+ (App Router)", "React 19", "React (Vite)", "TypeScript", "JavaScript (ES2026)", "Tailwind CSS", "Shadcn/UI", "Material UI", "HTML5", "CSS3", "Responsive Design", "RESTful APIs"] },
  { label: "Backend", skills: ["Node.js", "NestJS", "Express.js", "Python", "Django", "PostgreSQL", "MySQL", "MongoDB", "SQL", "JWT Auth"] },
  { label: "Mobile", skills: ["React Native", "Expo"] },
  { label: "IT support", skills: ["Hardware troubleshooting", "Software troubleshooting", "Network troubleshooting"] },
  { label: "Tools & deployment", skills: ["VS Code", "Git", "GitHub", "Postman", "NPM", "Yarn", "pnpm", "Vercel", "Netlify", "GitHub Actions (CI/CD)", "Cloudinary", "Blob Storage", "Resend", "Render", "ESLint", "Prettier"] },
  { label: "Currently exploring", skills: ["GraphQL", "Docker", "AI Integration (OpenAI)"] },
];

const gh = "https://github.com/nikgitofficial/";
export const projects = [
  { title: "TeamSphere HR System", desc: "Manage employees, automate payroll, and track attendance seamlessly.", img: "/projects/teamsphere.png", github: gh + "Teamsphere", live: "https://teamsphere-lyart.vercel.app/about" },
  { title: "TimeTracker", desc: "Full-stack time tracking system with reports, entries, and team views.", img: "/projects/timetracker.png", github: gh + "timetracker", live: "https://timetracker-vsdw.vercel.app/" },
  { title: "KPI Dashboard", desc: "Real-time agent transaction tracker with EOD reporting and analytics.", img: "/projects/kpi.png", github: gh + "kpi", live: "https://kpi-l59z.vercel.app/" },
  { title: "NikkShop", desc: "Full-stack multi-seller e-commerce marketplace.", img: "/projects/nikkshop.png", github: gh + "NikkShop", live: "https://nikk-shop.vercel.app/" },
  { title: "File Uploader", desc: "Robust file upload system with cloud storage, previews, and share links.", img: "/projects/fileuploader.png", github: gh + "fileuploader", live: "https://fileuploader-dun.vercel.app/" },
  { title: "Taskly — Task Tracker", desc: "Modern, intuitive task management with clean UI and real-time state.", img: "/projects/taskly.png", github: gh + "taskly", live: "https://taskly-plum.vercel.app/about" },
  { title: "Answerly", desc: "Questionnaire platform with dynamic form generation and response tracking.", img: "/projects/answerly.png", github: gh + "answerlyv1", live: "https://answerlyv1.vercel.app/about" },
  { title: "Personal Record Keeper", desc: "Secure, user-friendly application for managing personal data.", img: "/projects/personal-record-keeper.png", github: gh + "Personal-Record-Keeper", live: "https://personal-record-keeper.vercel.app/" },
  { title: "NikoNikonik — Media App", desc: "Social media web app with login, feed, and media management features.", img: "/projects/nikonikonik.png", github: gh + "NikoNikonik", live: "https://niko-nikonik-rouge.vercel.app/welcome" },
  { title: "Nik Notes", desc: "Notes app with media attachments, rich-text editing, and user auth.", img: "/projects/niknotes.png", github: gh + "niknotes", live: "https://nikknotes.netlify.app/" },
  { title: "NikBlog", desc: "Personal blog showcasing dev reflections, tutorials, and project write-ups.", img: "/projects/nikblog.png", github: gh + "personalblog", live: "https://nickpacsblog.netlify.app/" },
];

export const experience = [
  {
    role: "Web Developer", company: "SixEleven BPO", place: "Davao City", dates: "January 2025 – September 2026",
    points: [
      "Developed a web-based Time Tracking System that automated attendance monitoring.",
      "Built a Key Performance Indicator (KPI) system to track and evaluate employee productivity.",
      "Created reports and dashboards to support management decision-making.",
    ],
  },
  {
    role: "IT Support", company: "Gaisano City", place: "Cagayan de Oro", dates: "July 2023 – December 2024",
    points: [
      "Developed a centralized File Sharing System for employees to store and share files and folders.",
      "Developed an Inventory Management System for encoding and tracking company items and products.",
      "Delivered technical support for desktops, laptops, printers and network devices.",
    ],
  },
  {
    role: "Web Developer", company: "NAC", place: "Nasipit, Agusan del Norte", dates: "December 2022 – June 2023",
    points: [
      "Developed a centralized Learning Management System covering enrollment, payments, accounting, class scheduling, assignments and assessments, with role-based access.",
      "Developed a mobile app for students with individual account login.",
      "Developed a Computer Laboratory Management System for IT equipment, inventory, support tickets and activity logs.",
    ],
  },
];

export const education = {
  degree: "BS in Information Technology",
  school: "Saint Michael College of Caraga, Nasipit, Agusan del Norte",
  dates: "2018 – 2022",
};
