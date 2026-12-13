import Image from "next/image";
import { SOCIAL_DATA } from "@/constants/social";
import { IHome } from "@/interfaces/home.interface";
import { getAge } from "@/constants/age";
import { PageContent } from "@/components/PageContent";
import RateBoard from "@/components/atoms/board/RateBoard";
import DownloadIcon from "@/icons/DownloadIcon";
import DateIcon from "@/icons/DateIcon";

const RESUME_PDF = "/document/Resume-ThanawatPakdeemai.pdf";

const HomePage = async ({ params }: { params?: Promise<{ pages: IHome }> }) => {
  const { pages } = (await params) || { pages: "" as IHome };
  const age = getAge("1998/06/23");

  return (
    <main
      id="main-content"
      className="mx-auto max-w-[90rem] px-4 py-6 sm:px-8 sm:py-12 xl:py-16"
    >
      <div className="grid items-start gap-6 xl:grid-cols-[22rem_1fr] xl:gap-8">
        <aside className="plaque xl:sticky xl:top-8">
          <div className="flex items-center gap-5 xl:flex-col xl:items-start">
            <Image
              src="/avatar/Image_Me.avif"
              width={180}
              height={180}
              loading="eager"
              fetchPriority="high"
              alt="Thanawat Pakdeemai"
              className="plaque-photo h-24 w-24 sm:h-32 sm:w-32 xl:h-44 xl:w-44"
            />
            <div>
              <h1 className="font-display text-parchment text-[2rem] leading-[0.95] font-extrabold tracking-[0.01em] uppercase sm:text-[2.6rem]">
                Thanawat
                <br />
                Pakdeemai
              </h1>
              <p className="text-gold mt-2 text-sm font-semibold tracking-[0.12em] uppercase">
                Frontend Developer
              </p>
            </div>
          </div>

          <a
            href={RESUME_PDF}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold mt-6 w-full"
          >
            <DownloadIcon width={20} height={20} aria-hidden="true" />
            Download Resume
          </a>

          <div className="rule mt-6" />

          {/* Phones get one-tap icons; wider screens get the full list */}
          <ul className="mt-4 flex gap-2 sm:hidden">
            {SOCIAL_DATA.map((s) => (
              <li key={s.title} className="flex-1">
                <a
                  href={s.value}
                  target={s.value.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={`${s.title}: ${s.subTitle}`}
                  className="plaque-icon hover:bg-counter-raised hover:text-gold-bright h-11 w-full transition-colors"
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>

          <ul className="mt-4 hidden flex-col gap-1 sm:flex">
            {SOCIAL_DATA.map((s) => (
              <li key={s.title}>
                <a
                  href={s.value}
                  target={s.value.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="plaque-row"
                >
                  <span className="plaque-icon">{s.icon}</span>
                  <span className="min-w-0">
                    <span className="plaque-label block">{s.title}</span>
                    <span className="plaque-value block">{s.subTitle}</span>
                  </span>
                </a>
              </li>
            ))}
            <li className="plaque-row">
              <span className="plaque-icon">
                <DateIcon className="h-5 w-5" stroke="currentColor" />
              </span>
              <span>
                <span className="plaque-label block">Age</span>
                <span className="plaque-value block" suppressHydrationWarning>
                  {age} years
                </span>
              </span>
            </li>
          </ul>
        </aside>

        <section className="counter min-w-0">
          <RateBoard activeTab={pages} />
          <PageContent page={pages} />
        </section>
      </div>
    </main>
  );
};

export default HomePage;
