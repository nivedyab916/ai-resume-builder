import { useState } from "react";
import { theme } from "../theme";

const inputStyle = {
  width: "100%",
  padding: "12px 14px",
  fontSize: "14px",
  border: `1px solid ${theme.border}`,
  borderRadius: "8px",
  outline: "none",
  transition: "border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease, opacity 0.2s ease",
  fontFamily: "inherit",
  color: theme.text,
  background: theme.bg,
  boxSizing: "border-box",
};

const labelStyle = {
  display: "block",
  fontSize: "13px",
  fontWeight: "600",
  color: theme.text,
  marginBottom: "6px",
  letterSpacing: "0.01em",
};

function Field({ label, children }) {
  return (
    <div style={{ marginBottom: "6px" }}>
      <label style={labelStyle}>{label}</label>
      {children}
    </div>
  );
}

function SectionToggle({ sectionKey, label, checked, onToggle }) {
  return (
    <label
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        marginBottom: "10px",
        cursor: "pointer",
        fontSize: "13px",
        fontWeight: "500",
        color: checked ? theme.primary : theme.muted,
        transition: "color 0.2s ease",
        userSelect: "none",
      }}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={() => onToggle(sectionKey)}
        style={{
          width: "16px",
          height: "16px",
          accentColor: theme.primary,
          cursor: "pointer",
        }}
      />
      Show {label} Section
    </label>
  );
}

function OptionalSection({
  sectionKey,
  toggleLabel,
  fieldLabel,
  checked,
  onToggle,
  children,
}) {
  return (
    <div
      style={{
        marginBottom: "18px",
        padding: "14px",
        borderRadius: "8px",
        border: `1px solid ${checked ? theme.border : theme.borderLight}`,
        background: checked ? theme.card : theme.bg,
        transition: "border-color 0.2s ease, background 0.2s ease, opacity 0.2s ease",
        opacity: checked ? 1 : 0.85,
      }}
    >
      <SectionToggle
        sectionKey={sectionKey}
        label={toggleLabel}
        checked={checked}
        onToggle={onToggle}
      />
      <Field label={fieldLabel}>{children}</Field>
    </div>
  );
}

function ResumeForm({
  resumeData,
  setResumeData,
  sectionVisibility,
  setSectionVisibility,
  isMobile,
}) {
  const [aiHover, setAiHover] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [cardHover, setCardHover] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setResumeData({
      ...resumeData,
      [name]: value,
    });

    if (name === "experience" && !value.trim()) {
      setSectionVisibility((prev) => ({ ...prev, experience: false }));
    }
  };

  const toggleSection = (sectionKey) => {
    setSectionVisibility((prev) => ({
      ...prev,
      [sectionKey]: !prev[sectionKey],
    }));
  };

  const generateSummary = () => {
    const summary = `Dedicated and enthusiastic Computer Science student with strong knowledge of ${resumeData.skills}. Skilled in problem-solving, software development, and building efficient applications. Seeking opportunities to apply technical expertise, learn emerging technologies, and contribute to innovative projects while continuously growing as a developer.`;

    setResumeData({
      ...resumeData,
      summary,
    });

    setSectionVisibility((prev) => ({ ...prev, summary: true }));
  };

  const getInputStyle = (name, enabled = true) => ({
    ...inputStyle,
    borderColor: focusedField === name ? theme.primary : theme.border,
    boxShadow:
      focusedField === name ? `0 0 0 3px ${theme.focus}` : "none",
    background: focusedField === name ? theme.card : theme.bg,
    opacity: enabled ? 1 : 0.9,
  });

  const aiBtnStyle = {
    width: "100%",
    marginTop: "8px",
    background: aiHover
      ? `linear-gradient(135deg, ${theme.accentHover} 0%, ${theme.primaryDark} 100%)`
      : `linear-gradient(135deg, ${theme.accent} 0%, ${theme.primary} 100%)`,
    color: "#ffffff",
    border: "none",
    padding: "14px 20px",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s ease",
    transform: aiHover ? "translateY(-1px)" : "none",
    boxShadow: aiHover
      ? "0 6px 18px rgba(79, 70, 229, 0.45)"
      : "0 4px 14px rgba(79, 70, 229, 0.35)",
    fontFamily: "inherit",
    letterSpacing: "0.02em",
  };

  return (
    <div
      onMouseEnter={() => setCardHover(true)}
      onMouseLeave={() => setCardHover(false)}
      style={{
        background: theme.card,
        borderRadius: theme.radius,
        boxShadow: cardHover ? theme.shadowLg : theme.shadow,
        padding: isMobile ? "22px 20px" : "28px 28px",
        border: `1px solid ${theme.border}`,
        transition: "box-shadow 0.3s ease, transform 0.2s ease",
        transform: cardHover ? "translateY(-2px)" : "none",
      }}
    >
      <div
        style={{
          marginBottom: "24px",
          paddingBottom: "16px",
          borderBottom: `2px solid ${theme.borderLight}`,
        }}
      >
        <h2
          style={{
            fontSize: "1.25rem",
            fontWeight: "700",
            color: theme.text,
            margin: 0,
            letterSpacing: "-0.01em",
          }}
        >
          Resume Details
        </h2>
        <p
          style={{
            margin: "6px 0 0",
            fontSize: "13px",
            color: theme.muted,
          }}
        >
          Fill in your information below. Toggle sections on or off as needed.
        </p>
      </div>

      <Field label="Full Name">
        <input
          name="name"
          placeholder="John Doe"
          value={resumeData.name}
          onChange={handleChange}
          onFocus={() => setFocusedField("name")}
          onBlur={() => setFocusedField(null)}
          style={getInputStyle("name")}
        />
      </Field>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
          gap: isMobile ? "0" : "16px",
          marginBottom: "18px",
        }}
      >
        <Field label="Email">
          <input
            name="email"
            type="email"
            placeholder="john@email.com"
            value={resumeData.email}
            onChange={handleChange}
            onFocus={() => setFocusedField("email")}
            onBlur={() => setFocusedField(null)}
            style={getInputStyle("email")}
          />
        </Field>

        <Field label="Phone">
          <input
            name="phone"
            placeholder="+1 (555) 000-0000"
            value={resumeData.phone}
            onChange={handleChange}
            onFocus={() => setFocusedField("phone")}
            onBlur={() => setFocusedField(null)}
            style={getInputStyle("phone")}
          />
        </Field>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
          gap: isMobile ? "0" : "16px",
          marginBottom: "18px",
        }}
      >
        <Field label="GitHub">
          <input
            name="github"
            placeholder="github.com/username"
            value={resumeData.github}
            onChange={handleChange}
            onFocus={() => setFocusedField("github")}
            onBlur={() => setFocusedField(null)}
            style={getInputStyle("github")}
          />
        </Field>

        <Field label="LinkedIn">
          <input
            name="linkedin"
            placeholder="linkedin.com/in/username"
            value={resumeData.linkedin}
            onChange={handleChange}
            onFocus={() => setFocusedField("linkedin")}
            onBlur={() => setFocusedField(null)}
            style={getInputStyle("linkedin")}
          />
        </Field>
      </div>

      <OptionalSection
        sectionKey="education"
        toggleLabel="Education"
        fieldLabel="Education"
        checked={sectionVisibility.education}
        onToggle={toggleSection}
      >
        <textarea
          name="education"
          placeholder="B.S. Computer Science — University Name, 2024"
          value={resumeData.education}
          onChange={handleChange}
          onFocus={() => setFocusedField("education")}
          onBlur={() => setFocusedField(null)}
          rows={3}
          style={{
            ...getInputStyle("education", sectionVisibility.education),
            resize: "vertical",
            minHeight: "80px",
            lineHeight: "1.5",
          }}
        />
      </OptionalSection>

      <OptionalSection
        sectionKey="skills"
        toggleLabel="Skills"
        fieldLabel="Skills"
        checked={sectionVisibility.skills}
        onToggle={toggleSection}
      >
        <textarea
          name="skills"
          placeholder="JavaScript, React, Python, Node.js..."
          value={resumeData.skills}
          onChange={handleChange}
          onFocus={() => setFocusedField("skills")}
          onBlur={() => setFocusedField(null)}
          rows={2}
          style={{
            ...getInputStyle("skills", sectionVisibility.skills),
            resize: "vertical",
            minHeight: "64px",
            lineHeight: "1.5",
          }}
        />
      </OptionalSection>

      <OptionalSection
        sectionKey="experience"
        toggleLabel="Experience"
        fieldLabel="Experience"
        checked={sectionVisibility.experience}
        onToggle={toggleSection}
      >
        <textarea
          name="experience"
          placeholder={"Software Intern — Company Name (2023–2024)\n• Built features using React and Node.js\n\nLeave blank and keep unchecked if you have no work experience yet."}
          value={resumeData.experience}
          onChange={handleChange}
          onFocus={() => setFocusedField("experience")}
          onBlur={() => setFocusedField(null)}
          rows={4}
          style={{
            ...getInputStyle("experience", sectionVisibility.experience),
            resize: "vertical",
            minHeight: "100px",
            lineHeight: "1.5",
          }}
        />
      </OptionalSection>

      <OptionalSection
        sectionKey="projects"
        toggleLabel="Projects"
        fieldLabel="Projects"
        checked={sectionVisibility.projects}
        onToggle={toggleSection}
      >
        <textarea
          name="projects"
          placeholder={"Portfolio Website — React, Node.js\n• Built a full-stack resume builder with PDF export"}
          value={resumeData.projects}
          onChange={handleChange}
          onFocus={() => setFocusedField("projects")}
          onBlur={() => setFocusedField(null)}
          rows={4}
          style={{
            ...getInputStyle("projects", sectionVisibility.projects),
            resize: "vertical",
            minHeight: "100px",
            lineHeight: "1.5",
          }}
        />
      </OptionalSection>

      <div
        style={{
          marginTop: "8px",
          padding: "14px",
          borderRadius: "8px",
          border: `1px solid ${sectionVisibility.summary ? theme.border : theme.borderLight}`,
          background: sectionVisibility.summary ? theme.card : theme.bg,
          transition: "border-color 0.2s ease, background 0.2s ease, opacity 0.2s ease",
          opacity: sectionVisibility.summary ? 1 : 0.85,
        }}
      >
        <SectionToggle
          sectionKey="summary"
          label="Professional Summary"
          checked={sectionVisibility.summary}
          onToggle={toggleSection}
        />
        <p
          style={{
            fontSize: "13px",
            color: theme.muted,
            margin: "0 0 12px",
            lineHeight: "1.5",
          }}
        >
          Use AI to generate a professional summary based on your skills.
        </p>
        <button
          onClick={generateSummary}
          onMouseEnter={() => setAiHover(true)}
          onMouseLeave={() => setAiHover(false)}
          style={aiBtnStyle}
        >
          Generate AI Summary
        </button>
      </div>
    </div>
  );
}

export default ResumeForm;
