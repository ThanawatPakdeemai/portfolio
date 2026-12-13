import DownloadIcon from "@/icons/DownloadIcon";
import Link from "next/link";
import { TABS_MENU } from "@/constants/menu";
import { IMenu } from "@/interfaces/home.interface";

export default function Menu({ activeTab }: IMenu) {
  return (
    <nav className="tabs" aria-label="Portfolio">
      {TABS_MENU.map(({ key, label }) => (
        <Link
          key={key}
          href={`/${key}`}
          scroll={false}
          aria-current={activeTab === key ? "page" : undefined}
        >
          {label}
        </Link>
      ))}
      <a
        className="download"
        href="/document/Resume-ThanawatPakdeemai.pdf"
        download
        aria-label="Download CV"
      >
        <DownloadIcon width={22} height={22} />
        <span>Download CV</span>
      </a>
    </nav>
  );
}
