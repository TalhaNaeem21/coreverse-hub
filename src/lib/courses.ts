import {
  Bot,
  Cloud,
  Code2,
  Globe,
  Keyboard,
  Network,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

import aiImage from "@/assets/course-ai.jpg";
import appImage from "@/assets/course-app.jpg";
import cloudImage from "@/assets/course-cloud.jpg";
import networkingImage from "@/assets/course-networking.jpg";
import omcImage from "@/assets/course-omc.jpg";
import programmingImage from "@/assets/course-programming.jpg";
import webImage from "@/assets/course-web.jpg";

export type Course = {
  slug: string;
  title: string;
  emoji: string;
  icon: LucideIcon;
  image: string;
  duration: string;
  short: string;
  overview: string;
  skills: string[];
  careers: string;
  highlights: string[];
};

export const courses: Course[] = [
  {
    slug: "ai-prompt-engineering",
    title: "AI Prompt Engineering",
    emoji: "🤖",
    icon: Bot,
    image: aiImage,
    duration: "3 months",
    short:
      "Master communicating with models like ChatGPT, Claude and Midjourney to automate workflows and multiply productivity.",
    overview:
      "Unlock the power of Artificial Intelligence and become a master of the future workforce. This course teaches you how to communicate effectively with advanced AI models like ChatGPT, Midjourney and Claude. You will learn to draft precise prompts that automate workflows, generate high-quality content, and solve complex problems in seconds.",
    skills: ["Prompt design", "AI automation", "Workflow optimization", "Generative AI tools"],
    careers:
      "Perfect for professionals, creators and entrepreneurs looking to multiply their productivity and stay ahead of the AI revolution.",
    highlights: ["Live prompt labs", "Automation projects", "Portfolio of AI workflows"],
  },
  {
    slug: "web-development",
    title: "Web Development",
    emoji: "🌐",
    icon: Globe,
    image: webImage,
    duration: "3 months",
    short:
      "From absolute beginner to job-ready full-stack developer building stunning, responsive websites.",
    overview:
      "Build the internet of tomorrow. From basic layouts to complex, interactive web applications, this comprehensive course takes you from absolute beginner to a job-ready developer. You will master both front-end design and back-end logic to create stunning, responsive websites that look great on any device.",
    skills: ["HTML5", "CSS3", "JavaScript", "React / Node.js", "Database management"],
    careers:
      "Launch a career as a Full-Stack Developer, Freelancer or Tech Consultant in a high-paying, evergreen industry.",
    highlights: ["Real client projects", "Responsive design mastery", "Freelance guidance"],
  },
  {
    slug: "cloud-computing",
    title: "Cloud Computing",
    emoji: "☁️",
    icon: Cloud,
    image: cloudImage,
    duration: "3 months",
    short:
      "Learn to design, secure and manage scalable cloud environments on the world's leading platforms.",
    overview:
      "Take businesses to the cloud. Modern companies no longer rely on physical servers — they run on the cloud. This course introduces you to the architecture, services and deployment models of leading cloud providers. You will learn how to design, secure and manage scalable cloud environments.",
    skills: [
      "Cloud infrastructure",
      "Virtualization",
      "Security compliance",
      "AWS / Azure / Google Cloud",
    ],
    careers: "Prepare for highly coveted roles like Cloud Architect, SysAdmin or DevOps Engineer.",
    highlights: ["Hands-on cloud labs", "Deployment pipelines", "Cost & security best practices"],
  },
  {
    slug: "programming-languages",
    title: "Programming Languages",
    emoji: "💻",
    icon: Code2,
    image: programmingImage,
    duration: "3 months",
    short:
      "Build a rock-solid coding foundation for software engineering, data science and automation.",
    overview:
      "Learn to speak the language of computers. Coding is the blueprint for all modern technology. Whether you want to analyze massive data sets, build software, or automate boring tasks, this course guides you through foundational and advanced programming concepts using today's most in-demand languages.",
    skills: ["Python", "Java", "C++", "Logic building", "Algorithms", "Problem-solving"],
    careers:
      "Build a rock-solid foundation for any tech career, from Data Science to Software Engineering.",
    highlights: ["Daily coding drills", "Algorithm workshops", "Project-based assessment"],
  },
  {
    slug: "app-development",
    title: "App Development",
    emoji: "📱",
    icon: Smartphone,
    image: appImage,
    duration: "3 months",
    short:
      "Build and deploy high-performance cross-platform mobile applications for iOS and Android.",
    overview:
      "Turn your app ideas into reality. With billions of smartphone users worldwide, mobile applications are the ultimate way to reach an audience. This course teaches you how to design and build seamless, high-performance apps for both iOS and Android platforms from scratch.",
    skills: [
      "UI/UX mobile design",
      "Flutter / React Native",
      "API integration",
      "App store deployment",
    ],
    careers:
      "Step into the thriving mobile market as an App Developer or launch your own tech startup.",
    highlights: ["Publish a real app", "Cross-platform builds", "API & backend integration"],
  },
  {
    slug: "cisco-networking",
    title: "Cisco Networking",
    emoji: "🔌",
    icon: Network,
    image: networkingImage,
    duration: "3 months",
    short:
      "Install, configure, operate and troubleshoot corporate routed and switched network infrastructures.",
    overview:
      "Become the backbone of corporate IT infrastructure. Every digital business relies on a secure, stable network connection. This course aligns with industry-standard certification pathways, teaching you how to install, configure, operate and troubleshoot medium-sized routed and switched networks.",
    skills: [
      "Routing protocols",
      "Network security",
      "IP addressing (IPv4/IPv6)",
      "Cisco hardware configuration",
    ],
    careers:
      "Qualify for essential IT roles such as Network Administrator, Support Engineer or Systems Specialist.",
    highlights: ["Rack & Packet Tracer labs", "Certification-aligned syllabus", "Troubleshooting drills"],
  },
  {
    slug: "omc-typing-shala",
    title: "OMC + Typing Shala",
    emoji: "⌨️",
    icon: Keyboard,
    image: omcImage,
    duration: "3 months",
    short:
      "Office Management Course: master corporate admin tools and rapid, accurate data-entry mechanics.",
    overview:
      "Master essential workplace tools and lightning-fast data entry. This dual-focus program combines corporate administration skills with professional typing mastery. You will learn to navigate essential office software with ease while building the typing speed and accuracy required for high-efficiency data roles.",
    skills: [
      "Microsoft Word, Excel, PowerPoint",
      "Business communication",
      "Advanced typing mechanics",
      "Data management",
    ],
    careers:
      "Ideal for landing vital corporate support roles, including Office Administrator, Data Entry Specialist and Executive Assistant.",
    highlights: ["Daily typing sprints", "Excel automation basics", "Professional documents portfolio"],
  },
];

export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);

export const CONTACT = {
  phone: "+92 318 4759649",
  phoneHref: "tel:+923184759649",
  whatsapp: "https://wa.me/923184759649",
  email: "naeemtalha329@gmail.com",
  address: "Mian Channu, 58000, District Khanewal, Punjab, Pakistan",
};

export const CLASS_TIMINGS = [
  { label: "Batch A", time: "6:00 PM – 7:00 PM", days: "Monday – Sunday" },
  { label: "Batch B", time: "7:00 PM – 8:00 PM", days: "Monday – Sunday" },
  { label: "Batch C", time: "1:00 PM – 2:00 PM", days: "Monday – Sunday" },
];
