import { SOCIAL_DATA } from "@/constants/social";
import { IHome } from "@/interfaces/home.interface";
import { MenuDesktop } from "@/components/registry/componentRegistry";
import { PageContent } from "@/components/PageContent";

const CONTACT_LINKS = SOCIAL_DATA.filter((_s) => _s.title !== "Age");

const HomePage = async ({ params }: { params?: Promise<{ pages: IHome }> }) => {
  const { pages } = (await params) || { pages: "" as IHome };

  return (
    <>
      <header className="site-head">
        <MenuDesktop activeTab={pages} />
      </header>

      <main id="main-content" role="main">
        <PageContent page={pages} />
      </main>

      <footer className="site-foot">
        <div className="container site-foot__grid">
          <div className="site-foot__sign">
            <p className="site-foot__name">Thanawat Pakdeemai</p>
            <p className="site-foot__role">Frontend Developer</p>
          </div>
          <ul className="site-foot__links">
            {CONTACT_LINKS.map((_s) => (
              <li key={_s.title}>
                <a
                  href={_s.value}
                  target={_s.value.startsWith("http") ? "_blank" : undefined}
                  rel={
                    _s.value.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                >
                  <span className="site-foot__label">{_s.title}</span>
                  {_s.subTitle}
                </a>
              </li>
            ))}
            <li>
              <a
                href="/document/Resume-ThanawatPakdeemai.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="site-foot__label">Resume</span>
                Download CV/Resume
              </a>
            </li>
          </ul>
          <p className="site-foot__legal">
            © {new Date().getFullYear()} Thanawat Pakdeemai
          </p>
        </div>
      </footer>
    </>
  );
};

export default HomePage;
