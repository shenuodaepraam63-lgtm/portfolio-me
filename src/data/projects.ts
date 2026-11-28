export interface Project {
  id: string;
  slug: string;
  name: string;
  nameAr: string;
  category: string;
  categoryAr: string;
  description: string;
  descriptionAr: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  status: "live" | "in-development";
  image?: string;
}

export const projects: Project[] = [
  {
    id: "1",
    slug: "hob-story",
    name: "HOB Story",
    nameAr: "HOB Story",
    category: "Digital Memory Experiences",
    categoryAr: "تجارب وذكريات رقمية",
    description:
      "A private digital storytelling experience for memories, messages, music, and meaningful occasions.",
    descriptionAr:
      "تجربة رقمية خاصة تجمع الذكريات والرسائل والموسيقى والمناسبات في حكاية واحدة.",
    technologies: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS"],
    liveUrl: "https://hob-story.vercel.app/",
    status: "live",
    image: "/images/projects/hob-story.png",
  },
  {
    id: "2",
    slug: "e3rafni",
    name: "E3rafni",
    nameAr: "اعرفني",
    category: "Interactive Web Application",
    categoryAr: "تطبيق ويب تفاعلي",
    description:
      "An interactive quiz platform that allows users to create and share personal quizzes and discover how well friends know them.",
    descriptionAr:
      "منصة اختبارات تفاعلية تتيح للمستخدمين إنشاء ومشاركة اختبارات شخصية واكتشاف مدى معرفة الأصدقاء بهم.",
    technologies: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS"],
    liveUrl: "https://e3rafni.vercel.app/",
    status: "live",
    image: "/images/projects/e3rafni.png",
  },
  {
    id: "3",
    slug: "muqatshop",
    name: "Muqatshop",
    nameAr: "مقاط شوب",
    category: "E-commerce",
    categoryAr: "تجارة إلكترونية",
    description:
      "An online store designed to manage products, customer experiences, and orders.",
    descriptionAr:
      "متجر إلكتروني مصمم لإدارة المنتجات وتجارب العملاء والطلبات.",
    technologies: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS"],
    status: "live",
    liveUrl: "https://muqatshop.vercel.app/",
    image: "/images/projects/muqatshop.png",
  },
  {
    id: "4",
    slug: "med360",
    name: "Med360",
    nameAr: "ميد 360",
    category: "Healthcare Technology",
    categoryAr: "تكنولوجيا الرعاية الصحية",
    description:
      "A medical learning ecosystem for lectures, exams, AI study tools, clinical simulations, and student planning.",
    descriptionAr:
      "منظومة تعليم طبي للمحاضرات والامتحانات وأدوات الذكاء الاصطناعي والمحاكاة السريرية وتنظيم الدراسة.",
    technologies: ["Next.js", "React", "TypeScript", "Supabase"],
    status: "in-development",
    liveUrl: "https://med360-pi.vercel.app/",
    image: "/images/projects/med360.png",
  },
];
