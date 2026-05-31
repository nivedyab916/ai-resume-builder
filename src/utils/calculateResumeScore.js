const REQUIRED_FIELDS = ["name", "email", "phone"];

const OPTIONAL_SECTIONS = {
  summary: "summary",
  education: "education",
  skills: "skills",
  experience: "experience",
  projects: "projects",
};

export function getScoreFields(sectionVisibility) {
  const enabledOptional = Object.entries(OPTIONAL_SECTIONS)
    .filter(([key]) => sectionVisibility[key])
    .map(([, field]) => field);

  return [...REQUIRED_FIELDS, ...enabledOptional];
}

export function calculateResumeScore(resumeData, sectionVisibility) {
  const fieldsToScore = getScoreFields(sectionVisibility);

  if (fieldsToScore.length === 0) {
    return 0;
  }

  const filled = fieldsToScore.filter((field) =>
    resumeData[field]?.trim()
  ).length;

  return Math.round((filled / fieldsToScore.length) * 100);
}

export function getScoreColor(score, theme) {
  if (score >= 80) return theme.success;
  if (score >= 50) return "#d97706";
  return theme.danger;
}
