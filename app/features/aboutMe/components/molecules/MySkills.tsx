import { SKILLS_DATA } from "@/features/aboutMe/constants/aboutMe";

const MySkills = () => {
  return (
    <ul className="skills">
      {SKILLS_DATA.map((_s) => (
        <li className="skills__item" key={_s.name}>
          <span className="skills__logo">{_s.icon}</span>
          {_s.name}
        </li>
      ))}
    </ul>
  );
};

export default MySkills;
