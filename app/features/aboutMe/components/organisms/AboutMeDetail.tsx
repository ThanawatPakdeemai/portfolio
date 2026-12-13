import CardDetail from "@/features/aboutMe/components/molecules/CardDetail";
import MySkills from "@/features/aboutMe/components/molecules/MySkills";

const AboutMeDetail = () => (
  <div className="about">
    <section className="panel bio">
      <h2 className="section-title">About Me</h2>
      <p>
        I’m a Frontend Developer with 5 years of experience building responsive,
        user-friendly web applications.
      </p>
      <p>
        I specialize in modern frontend technologies such as React, Next.js and
        Tailwind CSS, and I enjoy sharing knowledge with the developer
        community.
      </p>
    </section>
    <section className="panel services">
      <h2 className="section-title">What I’m Doing</h2>
      <CardDetail />
    </section>
    <section className="panel col-span-full">
      <h2 className="section-title mb-5">Skills</h2>
      <MySkills />
    </section>
  </div>
);

export default AboutMeDetail;
