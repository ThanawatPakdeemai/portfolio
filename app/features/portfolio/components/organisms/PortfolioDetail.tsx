import { PORTFOLIO_DATA } from "@/features/portfolio/constants/portfolio";
import CardPreview from "@/features/portfolio/components/molecules/CardPreview";

const PortfolioDetail = () => {
  return (
    <section className="hero-index">
      <div className="container">
        <div className="hero-index__head">
          <h1>Portfolio</h1>
          <p className="lead">
            Five live sites; open any screenshot to try one.
          </p>
        </div>
        <ol className="work">
          {PORTFOLIO_DATA.map((_p, i) => {
            const host = new URL(_p.href).host;
            return (
              <li className="work__item" key={_p.href}>
                <div className="work__meta">
                  <p className="work__host">{host}</p>
                  <a
                    className="work__link"
                    href={_p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open the live site
                    <span className="visually-hidden"> {host}</span>
                  </a>
                </div>
                <CardPreview
                  imageSrc={_p.imageSrc}
                  altText={_p.altText}
                  width={_p.width}
                  height={_p.height}
                  href={_p.href}
                  priority={i === 0}
                />
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default PortfolioDetail;
