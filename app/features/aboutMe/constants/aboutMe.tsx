import dynamic from "next/dynamic";
import { IAboutMe } from "@/features/aboutMe/interfaces/aboutme.interfaces";

const ResponsiveIcon = dynamic(() => import("@/icons/ResponsiveIcon"));
const WebSEOIcon = dynamic(() => import("@/icons/WebSEOIcon"));
const DesignIcon = dynamic(() => import("@/icons/DesignIcon"));
const ServerIcon = dynamic(() => import("@/icons/ServerIcon"));

const width = "40px";
const height = "40px";
const fill = "currentColor";


export const ABOUT_ME_DATA: IAboutMe[] = [
  {
    title: "UX/UI Design",
    subTitle:
      "I have experience in designing beautiful and user-centric UX/UI that meets user requirements and expectations. I can create designs tailored to specific project needs while maintaining both aesthetics and functionality.",
    icon: <DesignIcon width={width} height={height} fill={fill} />,
  },
  {
    title: "Web Development",
    subTitle:
      "I have extensive experience in web development using modern tools and frameworks such as Next.js and React. I am able to work collaboratively in a team environment and manage my time effectively to meet deadlines.",
    icon: <ResponsiveIcon width={width} height={height} fill={fill} />,
  },
  {
    title: "SEO Marketing",
    subTitle:
      "I have experience in SEO website optimization, helping to improve your website’s visibility, attract more visitors, and make it more engaging for your target audience.",
    icon: <WebSEOIcon width={width} height={height} fill={fill} />,
  },
  {
    title: "CI/CD DevOps",
    subTitle:
      "I am experienced in setting up CI/CD pipelines to deploy websites. I also provide support, troubleshooting, and maintenance to resolve website issues.",
    icon: <ServerIcon width={width} height={height} fill={fill} />,
  },
];

export const SPECIALTIES_DATA: (Omit<IAboutMe, "icon"> & { stack: string })[] = [
  {
    title: "Web3 Wallet Auth",
    stack: "MetaMask · NextAuth.js · NAKA",
    subTitle:
      "MetaMask sign-in with NextAuth.js, wired to the company's NAKA token data.",
  },
  {
    title: "Crypto Rewards",
    stack: "Deposit · Withdrawal · Gamification",
    subTitle:
      "Gamified reward features for cryptocurrency deposit and withdrawal transactions.",
  },
  {
    title: "AI Prompt Platform",
    stack: "Claude · Gemini · ChatGPT",
    subTitle: "One platform that brings Claude, Gemini and ChatGPT together.",
  },
];

export const SKILLS_DATA: { name: string }[] = [
  { name: "JavaScript" },
  { name: "TypeScript" },
  { name: "Tailwind CSS" },
  { name: "Next.js" },
  { name: "Next-Auth" },
  { name: "React" },
  { name: "Zustand" },
  { name: "Redux" },
  { name: "ChatGPT API" },
  { name: "PWA" },
  { name: "Ethereum" },
  { name: "Ant Design" },
];
