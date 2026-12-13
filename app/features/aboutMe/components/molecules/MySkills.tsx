import { SKILLS_DATA } from "@/features/aboutMe/constants/aboutMe";

const MySkills = () => {
  return (
    <ul className="skill-grid mt-5">
      {SKILLS_DATA.map((s) => (
        <li key={s.name} className="skill">
          {s.name}
        </li>
      ))}
    </ul>
  );
};

export default MySkills;
