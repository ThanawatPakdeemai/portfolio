import GitHubIcon from "@/icons/GitHubIcon";
import LinkedinIcon from "@/icons/LinkedinIcon";

export const SOCIAL_DATA = [
  {
    title: "Email",
    subTitle: "pkt.thanawat@gmail.com",
    value: "mailto:pkt.thanawat@gmail.com",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      >
        <rect x="1.5" y="4" width="21" height="16" rx="2" />
        <path d="m2 5 10 8 10-8" />
      </svg>
    ),
  },
  {
    title: "Phone",
    subTitle: "089-8742886",
    value: "tel:+66898742886",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      >
        <path d="M3 3Q5 1 6.5 2.5l3 4q1 1.5-1 3l-1 1q2 4 6 6l1-1q1.5-2 3-1l4 3Q23 19 21 21C15 27-3 9 3 3Z" />
      </svg>
    ),
  },
  {
    title: "GitHub",
    subTitle: "ThanawatPakdeemai",
    value: "https://github.com/ThanawatPakdeemai",
    icon: <GitHubIcon width={32} height={32} fill="currentColor" />,
  },
  {
    title: "LinkedIn",
    subTitle: "thanawat-pakdeemai",
    value: "https://www.linkedin.com/in/thanawat-pakdeemai/",
    icon: <LinkedinIcon width={25} height={25} fill="currentColor" />,
  },
];
