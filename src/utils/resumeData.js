export const initialResumeData = {
  name: "",
  email: "",
  phone: "",
  github: "",
  linkedin: "",
  education: "",
  skills: "",
  experience: "",
  projects: "",
  summary: "",
};

export const initialSectionVisibility = {
  summary: true,
  education: true,
  skills: true,
  experience: false,
  projects: true,
};

export const TEMPLATES = {
  MODERN: "modern",
  CLASSIC: "classic",
  ATS: "ats",
};

export const TEMPLATE_OPTIONS = [
  { value: TEMPLATES.MODERN, label: "Modern" },
  { value: TEMPLATES.CLASSIC, label: "Classic" },
  { value: TEMPLATES.ATS, label: "ATS" },
];

export const OPTIONAL_SECTIONS = [
  { key: "summary", label: "Professional Summary", field: "summary" },
  { key: "education", label: "Education", field: "education" },
  { key: "skills", label: "Skills", field: "skills" },
  { key: "experience", label: "Experience", field: "experience" },
  { key: "projects", label: "Projects", field: "projects" },
];
