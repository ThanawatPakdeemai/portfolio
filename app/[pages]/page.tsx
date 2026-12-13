import { getAge } from "@/constants/age";
import UserIcon from "@/icons/UserIcon";
import Image from "next/image";
import { SOCIAL_DATA } from "@/constants/social";
import { IHome } from "@/interfaces/home.interface";
import Menu from "@/components/atoms/nav/Menu";
import GoldWave from "@/components/GoldWave";
import { PageContent } from "@/components/PageContent";

const HomePage = async ({ params }: { params?: Promise<{ pages: IHome }> }) => {
  const pages = (await params)?.pages ?? "";

  return (
    <>
      <header className="profile">
        <div className="banner">
          <GoldWave />
          <Image
            src="/avatar/avatar.webp"
            width={853}
            height={1280}
            unoptimized
            loading="eager"
            fetchPriority="high"
            alt="Thanawat Pakdeemai"
          />
          <div className="identity">
            <h1>
              Thanawat <br />
              Pakdeemai
            </h1>
            <p>Frontend Developer</p>
          </div>
        </div>
        <div className="social">
          {SOCIAL_DATA.map(({ title, subTitle, value, icon }) => (
            <a
              key={title}
              href={value}
              aria-label={`${title} — ${subTitle}`}
              title={subTitle}
              target={value.startsWith("https:") ? "_blank" : undefined}
              rel="noopener noreferrer"
            >
              {icon}
              {subTitle}
            </a>
          ))}
          <span>
            <UserIcon fill="currentColor" /> Age: {getAge("1998/06/23")}
          </span>
        </div>
      </header>
      <Menu activeTab={pages} />
      <main id="main-content">
        <PageContent page={pages} />
      </main>
    </>
  );
};

export default HomePage;
