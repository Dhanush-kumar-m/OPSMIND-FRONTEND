import { useState, useEffect } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import CitationCard from "../components/CitationCard";
import "../styles/home.css";

function Home() {
  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");

  const [file, setFile] = useState(null);
  const [question, setQuestion] = useState("");

  const [answer, setAnswer] = useState("");
  const [displayedAnswer, setDisplayedAnswer] = useState("");
  const [sources, setSources] = useState([]);

  const [loadingAsk, setLoadingAsk] = useState(false);
  const [loadingUpload, setLoadingUpload] = useState(false);

  // 🧠 Typing / streaming effect
  useEffect(() => {
    if (!answer) return;

    let index = 0;
    setDisplayedAnswer("");

    const interval = setInterval(() => {
      setDisplayedAnswer((prev) => {
        if (index >= answer.length) {
          clearInterval(interval);
          return prev;
        }
        const nextChar = answer[index] || "";
        index++;
        return prev + nextChar;
      });
    }, 18);

    return () => clearInterval(interval);
  }, [answer]);

  // ✅ Admin upload
  const handleUpload = async () => {
    if (!file || loadingUpload) return;

    setLoadingUpload(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      await api.post("/upload", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data"
        }
      });
      alert("PDF uploaded successfully");
    } finally {
      setLoadingUpload(false);
    }
  };

  // ✅ User query
  const handleAsk = async () => {
    if (!question || loadingAsk) return;

    setLoadingAsk(true);
    setAnswer("");
    setDisplayedAnswer("");
    setSources([]);

    try {
      const res = await api.post(
        "/query",
        { question },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setAnswer(res.data.answer);
      setSources(res.data.sources || []);
    } finally {
      setLoadingAsk(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="home-container">
        <h2>OpsMind AI – Knowledge Workspace</h2>

        <div className="workspace">
          {/* 🔐 ADMIN ONLY */}
          {role === "admin" ? (
            <div className="card">
              <h3>Upload Knowledge Documents</h3>
              <p>Upload SOPs, HR policies, or internal PDFs.</p>

              <input
                type="file"
                accept=".pdf"
                onChange={(e) => setFile(e.target.files[0])}
              />

              <button onClick={handleUpload} disabled={loadingUpload}>
                {loadingUpload ? "Uploading..." : "Upload PDF"}
              </button>
            </div>
          ) : (
            <div className="card muted">
              <h3>Upload Restricted</h3>
              <p>Only Admins can upload documents.</p>
            </div>
          )}

          {/* 👤 USER */}
          <div className="card">
            <h3>Ask Your Documents</h3>
            <p>Query uploaded SOPs and internal knowledge.</p>

            <input
              type="text"
              placeholder="Ask a question..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
            />

            <button onClick={handleAsk} disabled={loadingAsk}>
              {loadingAsk ? "Thinking..." : "Send"}
            </button>

            {displayedAnswer && (
              <div className="answer-box">
                <strong>Answer:</strong>
                <p>{displayedAnswer}</p>

                {sources.length > 0 && (
                  <>
                    <h4>Sources</h4>
                    <div className="citations">
                      {sources.map((src, idx) => (
                        <CitationCard key={idx} source={src} />
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
