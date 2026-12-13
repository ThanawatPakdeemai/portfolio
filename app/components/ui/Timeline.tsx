import {
  EDUCATTION_DATA,
  EXPERIENCE_DATA,
} from "@/features/resume/constants/resume";

const Timeline = () => {
  return (
    <>
      {/* Experience Section */}
      <section className="section section--tight">
        <div className="container">
          <h2 className="section__head timeline__head">
            <span className="timeline__icon">{EXPERIENCE_DATA.icon}</span>
            {EXPERIENCE_DATA.title}
          </h2>
          <ol className="timeline">
            {EXPERIENCE_DATA.data.map((_elm, _index) => (
              <li className="timeline__entry" key={_index}>
                <div className="timeline__when">
                  <h3>{_elm.company}</h3>
                  <p className="timeline__time">{_elm.duration.toLowerCase()}</p>
                </div>
                <ul className="timeline__tasks">
                  {_elm.detail.map((_detailItem, _detailIndex) => (
                    <li key={_detailIndex}>{_detailItem.task}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>

          {/* Education Section */}
          <h2 className="section__head timeline__head timeline__head--next">
            <span className="timeline__icon">{EDUCATTION_DATA.icon}</span>
            {EDUCATTION_DATA.title}
          </h2>
          <div className="timeline">
            <div className="timeline__entry">
              <div className="timeline__when">
                <h3>{EDUCATTION_DATA.university}</h3>
                <p className="timeline__time">{EDUCATTION_DATA.duration}</p>
              </div>
              <p className="timeline__degree">{EDUCATTION_DATA.degree}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Timeline;
