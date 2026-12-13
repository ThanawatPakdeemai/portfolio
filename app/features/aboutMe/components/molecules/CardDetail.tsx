import { ABOUT_ME_DATA } from "@/features/aboutMe/constants/aboutMe";

const CardDetail = () => {
  return (
    <ul className="ledger mt-4 grid gap-x-10 xl:grid-cols-2">
      {ABOUT_ME_DATA.map((a) => (
        <li key={a.title}>
          <span className="text-gold" aria-hidden="true">
            {a.icon}
          </span>
          <div>
            <h4 className="font-display text-parchment text-2xl leading-tight font-bold tracking-[0.02em]">
              {a.title}
            </h4>
            <p className="text-parchment-dim mt-1.5 max-w-[60ch] leading-relaxed">
              {a.subTitle}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default CardDetail;
