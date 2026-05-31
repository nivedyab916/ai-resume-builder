import jsPDF from "jspdf";

const MARGIN = 20;
const PAGE_WIDTH = 210;
const PAGE_HEIGHT = 297;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN * 2;
const LINE_HEIGHT = 5;
const SECTION_GAP = 8;

function ensureSpace(pdf, y, needed) {
  if (y + needed > PAGE_HEIGHT - MARGIN) {
    pdf.addPage();
    return MARGIN;
  }
  return y;
}

function addLines(pdf, lines, x, y) {
  lines.forEach((line) => {
    y = ensureSpace(pdf, y, LINE_HEIGHT);
    pdf.text(line, x, y);
    y += LINE_HEIGHT;
  });
  return y;
}

function addParagraph(pdf, text, x, y, maxWidth) {
  const paragraphs = text.split("\n");

  paragraphs.forEach((paragraph, index) => {
    const lines = pdf.splitTextToSize(paragraph.trim() || " ", maxWidth);
    y = addLines(pdf, lines, x, y);

    if (index < paragraphs.length - 1) {
      y += 2;
    }
  });

  return y;
}

function addSection(pdf, title, content, y) {
  if (!content?.trim()) {
    return y;
  }

  y = ensureSpace(pdf, y, LINE_HEIGHT * 3);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(11);
  y = addLines(pdf, [title.toUpperCase()], MARGIN, y);
  y += 2;

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(10);
  y = addParagraph(pdf, content.trim(), MARGIN, y, CONTENT_WIDTH);
  return y + SECTION_GAP;
}

function formatSkills(skills) {
  return skills
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean)
    .join(", ");
}

function formatLink(url) {
  if (!url?.trim()) return "";
  const trimmed = url.trim();
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export function generateAtsPdf(resumeData, sectionVisibility) {
  const pdf = new jsPDF("p", "mm", "a4");
  let y = MARGIN;

  const name = resumeData.name?.trim() || "Resume";
  const contactParts = [
    resumeData.email?.trim(),
    resumeData.phone?.trim(),
    formatLink(resumeData.github),
    formatLink(resumeData.linkedin),
  ].filter(Boolean);

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(18);
  y = addLines(pdf, [name], MARGIN, y);
  y += 2;

  if (contactParts.length > 0) {
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(10);
    y = addLines(pdf, [contactParts.join(" | ")], MARGIN, y);
  }

  y += SECTION_GAP;

  if (sectionVisibility.summary) {
    y = addSection(pdf, "Professional Summary", resumeData.summary, y);
  }

  if (sectionVisibility.experience) {
    y = addSection(pdf, "Work Experience", resumeData.experience, y);
  }

  if (sectionVisibility.projects) {
    y = addSection(pdf, "Projects", resumeData.projects, y);
  }

  if (sectionVisibility.education) {
    y = addSection(pdf, "Education", resumeData.education, y);
  }

  if (sectionVisibility.skills) {
    y = addSection(
      pdf,
      "Skills",
      formatSkills(resumeData.skills || ""),
      y
    );
  }

  pdf.save("Resume-ATS.pdf");
}
