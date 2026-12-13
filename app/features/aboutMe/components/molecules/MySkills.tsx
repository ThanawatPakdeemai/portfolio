import { SKILLS_DATA } from "@/features/aboutMe/constants/aboutMe";

const MySkills = () => (
  <ul className="flex flex-wrap gap-2.5">
    {SKILLS_DATA.map((name) => (
      <li className="skill" key={name}>
        {name}
      </li>
    ))}
  </ul>
);

export default MySkills;
