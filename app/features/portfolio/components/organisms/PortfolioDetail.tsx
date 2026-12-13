import { PORTFOLIO_DATA } from "@/features/portfolio/constants/portfolio";
import CardPreview from "@/features/portfolio/components/molecules/CardPreview";

const PortfolioDetail = () => {
  return (
    <div className="p-5 sm:p-8">
      <p className="text-parchment-dim max-w-[60ch]">
        Live side projects. Each project opens the live site in a new tab.
      </p>
      <ul className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-3">
        {PORTFOLIO_DATA.map((p, i) => (
          <li key={p.href}>
            <CardPreview {...p} priority={i === 0} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PortfolioDetail;
