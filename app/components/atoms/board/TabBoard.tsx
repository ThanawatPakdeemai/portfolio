import Link from "next/link";
import { TABS_MENU } from "@/constants/menu";
import { IMenu } from "@/interfaces/home.interface";

const TabBoard = ({ activeTab }: IMenu) => {
  const active = TABS_MENU.find((t) => t.key === activeTab);

  return (
    <div className="border-steel border-b px-5 pt-6 pb-5 sm:px-8 sm:pt-8">
      <h2
        key={activeTab}
        className="stencil spray text-paint text-[3.25rem] sm:text-[4.5rem]"
      >
        {active?.label ?? "Not found"}
      </h2>
      <nav aria-label="Sections" className="tab-row mt-5">
        {TABS_MENU.map((tab) => (
          <Link
            key={tab.key}
            href={`/${tab.key}`}
            scroll={false}
            aria-current={tab.key === activeTab ? "page" : undefined}
            className="tab-plate"
          >
            {tab.label}
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default TabBoard;
