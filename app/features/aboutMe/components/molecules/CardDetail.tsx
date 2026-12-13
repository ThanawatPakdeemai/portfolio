import { ABOUT_ME_DATA } from "@/features/aboutMe/constants/aboutMe";

const CardDetail = () => {
  return (
    <ul className="mt-5 grid gap-x-10 xl:grid-cols-2">
      {ABOUT_ME_DATA.map((a) => (
        <li
          key={a.title}
          className="border-steel grid grid-cols-[3rem_1fr] gap-4 border-t py-5"
        >
          <span className="text-amber" aria-hidden="true">
            {a.icon}
          </span>
          <div>
            <h4 className="text-paint text-xl font-bold">{a.title}</h4>
            <p className="text-paint-dim mt-1.5 max-w-[60ch] leading-relaxed">
              {a.subTitle}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default CardDetail;
