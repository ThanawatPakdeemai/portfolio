import {
  EDUCATTION_DATA,
  EXPERIENCE_DATA,
} from "@/features/resume/constants/resume";

const Timeline = () => {
  return (
    <>
      <section aria-labelledby="experience" className="mt-10">
        <h3 id="experience" className="section-title">
          {EXPERIENCE_DATA.title}
        </h3>
        <ol className="track mt-4">
          {EXPERIENCE_DATA.data.map((job) => (
            <li key={job.company}>
              <p className="track-date">{job.duration}</p>
              <div>
                <h4 className="track-org">{job.company}</h4>
                <ul className="track-tasks mt-3">
                  {job.detail.map((d) => (
                    <li key={d.task}>{d.task}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="education" className="mt-10">
        <h3 id="education" className="section-title">
          {EDUCATTION_DATA.title}
        </h3>
        <ol className="track mt-4">
          <li>
            <p className="track-date">{EDUCATTION_DATA.duration}</p>
            <div>
              <h4 className="track-org">{EDUCATTION_DATA.university}</h4>
              <p className="text-parchment-dim mt-2">{EDUCATTION_DATA.degree}</p>
            </div>
          </li>
        </ol>
      </section>
    </>
  );
};

export default Timeline;
