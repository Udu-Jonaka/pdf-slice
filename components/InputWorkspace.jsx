"use client";
import { useState, useRef } from "react";
import SummaryPreview from "./SummaryPreview";
import DownloadButton from "./DownloadButton";
import "../styles/InputWorkspace.css";

export default function InputWorkspace() {
  const [inputType, setInputType] = useState("text"); // 'text' or 'file'
  const [textVal, setTextVal] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const fileInputRef = useRef(null);

  const handleProcess = async () => {
    setLoading(true);
    setResult(null);

    const formData = new FormData();
    if (inputType === "text") {
      if (!textVal) {
        setLoading(false);
        return;
      }
      formData.append("text", textVal);
    } else {
      if (!file) {
        setLoading(false);
        return;
      }
      formData.append("file", file);
    }

    try {
      const response = await fetch("/api/slice", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      // NEW: Catch server errors before setting the result
      if (!response.ok) {
        console.error("Server Error:", data.error);
        alert(`Error: ${data.error}`);
        return;
      }

      setResult(data);
    } catch (error) {
      console.error("Error processing document:", error);
      alert("Something went wrong processing the file.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="workspace-container">
      {/* Left Column: Input */}
      <div className="input-box">
        <div className="toggle-group">
          <button
            className={`btn ${inputType === "text" ? "" : "btn-outline"}`}
            onClick={() => setInputType("text")}
          >
            Text Paste
          </button>
          <button
            className={`btn ${inputType === "file" ? "" : "btn-outline"}`}
            onClick={() => setInputType("file")}
          >
            PDF Upload
          </button>
        </div>

        {inputType === "text" ? (
          <textarea
            className="text-area"
            placeholder="Paste your dense terms of service, email thread, or document here..."
            value={textVal}
            onChange={(e) => setTextVal(e.target.value)}
          />
        ) : (
          <div
            className="drop-zone"
            onClick={() => fileInputRef.current.click()}
          >
            <p>
              {file ? file.name : "Click to browse or Drag & Drop a PDF here"}
            </p>
            <input
              type="file"
              accept="application/pdf"
              ref={fileInputRef}
              className="workspace-file-input"
              onChange={(e) => setFile(e.target.files[0])}
            />
          </div>
        )}

        <button
          className="btn workspace-process-btn"
          onClick={handleProcess}
          disabled={loading}
        >
          {loading ? "Slicing Document..." : "Slice Jargon"}
        </button>
      </div>

      {/* Right Column: Results */}
      <div className="result-card">
        {result ? (
          <>
            <SummaryPreview data={result} />
            <DownloadButton data={result} />
          </>
        ) : (
          <div className="workspace-empty-state">
            {loading
              ? "Analyzing data with Groq..."
              : "Your simplified summary will appear here."}
          </div>
        )}
      </div>
    </div>
  );
}
