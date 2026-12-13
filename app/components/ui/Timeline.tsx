import {
  EDUCATTION_DATA,
  EXPERIENCE_DATA,
} from "@/features/resume/constants/resume";

// A period that runs to "present" is still in progress; anything else has an end date.
const statusOf = (duration: string) =>
  /present/i.test(duration) ? "In progress" : "Completed";

const SiteBoard = ({
  project,
  period,
  children,
}: {
  project: string;
  period: string;
  children: React.ReactNode;
}) => (
  <li>
    <span className="tape" aria-hidden="true" />
    <div className="pt-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h4 className="stencil text-paint text-[1.9rem] sm:text-[2.2rem]">
          {project}
        </h4>
        <span className="status">{statusOf(period)}</span>
      </div>
      <div className="spec-row mt-4">
        <span className="spec-label">
          Period
          <span lang="th" className="block tracking-normal normal-case">
            ระยะเวลา
          </span>
        </span>
        <span className="spec-value">{period}</span>
      </div>
      <div className="spec-row stack">
        <span className="spec-label">
          Scope
          <span lang="th" className="block tracking-normal normal-case">
            ขอบเขตงาน
          </span>
        </span>
        <div className="spec-value">{children}</div>
      </div>
    </div>
  </li>
);

const Timeline = () => {
  return (
    <>
      <section aria-labelledby="experience" className="mt-10">
        <h3 id="experience" className="section-title">
          {EXPERIENCE_DATA.title}
        </h3>
        <ol className="mt-5 flex flex-col gap-10">
          {EXPERIENCE_DATA.data.map((job) => (
            <SiteBoard
              key={job.company}
              project={job.company}
              period={job.duration}
            >
              <ul className="scope">
                {job.detail.map((d) => (
                  <li key={d.task}>{d.task}</li>
                ))}
              </ul>
            </SiteBoard>
          ))}
        </ol>
      </section>

      <section aria-labelledby="education" className="mt-12">
        <h3 id="education" className="section-title">
          {EDUCATTION_DATA.title}
        </h3>
        <ol className="mt-5">
          <SiteBoard
            project={EDUCATTION_DATA.university}
            period={EDUCATTION_DATA.duration}
          >
            <p className="text-paint-dim">{EDUCATTION_DATA.degree}</p>
          </SiteBoard>
        </ol>
      </section>
    </>
  );
};

export default Timeline;
