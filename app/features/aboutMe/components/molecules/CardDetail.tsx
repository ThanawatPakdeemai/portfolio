import { ABOUT_ME_DATA } from "@/features/aboutMe/constants/aboutMe";

const CardDetail = () => (
  <div className="specialties">
    {ABOUT_ME_DATA.map(({ icon, title, subTitle }) => (
      <article className="specialty" key={title}>
        <svg
          aria-hidden="true"
          viewBox="0 0 80 68"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {icon}
        </svg>
        <div>
          <h3>{title}</h3>
          <p>{subTitle}</p>
        </div>
      </article>
    ))}
  </div>
);
export default CardDetail;
