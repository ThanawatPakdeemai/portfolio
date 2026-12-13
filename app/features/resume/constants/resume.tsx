import {
  IEducation,
  IExperience,
} from "@/features/resume/interfaces/resume.interface";

export const EXPERIENCE_DATA: IExperience = {
  title: "Experience",
  data: [
    {
      company: "Kos Design Co., Ltd.",
      duration: "JUNE 2022 - SEPTEMBER 2026",
      detail: [
        {
          task: `Developed CMS-based websites for various clients, including King Power Mahanakhon, BDMS, Viriyah Insurance, Naraya, Monsoon Wind Asia, and others.`,
        },
        {
          task: `Designed and developed email templates for professional business communication.`,
        },
        {
          task: `Developed a unified AI prompt platform integrating Claude, Gemini, and ChatGPT.`,
        },
        {
          task: `Enhanced website capabilities with Service Workers, Progressive Web App (PWA) features, and SEO optimization (score of 100/100).`,
        },
        {
          task: `Implemented wallet-based authentication using MetaMask and NextAuth.js.`,
        },
        {
          task: `Developed gamified reward features for cryptocurrency deposit and withdrawal transactions.`,
        },
        {
          task: `Integrated MetaMask cryptocurrency wallets with the company's native token (NAKA) data.`,
        },
        {
          task: `Redesigned and migrated the website from React.js to Next.js using TypeScript.`,
        },
        {
          task: `Developed an administrative dashboard with CRUD functionality for data and system management.`,
        },
        {
          task: `Provided technical user support, troubleshooting, and production deployment`,
        },
      ],
    },
    {
      company: "Swift Dynamics Co., Ltd.",
      duration: "MAY 2021 - JUNE 2022",
      detail: [
        {
          task: "Developed a team task tracking feature using a drag-and-drop format, inspired by Jira.",
        },
        {
          task: "Developed an internal document and file upload system.",
        },
        {
          task: "Developed a document tracking and notification system.",
        },
        {
          task: "Designed the UI/UX for a product platform.",
        },
        {
          task: "Developed responsive dashboard layouts with dark mode support.",
        },
        {
          task: "Implemented multilingual support and localization.",
        },
      ],
    },
  ],
};

export const EDUCATTION_DATA: IEducation = {
  title: "Education",
  university: "Prince of Songkla University, Hat Yai",
  duration: "2017 - 2021",
  degree: "Bachelor of Science; Major: Computer Science",
};

