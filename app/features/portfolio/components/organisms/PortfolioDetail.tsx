import { PORTFOLIO_DATA } from "@/features/portfolio/constants/portfolio";
import CardPreview from "@/features/portfolio/components/molecules/CardPreview";

const PortfolioDetail = () => {
  return (
    <div className="p-5 sm:p-8">
      <p className="text-paint-dim max-w-[60ch]">
        Live side projects. Each one opens the running site in a new tab.
      </p>
      <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 2xl:grid-cols-3">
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
