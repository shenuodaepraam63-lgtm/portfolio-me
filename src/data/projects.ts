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
    slug: "e7ketha",
    name: "E7ketha",
    nameAr: "احكيها",
    category: "Digital Publishing / Novel Platform",
    categoryAr: "منصة نشر رقمي / روايات",
    description:
      "A digital platform for discovering and exploring novels across different genres.",
    descriptionAr:
      "منصة رقمية لاكتشاف واستكشاف الروايات عبر أنواع مختلفة.",
    technologies: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS"],
    liveUrl: "https://e7ketha.com/",
    status: "live",
    image: "/images/projects/e7ketha.png",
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
      "A healthcare platform project focused on organizing medical digital services and information.",
    descriptionAr:
      "مشروع منصة رعاية صحية يركز على تنظيم الخدمات الطبية الرقمية والمعلومات.",
    technologies: ["Next.js", "React", "TypeScript", "Supabase"],
    status: "in-development",
    image: "/images/projects/med360.png",
  },
];
