import Timeline from "@/components/ui/Timeline";
import DownloadIcon from "@/icons/DownloadIcon";

const ResumeDetail = () => {
  return (
    <div className="p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-parchment-dim max-w-[52ch]">
          Five years shipping production frontends, from brand CMS sites to
          Web3 wallets and AI tooling.
        </p>
        <a
          href={"/document/Resume-ThanawatPakdeemai.pdf"}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold"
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
