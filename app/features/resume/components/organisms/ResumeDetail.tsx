import dynamic from "next/dynamic";

const Timeline = dynamic(() => import("@/components/ui/Timeline"));
const DownloadIcon = dynamic(() => import("@/icons/DownloadIcon"));

const ResumeDetail = () => {
  return (
    <>
      <section className="hero-banner">
        <div className="container hero-banner__grid">
          <h1>Resume</h1>
          <div className="hero-banner__aside">
            <p className="lead">
              Frontend work at Kos Design and Swift Dynamics since June 2022.
            </p>
            <a
              className="btn"
              href={"/document/Resume-ThanawatPakdeemai.pdf"}
              target="_blank"
              rel="noopener noreferrer"
            >
              <DownloadIcon width={20} height={20} />
              Download CV/Resume
            </a>
          </div>
        </div>
      </section>
      <Timeline />
    </>
  );
};

export default ResumeDetail;
