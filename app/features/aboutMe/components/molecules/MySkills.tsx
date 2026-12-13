import { SKILLS_DATA } from "@/features/aboutMe/constants/aboutMe";

const MySkills = () => {
  return (
    <ul className="tray mt-4">
      {SKILLS_DATA.map((s) => (
        <li key={s.name} className="tray-piece">
          {s.icon}
          <span className="tray-label">{s.name}</span>
        </li>
      ))}
    </ul>
  );
};

export default MySkills;
