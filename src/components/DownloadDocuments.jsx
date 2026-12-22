import { Download } from "lucide-react";

export default function DownloadDocuments() {
  const handleDownload = () => {
    const cvUrl = "/Akaninyene-Thompson-NABTEB-pdf.pdf";

    const link = document.createElement("a");
    link.href = cvUrl;
    link.download = "Akaninyene-Thompson-NABTEB.pdf";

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
      Download Doc
      <Download size={18} />
    </button>
  );
}