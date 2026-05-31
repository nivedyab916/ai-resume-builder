import { useState } from "react";
import { theme } from "../theme";
import { formatUrl, getLinkLabel } from "../utils/formatUrl";
import { getTemplateStyles } from "../utils/templateStyles";
import ResumeScore from "./ResumeScore";

const sans = "'Segoe UI', system-ui, -apple-system, sans-serif";

function Section({ title, children, isEmpty, styles }) {
  return (
    <div
      style={{
        marginBottom: "22px",
        transition: "opacity 0.25s ease, transform 0.25s ease",
      }}
    >
      <h3 style={styles.sectionTitle}>{title}</h3>
      <div
        style={{
          ...styles.body,
          ...(isEmpty ? styles.bodyEmpty : {}),
          whiteSpace: "pre-wrap",
        }}
      >
        {children}
      </div>
    </div>
  );
}

function ContactLink({ url, type, label, linkStyle }) {
  const [hover, setHover] = useState(false);

  if (!url?.trim()) return null;

  const href = formatUrl(url, type);
  const display = getLinkLabel(url, type);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        ...linkStyle,
        color:
          hover && linkStyle.color === theme.primary
            ? theme.primaryHover
            : linkStyle.color,
        textDecoration: hover ? "underline" : linkStyle.textDecoration || "none",
        transition: "color 0.2s ease, text-decoration 0.2s ease",
      }}
    >
      {label}: {display}
    </a>
  );
}

function ContactInfo({ resumeData, styles, hasContact }) {
  const items = [];

  if (resumeData.email) {
    items.push(<span key="email">{resumeData.email}</span>);
  }

  if (resumeData.phone) {
    items.push(<span key="phone">{resumeData.phone}</span>);
  }

  const links = [];

  if (resumeData.github?.trim()) {
    links.push(
      <ContactLink
        key="github"
        url={resumeData.github}
        type="github"
        label="GitHub"
        linkStyle={styles.link}
      />
    );
  }

  if (resumeData.linkedin?.trim()) {
    links.push(
      <ContactLink
        key="linkedin"
        url={resumeData.linkedin}
        type="linkedin"
        label="LinkedIn"
        linkStyle={styles.link}
      />
    );
  }

  if (!hasContact && links.length === 0) {
    return (
      <p style={{ ...styles.contact, ...styles.contactEmpty, margin: 0 }}>
        email@example.com · phone number
      </p>
    );
  }

  return (
    <div
      style={{
        ...styles.contact,
        fontFamily: sans,
        display: "flex",
        flexDirection: "column",
        gap: "6px",
        alignItems:
          styles.header.textAlign === "center" ? "center" : "flex-start",
      }}
    >
      {items.length > 0 && (
        <p style={{ margin: 0 }}>
          {items.reduce((acc, item, index) => {
            if (index === 0) return [item];
            return [
              ...acc,
              <span
                key={`sep-${index}`}
                style={{ margin: "0 8px", opacity: 0.5 }}
              >
                {styles.separator.trim()}
              </span>,
              item,
            ];
          }, [])}
        </p>
      )}
      {links.length > 0 && (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            justifyContent:
              styles.header.textAlign === "center" ? "center" : "flex-start",
          }}
        >
          {links}
        </div>
      )}
    </div>
  );
}

function SkillsContent({ skillsList, styles, placeholder }) {
  if (skillsList.length === 0) {
    return placeholder("");
  }

  if (styles.useSkillPills) {
    return (
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "8px",
          fontFamily: sans,
        }}
      >
        {skillsList.map((skill) => (
          <span key={skill} style={styles.skillPill}>
            {skill}
          </span>
        ))}
      </div>
    );
  }

  return skillsList.join(", ");
}

function ResumePreview({ resumeData, sectionVisibility, isMobile, template }) {
  const styles = getTemplateStyles(template);
  const isMobilePadding = isMobile ? "32px 24px" : undefined;

  const skillsList = resumeData.skills
    ? resumeData.skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  const placeholder = (text) => text || "Not provided yet";
  const hasContact =
    resumeData.email?.trim() ||
    resumeData.phone?.trim() ||
    resumeData.github?.trim() ||
    resumeData.linkedin?.trim();

  const nameStyle = {
    ...styles.name,
    ...(!resumeData.name ? styles.nameEmpty : {}),
    fontStyle: resumeData.name ? "normal" : "italic",
  };

  return (
    <div
      style={{
        position: isMobile ? "static" : "sticky",
        top: "24px",
      }}
    >
      <ResumeScore
        resumeData={resumeData}
        sectionVisibility={sectionVisibility}
      />

      <p
        style={{
          fontSize: "12px",
          fontWeight: "600",
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          color: theme.muted,
          margin: "0 0 12px",
          textAlign: "center",
        }}
      >
        Live Preview
      </p>

      <div
        id="resume"
        style={{
          ...styles.container,
          ...(isMobilePadding ? { padding: isMobilePadding } : {}),
          transition: "all 0.3s ease",
        }}
      >
        <header style={styles.header}>
          <h1 style={nameStyle}>{resumeData.name || "Your Name"}</h1>
          <ContactInfo
            resumeData={resumeData}
            styles={styles}
            hasContact={hasContact}
          />
        </header>

        {sectionVisibility.summary && (
          <Section
            title="Professional Summary"
            isEmpty={!resumeData.summary}
            styles={styles}
          >
            {placeholder(resumeData.summary)}
          </Section>
        )}

        {sectionVisibility.education && (
          <Section
            title="Education"
            isEmpty={!resumeData.education}
            styles={styles}
          >
            {placeholder(resumeData.education)}
          </Section>
        )}

        {sectionVisibility.skills && (
          <Section
            title="Skills"
            isEmpty={skillsList.length === 0}
            styles={styles}
          >
            <SkillsContent
              skillsList={skillsList}
              styles={styles}
              placeholder={placeholder}
            />
          </Section>
        )}

        {sectionVisibility.experience && (
          <Section
            title="Experience"
            isEmpty={!resumeData.experience}
            styles={styles}
          >
            {placeholder(resumeData.experience)}
          </Section>
        )}

        {sectionVisibility.projects && (
          <Section
            title="Projects"
            isEmpty={!resumeData.projects}
            styles={styles}
          >
            {placeholder(resumeData.projects)}
          </Section>
        )}
      </div>
    </div>
  );
}

export default ResumePreview;
