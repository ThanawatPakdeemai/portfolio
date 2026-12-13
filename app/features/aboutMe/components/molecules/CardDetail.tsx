import { ABOUT_ME_DATA } from "@/features/aboutMe/constants/aboutMe";

const CardDetail = () => {
  return (
    <ul className="rows">
      {ABOUT_ME_DATA.map((_a) => (
        <li className="rows__item" key={_a.title}>
          <div className="rows__title">
            <span className="rows__icon">{_a.icon}</span>
            <h3>{_a.title}</h3>
          </div>
          <p className="rows__text">{_a.subTitle}</p>
        </li>
      ))}
    </ul>
  );
};

export default CardDetail;
