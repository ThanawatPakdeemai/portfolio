import { ReactElement } from "react";
import EmailIcon from "@/icons/EmailIcon";
import TelephoneIcon from "@/icons/TelephoneIcon";
import GitHubIcon from "@/icons/GitHubIcon";
import LinkedinIcon from "@/icons/LinkedinIcon";

interface ISocial {
  title: string;
  subTitle: string;
  icon: ReactElement;
  value: string;
}

export const SOCIAL_DATA: ISocial[] = [
  {
    title: "Email",
    subTitle: "pkt.thanawat@gmail.com",
    value: "mailto:pkt.thanawat@gmail.com",
    icon: <EmailIcon className="h-5 w-5" fill="currentColor" />,
  },
  {
    title: "Phone",
    subTitle: "089-8742886",
    value: "tel:+66898742886",
    icon: <TelephoneIcon className="h-5 w-5" stroke="currentColor" />,
  },
  {
    title: "Github",
    subTitle: "ThanawatPakdeemai",
    value: "https://github.com/ThanawatPakdeemai",
    icon: <GitHubIcon className="h-5 w-5" fill="currentColor" />,
  },
  {
    title: "Linkedin",
    subTitle: "thanawat-pakdeemai",
    value: "https://www.linkedin.com/in/thanawat-pakdeemai/",
    icon: <LinkedinIcon className="h-5 w-5" fill="currentColor" />,
  },
];
