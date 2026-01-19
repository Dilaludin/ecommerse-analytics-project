import React, { useState } from "react";
import API from "../services/api";
import "./UploadCSV.css";

export default function UploadCSV() {
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const uploadFile = async () => {
    if (!file) {
      setMsg("warning: selection required");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setUploading(true);
      setMsg("");
      const res = await API.post("/upload", formData, {
  headers: {
    "Content-Type": "multipart/form-data"
  }
});
      setMsg("system: sync verified");
      setFile(null);
      if (res.data?.refreshAnalytics) {
        window.dispatchEvent(new Event("refresh-dashboard"));
      }
    } catch (err) {
      setMsg("system: upload failure");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="glass-model-root">
      <div className="model-grid">
        {/* Branding & Status Section */}
        <div className="model-brand">
          <div className="status-dot-container">
            <span className={`status-dot ${uploading ? 'pulse' : ''}`}></span>
            <span className="model-label">SYSTEM IMPORT v2.0</span>
          </div>
          <h3 className="model-title">CSV Data Stream</h3>
          {msg && <p className={`model-status-text ${msg.includes('verified') ? 'success' : 'error'}`}>{msg}</p>}
        </div>

        {/* Input & Action Section */}
        <div className="model-controls">
          <label 
            className={`model-dropzone ${dragActive ? 'active' : ''} ${file ? 'selected' : ''}`}
            onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
            onDragLeave={() => setDragActive(false)}
            onDrop={(e) => { e.preventDefault(); setDragActive(false); setFile(e.dataTransfer.files[0]); }}
          >
            <input type="file" accept=".csv" hidden onChange={(e) => setFile(e.target.files[0])} />
            <div className="zone-content">
              <svg className="zone-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 3v12m0 0l-3-3m3 3l3-3M5 21h14" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="zone-text">{file ? file.name : "Target File (CSV)"}</span>
            </div>
          </label>

          <button 
            className="model-execute-btn"
            onClick={uploadFile}
            disabled={uploading || !file}
          >
            <div className="btn-shine"></div>
            <span>{uploading ? "EXECUTING..." : "INITIALIZE SYNC"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}