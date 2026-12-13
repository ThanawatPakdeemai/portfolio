import dynamic from "next/dynamic";
import Image from "next/image";
import { TabLoadingSkeleton } from "@/components/ui/LoadingSkeleton";
import { SOCIAL_DATA } from "@/constants/social";
import { getAge } from "@/constants/age";

const CardDetail = dynamic(
  () => import("@/features/aboutMe/components/molecules/CardDetail"),
  { loading: () => <TabLoadingSkeleton /> },
);
const MySkills = dynamic(
  () => import("@/features/aboutMe/components/molecules/MySkills"),
  { loading: () => <TabLoadingSkeleton /> },
);

const AboutMeDetail = () => {
  const age = getAge("1998/06/23");

  return (
    <>
      <section className="hero-stage">
        <div className="container hero-stage__grid">
          <div className="hero-stage__text">
            <h1>Thanawat Pakdeemai</h1>
            <p className="lead">
              Frontend Developer with five years in React, Next.js and Tailwind
              CSS.
            </p>
            <div className="actions">
              <a className="btn" href="mailto:pkt.thanawat@gmail.com">
                Email me
              </a>
              <a
                className="btn btn--quiet"
                href="/document/Resume-ThanawatPakdeemai.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Download CV
              </a>
            </div>
          </div>
          <figure className="portrait">
            <Image
              src="/avatar/avatar.webp"
              width={853}
              height={1280}
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 60rem) 34vw, 80vw"
              alt="Portrait of Thanawat Pakdeemai"
            />
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="container split-text">
          <h2>About me</h2>
          <div className="split-text__body">
            <p className="lead">
              Experienced Frontend Developer with 5 years of specialized
              experience in building responsive and user-friendly web
              applications. Proficient in React, Next.js, Tailwind CSS, and
              other frontend technologies. Known for being a diligent and
              resilient professional who thrives in high-pressure environments.
              Passionate about learning new techniques and committed to
              knowledge sharing within teams.
            </p>
            <dl className="facts">
              {SOCIAL_DATA.map((_s) => (
                <div key={_s.title} className="facts__row">
                  <dt>{_s.title}</dt>
                  <dd suppressHydrationWarning>
                    {_s.title === "Age" ? (
                      `${age} year`
                    ) : (
                      <a
                        href={_s.value}
                        target={
                          _s.value.startsWith("http") ? "_blank" : undefined
                        }
                        rel={
                          _s.value.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                      >
                        {_s.subTitle}
                      </a>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="section section--band">
        <div className="container">
          <h2 className="section__head">What I&rsquo;m doing</h2>
          <CardDetail />
        </div>
      </section>

      <section className="section">
        <div className="container split-text">
          <h2>Skills</h2>
          <MySkills />
        </div>
      </section>
    </>
  );
};

export default AboutMeDetail;
