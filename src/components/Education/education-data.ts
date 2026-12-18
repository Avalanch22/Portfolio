export type Tone = "blue" | "purple";

export interface EducationEntry {
  period: string;
  level: string;
  title: string;
  school: string;
  location: string;
  score: string;
  description: string;
  subjects: string[];
  tone: Tone;
  /** Two photos: they sit either side of the entry's text card on the spiral. */
  images: { src: string; alt: string }[];
}

/** Accent per tone, as plain colours (the spiral sets them inline). */
export const TONE_HEX: Record<Tone, string> = {
  blue: "#60a5fa",
  purple: "#a78bfa",
};

// Chronological: school → higher secondary → college. The spiral shows them in this order.
export const EDUCATION: EducationEntry[] = [
  {
    period: "2008 - 2018",
    level: "Secondary School",
    title: "Class X - General Sciences & Mathematics",
    school: "Army Public School, Bengdubi",
    location: "Bengdubi, India",
    score: "Percentage: 89.8%",
    description:
      "Gained fundamental knowledge across various subjects with a focus on core sciences and mathematics. Graduated with high academic distinction and built a strong base for future technical studies.",
    subjects: ["Core Mathematics", "General Sciences", "Information Technology", "English", "Social Sciences"],
    tone: "blue",
    images: [
      { src: "/education/edu-school-1.webp", alt: "Foundational Education & Schooling" },
      { src: "/education/edu-school-2.webp", alt: "Learning library and core study" },
    ],
  },
  {
    period: "2018 - 2020",
    level: "Higher Secondary",
    title: "Class XII - Science & Mathematics",
    school: "Army Public School, Bengdubi",
    location: "Bengdubi, India",
    score: "Percentage: 76.5%",
    description:
      "Focused on Science and Mathematics (PCM). Developed a strong analytical mindset, structured problem-solving skills, and deep curiosity for computing foundations.",
    subjects: ["Advanced Mathematics", "Physics", "Chemistry", "Computer Science", "Logical Reasoning"],
    tone: "purple",
    images: [
      { src: "/education/edu-highschool-1.webp", alt: "Analytical study and mathematics" },
      { src: "/education/edu-highschool-2.webp", alt: "Analytical workspace and scientific research" },
    ],
  },
  {
    period: "2020 - 2024",
    level: "Under Graduation",
    title: "Bachelor of Technology in Information Technology",
    school: "Siliguri Institute of Technology",
    location: "Siliguri, India",
    score: "CGPA: 9.18 / 10",
    description:
      "Specialized in Information Technology. Built comprehensive foundational knowledge in algorithms, data structures, and modern software engineering principles, leading into full-stack web and systems engineering.",
    subjects: [
      "Data Structures & Algorithms",
      "Full Stack Development",
      "Database Management Systems",
      "Software Engineering",
      "Operating Systems",
      "Computer Networks",
    ],
    tone: "blue",
    images: [
      { src: "/education/edu-college-1.webp", alt: "Software Engineering and Modern Development Setup" },
      { src: "/education/edu-college-2.webp", alt: "Campus Technical Collaboration" },
    ],
  },
];

/** "2008 - 2018" → "2008 – 2018" */
export const formatPeriod = (period: string) => period.replace(/\s*-\s*/, " – ");
