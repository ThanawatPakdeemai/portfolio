import CardDetail from "@/features/aboutMe/components/molecules/CardDetail";
import MySkills from "@/features/aboutMe/components/molecules/MySkills";
import { SPECIALTIES_DATA } from "@/features/aboutMe/constants/aboutMe";

const AboutMeDetail = () => {
  return (
    <div className="flex flex-col gap-10 p-5 sm:p-8">
      <div className="flex flex-col gap-4">
        <p className="font-display text-parchment max-w-[30ch] text-[1.75rem] leading-[1.15] font-semibold sm:text-[2.1rem]">
          Frontend developer shipping Web3 wallets, crypto rewards and AI
          tooling on Next.js.
        </p>
        <p className="text-parchment-dim max-w-[52ch] leading-relaxed">
          Experienced Frontend Developer with 5 years of specialized experience
          in building responsive and user-friendly web applications. Proficient
          in React, Next.js, Tailwind CSS, and other frontend technologies.
          Known for being a diligent and resilient professional who thrives in
          high-pressure environments. Passionate about learning cutting-edge
          techniques and committed to knowledge sharing within teams.
        </p>
      </div>

      <section aria-labelledby="known-for">
        <h3 id="known-for" className="section-title">
          Known For
        </h3>
        <ul className="mt-4 grid gap-3 md:grid-cols-3">
          {SPECIALTIES_DATA.map((s) => (
            <li key={s.title} className="tag">
              <span className="tag-name">{s.title}</span>
              <span className="tag-stack">{s.stack}</span>
              <span className="tag-text">{s.subTitle}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="doing">
        <h3 id="doing" className="section-title">
          What I&rsquo;m Doing
        </h3>
        <CardDetail />
      </section>

      <section aria-labelledby="skills">
        <h3 id="skills" className="section-title">
          Skills
        </h3>
        <MySkills />
      </section>
    </div>
  );
};

export default AboutMeDetail;
