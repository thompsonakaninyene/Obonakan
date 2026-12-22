
import { Download } from "lucide-react";

export default function DownloadCV() {
  const handleDownload = () => {
    const cvUrl = "/Akaninyene-Thompson-CV.pdf";

    const link = document.createElement("a");
    link.href = cvUrl;
    link.download = "Akaninyene-Thompson-CV.pdf";

    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <button
      type="button"
      className="hero-btn secondary-btn"
      onClick={handleDownload}
    >
      Download CV
      <Download size={18} />
    </button>
  );
}
