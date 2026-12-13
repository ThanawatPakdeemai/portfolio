import { ReactElement } from "react";
import EmailIcon from "@/icons/EmailIcon";
import TelephoneIcon from "@/icons/TelephoneIcon";
import GitHubIcon from "@/icons/GitHubIcon";
import DateIcon from "@/icons/DateIcon";
import LinkedinIcon from "@/icons/LinkedinIcon";

interface ISocial {
  title: string;
  subTitle: string;
  icon: string | ReactElement;
  value: string;
}

export const SOCIAL_DATA: ISocial[] = [
  {
    title: "Email",
    subTitle: "pkt.thanawat@gmail.com",
    value: "mailto:pkt.thanawat@gmail.com",
    icon: <EmailIcon className="social-icons-rotate absolute" fill="currentColor" />,
  },
  {
    title: "Phone",
    subTitle: "089-8742886",
    value: "tel:+66898742886",
    icon: (
      <TelephoneIcon
        className="social-icons-rotate absolute h-5 w-5"
        stroke="currentColor"
      />
    ),
  },
  {
    title: "Github",
    subTitle: "ThanawatPakdeemai",
    value: "https://github.com/ThanawatPakdeemai",
    icon: (
      <GitHubIcon
        className="social-icons-rotate absolute h-7 w-7"
        fill="currentColor"
      />
    ),
  },
  {
    title: "Linkedin",
    subTitle: "thanawat-pakdeemai",
    value: "https://www.linkedin.com/in/thanawat-pakdeemai/",
    icon: (
      <LinkedinIcon
        className="social-icons-rotate absolute h-5 w-5"
        fill="currentColor"
      />
    ),
  },
  {
    title: "Age",
    subTitle: `${new Date().getFullYear() - 1998} year`,
    value: `${new Date().getFullYear() - 1998} year`,
    icon: (
      <DateIcon
        className="social-icons-rotate absolute h-5 w-5"
        stroke="currentColor"
      />
    ),
  },
];
