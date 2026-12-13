import { TABS_MENU } from "@/app/constants/menu";
import { IMenu } from "@/interfaces/home.interface";
import Link from "next/link";

const MenuDesktop = ({ activeTab }: IMenu) => {
  return (
    <nav className="container nav" aria-label="Main">
      <Link href="/" className="nav__mark" aria-label="Thanawat Pakdeemai, home">
        <span className="nav__mark-full">Thanawat Pakdeemai</span>
        <span className="nav__mark-short" aria-hidden="true">
          TP
        </span>
      </Link>
      <ul className="nav__links">
        {TABS_MENU.map((_tab) => {
          const isActive = activeTab === _tab.key;
          return (
            <li key={_tab.key}>
              <Link
                href={`/${_tab.key}`}
                scroll={false}
                className="nav__link"
                aria-current={isActive ? "page" : undefined}
              >
                {_tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default MenuDesktop;
