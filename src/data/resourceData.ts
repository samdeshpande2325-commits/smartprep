
export interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'pdf' | 'video' | 'link';
  category: string; // 'JEE' | 'NEET' | 'GATE' | 'CAT' | 'UPSC' | 'PGCET'
  topic: string;
  fileSize?: string;
  duration?: string;
  thumbnail?: string;
  internalPath: string;
  isLatest: boolean;
  quality: 'Standard' | 'Premium' | 'Official';
}

export const resourceLibrary: Resource[] = [
  // JEE Resources
  {
    id: "jee-phys-01",
    title: "JEE Physics: 15-Year Solved Papers",
    description: "Complete collection of Physics problems from JEE Main & Advanced (2010-2025) with detailed step-by-step solutions.",
    type: "pdf",
    category: "JEE",
    topic: "Physics",
    fileSize: "12.4 MB",
    internalPath: "/resources/jee/physics-solved-papers-2025.pdf",
    isLatest: true,
    quality: "Official"
  },
  {
    id: "jee-math-handbook",
    title: "The Ultimate JEE Mathematics Handbook",
    description: "Compact formula guide and shortcut techniques for Calculus, Algebra, and Coordinate Geometry.",
    type: "pdf",
    category: "JEE",
    topic: "Mathematics",
    fileSize: "8.1 MB",
    internalPath: "/resources/jee/math-handbook-shortcuts.pdf",
    isLatest: true,
    quality: "Premium"
  },
  {
    id: "jee-chem-vid",
    title: "Organic Chemistry: Master Reaction Mechanisms",
    description: "A 4-hour masterclass on named reactions and their mechanisms for JEE Advanced preparation.",
    type: "video",
    category: "JEE",
    topic: "Chemistry",
    duration: "4h 15m",
    internalPath: "/resources/jee/organic-mechanisms-v1",
    isLatest: true,
    quality: "Premium"
  },

  // NEET Resources
  {
    id: "neet-bio-ncert",
    title: "NEET Biology: NCERT High-Yield Notes",
    description: "Line-by-line summary of NCERT Biology textbooks with integrated previous year questions.",
    type: "pdf",
    category: "NEET",
    topic: "Biology",
    fileSize: "15.8 MB",
    internalPath: "/resources/neet/biology-ncert-high-yield.pdf",
    isLatest: true,
    quality: "Official"
  },
  {
    id: "neet-phys-map",
    title: "NEET Physics Mindmaps (Unit-wise)",
    description: "Visual mindmaps for all major Physics concepts from Kinematics to Modern Physics.",
    type: "pdf",
    category: "NEET",
    topic: "Physics",
    fileSize: "6.5 MB",
    internalPath: "/resources/neet/physics-mindmaps.pdf",
    isLatest: false,
    quality: "Premium"
  },

  // GATE Resources
  {
    id: "gate-os-master",
    title: "GATE CS: Operating Systems Master Guide",
    description: "Comprehensive study material on Process Sync, Memory Management, and File Systems for GATE CSE.",
    type: "pdf",
    category: "GATE",
    topic: "Computer Science",
    fileSize: "9.2 MB",
    internalPath: "/resources/gate/os-master-guide.pdf",
    isLatest: true,
    quality: "Premium"
  },
  {
    id: "gate-maths-solved",
    title: "GATE Engineering Mathematics Solved Papers",
    description: "Last 20 years of Engineering Maths questions from all branches with simplified explanations.",
    type: "pdf",
    category: "GATE",
    topic: "Mathematics",
    fileSize: "11.0 MB",
    internalPath: "/resources/gate/engg-maths-solutions.pdf",
    isLatest: true,
    quality: "Official"
  },

  // CAT Resources
  {
    id: "cat-qa-tricks",
    title: "CAT Quant: 100 Shortcut Tricks",
    description: "Proven time-saving methods for Arithmetic, Algebra, and Geometry in the CAT exam.",
    type: "pdf",
    category: "CAT",
    topic: "Quantitative Aptitude",
    fileSize: "4.8 MB",
    internalPath: "/resources/cat/quant-shortcuts.pdf",
    isLatest: true,
    quality: "Premium"
  },
  {
    id: "cat-lrdi-sets",
    title: "CAT LRDI: 300+ Solved Caselets",
    description: "A massive collection of Logical Reasoning and Data Interpretation sets with video solution links.",
    type: "pdf",
    category: "CAT",
    topic: "LRDI",
    fileSize: "22.5 MB",
    internalPath: "/resources/cat/lrdi-caselets.pdf",
    isLatest: true,
    quality: "Official"
  },

  // UPSC Resources
  {
    id: "upsc-polity-lax",
    title: "Indian Polity: Quick Revision Notes",
    description: "Summarized notes from Laxmikanth, focusing on historical background, fundamental rights, and parliament.",
    type: "pdf",
    category: "UPSC",
    topic: "Polity",
    fileSize: "7.4 MB",
    internalPath: "/resources/upsc/indian-polity-summary.pdf",
    isLatest: true,
    quality: "Premium"
  },
  {
    id: "upsc-eco-2025",
    title: "Economic Survey 2024-25 Summary",
    description: "Crucial insights from the latest Economic Survey for UPSC CSE Mains and Prelims.",
    type: "pdf",
    category: "UPSC",
    topic: "Economics",
    fileSize: "5.2 MB",
    internalPath: "/resources/upsc/eco-survey-summary.pdf",
    isLatest: true,
    quality: "Official"
  },

  // PGCET Resources
  {
    id: "pgcet-mba-prev",
    title: "PGCET MBA: Last 10 Year Papers",
    description: "Archive of previous year entrance papers for Karnataka PGCET MBA admissions.",
    type: "pdf",
    category: "PGCET",
    topic: "Business Administration",
    fileSize: "14.1 MB",
    internalPath: "/resources/pgcet/mba-previous-papers.pdf",
    isLatest: true,
    quality: "Official"
  },

  // KCET Resources
  {
    id: "kcet-pcm-formula",
    title: "KCET PCM: Ultimate Formula Sheet",
    description: "Quick revision guide for Physics, Chemistry, and Mathematics specifically tailored for Karnataka CET.",
    type: "pdf",
    category: "KCET",
    topic: "PCM",
    fileSize: "5.4 MB",
    internalPath: "/resources/kcet/pcm-formula-sheet.pdf",
    isLatest: true,
    quality: "Premium"
  },
  {
    id: "kcet-bio-solved",
    title: "KCET Biology: 10-Year Solved Papers",
    description: "Detailed solutions for Biology papers from 2015 to 2025 to help you master the CET pattern.",
    type: "pdf",
    category: "KCET",
    topic: "Biology",
    fileSize: "8.9 MB",
    internalPath: "/resources/kcet/biology-solved-2025.pdf",
    isLatest: true,
    quality: "Official"
  }
];
