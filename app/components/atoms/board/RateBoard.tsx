import Link from "next/link";
import { TABS_MENU } from "@/constants/menu";
import { IMenu } from "@/interfaces/home.interface";
import FlapTitle from "@/components/atoms/board/FlapTitle";
import { PORTFOLIO_DATA } from "@/features/portfolio/constants/portfolio";

// Real figures only: bio (5 years), resume (SEO 100/100), portfolio count.
const RATES = [
  { value: "5", unit: "yrs", label: "Frontend experience" },
  { value: "100", unit: "/100", label: "SEO score" },
  { value: String(PORTFOLIO_DATA.length), unit: "live", label: "Side projects" },
];

const RateBoard = ({ activeTab }: IMenu) => {
  const active = TABS_MENU.find((t) => t.key === activeTab);

  return (
    <div className="board">
      <FlapTitle text={(active?.label ?? "Not found").toUpperCase()} />
      <dl className="rates">
          {RATES.map((r) => (
            <div key={r.label} className="rate">
              <dt className="rate-label">{r.label}</dt>
              <dd className="rate-value">
                {r.value}
                <span className="rate-unit">{r.unit}</span>
              </dd>
            </div>
          ))}
      </dl>
      <nav aria-label="Sections" className="tab-row">
        {TABS_MENU.map((tab) => (
          <Link
            key={tab.key}
            href={`/${tab.key}`}
            scroll={false}
            aria-current={tab.key === activeTab ? "page" : undefined}
            className="tab-cell"
          >
            {tab.label}
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default RateBoard;
