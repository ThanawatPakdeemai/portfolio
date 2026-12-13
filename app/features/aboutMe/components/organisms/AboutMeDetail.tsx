import CardDetail from "@/features/aboutMe/components/molecules/CardDetail";
import MySkills from "@/features/aboutMe/components/molecules/MySkills";
import { SPECIALTIES_DATA } from "@/features/aboutMe/constants/aboutMe";

const AboutMeDetail = () => {
  return (
    <div className="flex flex-col gap-12 p-5 sm:p-8">
      <div className="grid gap-x-10 gap-y-6 lg:grid-cols-[1fr_17rem]">
        <p className="stencil text-paint max-w-[22ch] text-[2.1rem] sm:text-[2.75rem]">
          Shipping Web3 wallets, crypto rewards and AI tooling on Next.js.
        </p>
        <ul className="self-end">
          <li className="spec-row">
            <span className="spec-label">Role</span>
            <span className="spec-value">Frontend Developer</span>
          </li>
          <li className="spec-row">
            <span className="spec-label">Years</span>
            <span className="spec-value">5</span>
          </li>
          <li className="spec-row">
            <span className="spec-label">Focus</span>
            <span className="spec-value">Web3 · AI · Next.js</span>
          </li>
        </ul>
        <p className="text-paint-dim max-w-[60ch] leading-relaxed lg:col-span-2">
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
        <ul className="mt-5">
          {SPECIALTIES_DATA.map((s) => (
            <li
              key={s.title}
              className="border-steel grid gap-x-6 gap-y-1 border-t py-4 md:grid-cols-[14rem_1fr]"
            >
              <span className="stencil text-amber text-2xl">{s.title}</span>
              <div>
                <p className="text-paint text-sm font-semibold tracking-[0.08em] uppercase">
                  {s.stack}
                </p>
                <p className="text-paint-dim mt-1 leading-relaxed">
                  {s.subTitle}
                </p>
              </div>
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
