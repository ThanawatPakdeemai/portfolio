import Image from "next/image";
import { SOCIAL_DATA } from "@/constants/social";
import { IHome } from "@/interfaces/home.interface";
import { getAge } from "@/constants/age";
import { PageContent } from "@/components/PageContent";
import TabBoard from "@/components/atoms/board/TabBoard";
import DownloadIcon from "@/icons/DownloadIcon";

const RESUME_PDF = "/document/Resume-ThanawatPakdeemai.pdf";

const HomePage = async ({ params }: { params?: Promise<{ pages: IHome }> }) => {
  const { pages } = (await params) || { pages: "" as IHome };
  const age = getAge("1998/06/23");

  return (
    <main
      id="main-content"
      className="mx-auto max-w-360 px-4 py-6 sm:px-8 sm:py-12 xl:py-16"
    >
      <div className="grid items-start gap-6 xl:grid-cols-[22rem_1fr] xl:gap-8">
        <aside className="board overflow-hidden xl:sticky xl:top-8">
          <span className="tape" aria-hidden="true" />
          <div className="p-5 sm:p-7">
            <div className="flex items-center gap-5 xl:flex-col">
              <Image
                src="/avatar/Image_Me.avif"
                width={180}
                height={180}
                loading="eager"
                fetchPriority="high"
                alt="Thanawat Pakdeemai"
                className="licence-photo h-24 w-24 sm:h-32 sm:w-32 xl:h-44 xl:w-44"
              />
              <div>
                <h1 className="stencil text-paint text-[2.4rem] sm:text-[3rem]">
                  Thanawat
                  <br />
                  Pakdeemai
                </h1>
                <p className="text-amber mt-2 text-sm font-bold tracking-[0.14em] uppercase">
                  Frontend Developer
                </p>
              </div>
            </div>

            <a
              href={RESUME_PDF}
              target="_blank"
              rel="noopener noreferrer"
              className="plate mt-6 w-full"
            >
              <DownloadIcon width={20} height={20} aria-hidden="true" />
              Download Resume
            </a>

            {/* Phones get one-tap icons; wider screens get the full table */}
            <ul className="mt-5 grid grid-cols-4 gap-1.5 sm:hidden">
              {SOCIAL_DATA.map((s) => (
                <li key={s.title}>
                  <a
                    href={s.value}
                    target={s.value.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={`${s.title}: ${s.subTitle}`}
                    className="bg-enamel-raised border-steel text-amber hover:border-safety flex h-11 items-center justify-center rounded-[2px] border transition-colors"
                  >
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>

            <ul className="mt-6 hidden sm:block">
              {SOCIAL_DATA.map((s) => (
                <li key={s.title}>
                  <a
                    href={s.value}
                    target={s.value.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="spec-row"
                  >
                    <span className="spec-label">{s.title}</span>
                    <span className="spec-value truncate">{s.subTitle}</span>
                  </a>
                </li>
              ))}
              <li className="spec-row">
                <span className="spec-label">Age</span>
                <span className="spec-value" suppressHydrationWarning>
                  {age} years
                </span>
              </li>
            </ul>
          </div>
        </aside>

        <section className="board min-w-0 overflow-hidden">
          <span className="tape" aria-hidden="true" />
          <TabBoard activeTab={pages} />
          <PageContent page={pages} />
        </section>
      </div>
    </main>
  );
};

export default HomePage;
