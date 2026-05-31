import { useState, useEffect } from "react";
import ResumeForm from "./components/ResumeForm";
import ResumePreview from "./components/ResumePreview";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { generateAtsPdf } from "./utils/generateAtsPdf";
import { theme } from "./theme";
import {
  initialResumeData,
  initialSectionVisibility,
  TEMPLATES,
  TEMPLATE_OPTIONS,
} from "./utils/resumeData";

function useWindowWidth() {
  const [width, setWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1024
  );

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return width;
}

function App() {
  const [resumeData, setResumeData] = useState(initialResumeData);
  const [sectionVisibility, setSectionVisibility] = useState(
    initialSectionVisibility
  );
  const [template, setTemplate] = useState(TEMPLATES.MODERN);
  const [downloadHover, setDownloadHover] = useState(false);
  const [atsHover, setAtsHover] = useState(false);
  const [clearHover, setClearHover] = useState(false);
  const [selectFocus, setSelectFocus] = useState(false);
  const width = useWindowWidth();
  const isMobile = width < 768;

  const downloadPDF = () => {
    const input = document.getElementById("resume");

    html2canvas(input, { scale: 2, useCORS: true, backgroundColor: "#ffffff" }).then(
      (canvas) => {
        const imgData = canvas.toDataURL("image/png");
        const pdf = new jsPDF("p", "mm", "a4");
        const imgWidth = 210;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
        pdf.save(`Resume-${template}.pdf`);
      }
    );
  };

  const downloadAtsPDF = () => {
    generateAtsPdf(resumeData, sectionVisibility);
  };

  const resetForm = () => {
    setResumeData(initialResumeData);
    setSectionVisibility(initialSectionVisibility);
    setTemplate(TEMPLATES.MODERN);
  };

  const atsBtn = {
    background: atsHover ? theme.successHover : theme.success,
    color: "#ffffff",
    border: "none",
    padding: "12px 24px",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background 0.2s ease, transform 0.15s ease, box-shadow 0.2s ease",
    transform: atsHover ? "translateY(-1px)" : "none",
    boxShadow: atsHover
      ? "0 4px 12px rgba(5, 150, 105, 0.45)"
      : "0 2px 8px rgba(5, 150, 105, 0.35)",
    fontFamily: "inherit",
  };

  const secondaryBtn = {
    background: downloadHover ? theme.skillBg : "transparent",
    color: theme.primary,
    border: `2px solid ${downloadHover ? theme.primaryHover : theme.primary}`,
    padding: "10px 22px",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s ease",
    transform: downloadHover ? "translateY(-1px)" : "none",
    fontFamily: "inherit",
  };

  const outlineBtn = {
    background: clearHover ? "#fef2f2" : "transparent",
    color: theme.danger,
    border: `2px solid ${clearHover ? theme.dangerHover : theme.danger}`,
    padding: "10px 22px",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s ease",
    transform: clearHover ? "translateY(-1px)" : "none",
    fontFamily: "inherit",
  };

  const selectStyle = {
    padding: "10px 36px 10px 14px",
    fontSize: "14px",
    fontWeight: "600",
    color: theme.text,
    background: theme.card,
    border: `2px solid ${selectFocus ? theme.primary : theme.border}`,
    borderRadius: "8px",
    cursor: "pointer",
    outline: "none",
    boxShadow: selectFocus ? `0 0 0 3px ${theme.focus}` : "none",
    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
    fontFamily: "inherit",
    minWidth: isMobile ? "100%" : "160px",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: theme.bg,
        fontFamily:
          "'Segoe UI', system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        color: theme.text,
      }}
    >
      <header
        style={{
          background: `linear-gradient(135deg, ${theme.primary} 0%, ${theme.primaryDark} 100%)`,
          color: "#ffffff",
          padding: isMobile ? "28px 20px" : "36px 24px",
          textAlign: "center",
          boxShadow: "0 4px 20px rgba(79, 70, 229, 0.25)",
        }}
      >
        <h1
          style={{
            fontSize: isMobile ? "1.75rem" : "2.25rem",
            fontWeight: "700",
            letterSpacing: "-0.02em",
            margin: 0,
          }}
        >
          AI Resume Builder
        </h1>
        <p
          style={{
            margin: "8px 0 0",
            fontSize: "15px",
            opacity: 0.9,
            fontWeight: "400",
          }}
        >
          Build a polished resume in minutes
        </p>
      </header>

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: isMobile ? "20px 16px 32px" : "28px 24px 48px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            justifyContent: "center",
            alignItems: isMobile ? "stretch" : "center",
            gap: "12px",
            marginBottom: "20px",
          }}
        >
          <label
            style={{
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              alignItems: isMobile ? "stretch" : "center",
              gap: "10px",
              fontSize: "14px",
              fontWeight: "600",
              color: theme.text,
            }}
          >
            Template
            <select
              value={template}
              onChange={(e) => setTemplate(e.target.value)}
              onFocus={() => setSelectFocus(true)}
              onBlur={() => setSelectFocus(false)}
              style={selectStyle}
            >
              {TEMPLATE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "12px",
            marginBottom: "28px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              justifyContent: "center",
              alignItems: "center",
              gap: "12px",
              flexWrap: "wrap",
              width: "100%",
            }}
          >
            <button
              onClick={downloadAtsPDF}
              onMouseEnter={() => setAtsHover(true)}
              onMouseLeave={() => setAtsHover(false)}
              style={atsBtn}
            >
              Download ATS Resume (PDF)
            </button>
            <button
              onClick={downloadPDF}
              onMouseEnter={() => setDownloadHover(true)}
              onMouseLeave={() => setDownloadHover(false)}
              style={secondaryBtn}
            >
              Download Styled PDF
            </button>
            <button
              onClick={resetForm}
              onMouseEnter={() => setClearHover(true)}
              onMouseLeave={() => setClearHover(false)}
              style={outlineBtn}
            >
              Clear Resume
            </button>
          </div>
          <p
            style={{
              margin: 0,
              fontSize: "13px",
              color: theme.muted,
              textAlign: "center",
              maxWidth: "560px",
              lineHeight: "1.5",
            }}
          >
            Styled PDF exports your current template preview. Use the ATS PDF
            when applying online — it uses plain, selectable text.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
            gap: isMobile ? "20px" : "28px",
            alignItems: "start",
          }}
        >
          <ResumeForm
            resumeData={resumeData}
            setResumeData={setResumeData}
            sectionVisibility={sectionVisibility}
            setSectionVisibility={setSectionVisibility}
            isMobile={isMobile}
          />
          <ResumePreview
            resumeData={resumeData}
            sectionVisibility={sectionVisibility}
            isMobile={isMobile}
            template={template}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
