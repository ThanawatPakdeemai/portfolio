import { IAboutMe } from "@/features/aboutMe/interfaces/aboutme.interfaces";

export const ABOUT_ME_DATA: IAboutMe[] = [
  {
    title: "UX/UI Design",
    subTitle:
      "Design intuitive interfaces with a focus on usability, clarity and visual quality.",
    icon: (
      <g strokeWidth="2.4">
        <path d="M16 33A24 24 0 0 1 37 12M43 12A24 24 0 0 1 64 33M19 12H37M43 12H61" />
        <path d="M13 9h6v6h-6zM37 9h6v6h-6zM61 9h6v6h-6zM13 33h6v6h-6zM61 33h6v6h-6z" />
        <path strokeWidth="3" d="m40 25 11 17-5 10v8H34v-8l-5-10zM40 26v16" />
        <circle cx="40" cy="43" r="2" />
      </g>
    ),
  },
  {
    title: "Web Development",
    subTitle:
      "Build fast, responsive web applications with React, Next.js and Tailwind CSS.",
    icon: (
      <>
        <rect x="4" y="6" width="72" height="56" rx="6" />
        <path d="M4 20h72M12 13h.5M19 13h.5M26 13h.5M29 34l-9 8 9 8m22-16 9 8-9 8M44 31l-8 22" />
      </>
    ),
  },
  {
    title: "SEO Marketing",
    subTitle:
      "Optimize web performance and search visibility to help products reach the right audience.",
    icon: (
      <>
        <circle cx="37" cy="29" r="24" />
        <path d="m54 46 17 16" strokeWidth="4" />
        <path
          d="M29 37v-5m8 5V26m8 11V19"
          strokeWidth="5"
          strokeLinecap="square"
        />
      </>
    ),
  },
  {
    title: "CI/CD DevOps",
    subTitle:
      "Set up and maintain automated build, test and deployment workflows for reliable delivery.",
    icon: (
      <path d="M19 52a13 13 0 1 1 0-26A21 21 0 0 1 60 24a14 14 0 0 1 3 28M27 46a13 13 0 0 1 24-7m0-7v8h-8M53 49a13 13 0 0 1-24 7m0 7v-8h8" />
    ),
  },
];

export const SKILLS_DATA = [
  "React",
  "Next.js",
  "Tailwind CSS",
  "TypeScript",
  "JavaScript",
  "Next-Auth",
  "Zustand",
  "Redux",
  "ChatGPT API",
  "PWA",
  "Ethereum",
  "Ant Design",
];
