import { PORTFOLIO_DATA } from "@/features/portfolio/constants/portfolio";
import CardPreview from "@/features/portfolio/components/molecules/CardPreview";

const PortfolioDetail = () => (
  <section>
    <h2 className="section-title mb-5 ml-3">Portfolio</h2>
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {PORTFOLIO_DATA.map((project, i) => (
        <CardPreview key={project.href} {...project} priority={i === 0} />
      ))}
    </div>
  </section>
);

export default PortfolioDetail;
