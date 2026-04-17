import "../styles/DownloadButton.css";

export default function DownloadButton({ data }) {
  const handleDownload = () => {
    // Format the new keyPoints array cleanly for the text file
    const keyPointsText = data.keyPoints
      ? data.keyPoints.join("\n- ")
      : "None extracted.";
    const actionItemsText =
      data.actionItems && data.actionItems.length > 0
        ? data.actionItems.join("\n- ")
        : "None.";

    const content = `THE CORE SUMMARY\n------------------\n${data.summary}\n\nKEY HIGHLIGHTS\n------------------\n- ${keyPointsText}\n\nTHE CATCH\n------------------\n${data.catch}\n\nACTION ITEMS\n------------------\n- ${actionItemsText}`;

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "jargon-slicer-report.txt";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <button className="btn btn-outline download-btn" onClick={handleDownload}>
      Download .TXT Report
    </button>
  );
}
