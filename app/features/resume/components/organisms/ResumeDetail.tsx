import Timeline from "@/components/ui/Timeline";
import DownloadIcon from "@/icons/DownloadIcon";

const ResumeDetail = () => {
  return (
    <div className="p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-paint-dim max-w-[52ch]">
          Work history, newest first. The full résumé is in the PDF.
        </p>
        <a
          href={"/document/Resume-ThanawatPakdeemai.pdf"}
          target="_blank"
          rel="noopener noreferrer"
          className="plate"
        >
          <DownloadIcon width={20} height={20} aria-hidden="true" />
          Download PDF
        </a>
      </div>
      <Timeline />
    </div>
  );
};

export default ResumeDetail;
