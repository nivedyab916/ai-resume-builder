import { theme } from "../theme";
import { TEMPLATES } from "./resumeData";

const sans = "'Segoe UI', system-ui, -apple-system, sans-serif";
const serif = "'Georgia', 'Times New Roman', serif";

export function getTemplateStyles(template) {
  switch (template) {
    case TEMPLATES.CLASSIC:
      return {
        container: {
          background: "#ffffff",
          padding: "36px 32px",
          borderRadius: "4px",
          boxShadow: "none",
          border: "1px solid #cccccc",
          minHeight: "520px",
          fontFamily: serif,
          transition: "all 0.3s ease",
        },
        header: {
          textAlign: "center",
          marginBottom: "24px",
          paddingBottom: "16px",
          borderBottom: "1px solid #000000",
        },
        name: {
          fontSize: "26px",
          fontWeight: "700",
          color: "#000000",
          margin: "0 0 8px",
          letterSpacing: "0.02em",
        },
        nameEmpty: {
          color: "#666666",
          fontStyle: "italic",
        },
        contact: {
          fontSize: "13px",
          color: "#000000",
          fontFamily: serif,
        },
        contactEmpty: {
          color: "#666666",
          fontStyle: "italic",
        },
        link: {
          color: "#000000",
          textDecoration: "underline",
        },
        sectionTitle: {
          fontSize: "13px",
          fontWeight: "700",
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          color: "#000000",
          margin: "0 0 8px",
          paddingBottom: "4px",
          borderBottom: "1px solid #000000",
          display: "block",
        },
        body: {
          fontSize: "14px",
          lineHeight: "1.6",
          color: "#1a1a1a",
        },
        bodyEmpty: {
          color: "#666666",
          fontStyle: "italic",
        },
        useSkillPills: false,
        skillPill: {},
        separator: " · ",
      };

    case TEMPLATES.ATS:
      return {
        container: {
          background: "#ffffff",
          padding: "32px 28px",
          borderRadius: "0",
          boxShadow: "none",
          border: "1px solid #dddddd",
          minHeight: "520px",
          fontFamily: sans,
          transition: "all 0.3s ease",
        },
        header: {
          textAlign: "left",
          marginBottom: "20px",
          paddingBottom: "12px",
          borderBottom: "1px solid #dddddd",
        },
        name: {
          fontSize: "22px",
          fontWeight: "700",
          color: "#000000",
          margin: "0 0 6px",
          letterSpacing: "0",
          fontFamily: sans,
        },
        nameEmpty: {
          color: "#888888",
          fontStyle: "italic",
        },
        contact: {
          fontSize: "12px",
          color: "#333333",
          fontFamily: sans,
        },
        contactEmpty: {
          color: "#888888",
          fontStyle: "italic",
        },
        link: {
          color: "#333333",
          textDecoration: "none",
        },
        sectionTitle: {
          fontSize: "12px",
          fontWeight: "700",
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          color: "#000000",
          margin: "0 0 8px",
          paddingBottom: "0",
          borderBottom: "none",
          display: "block",
          fontFamily: sans,
        },
        body: {
          fontSize: "13px",
          lineHeight: "1.55",
          color: "#222222",
          fontFamily: sans,
        },
        bodyEmpty: {
          color: "#888888",
          fontStyle: "italic",
        },
        useSkillPills: false,
        skillPill: {},
        separator: " | ",
      };

    default:
      return {
        container: {
          background: theme.card,
          padding: "40px 36px",
          borderRadius: theme.radius,
          boxShadow: theme.shadowLg,
          border: `1px solid ${theme.border}`,
          minHeight: "520px",
          fontFamily: serif,
          transition: "all 0.3s ease",
        },
        header: {
          textAlign: "center",
          marginBottom: "28px",
          paddingBottom: "20px",
          borderBottom: `1px solid ${theme.border}`,
        },
        name: {
          fontSize: "28px",
          fontWeight: "700",
          color: theme.text,
          margin: "0 0 10px",
          letterSpacing: "-0.01em",
        },
        nameEmpty: {
          color: theme.placeholder,
          fontStyle: "italic",
        },
        contact: {
          fontSize: "13px",
          color: theme.muted,
          fontFamily: sans,
        },
        contactEmpty: {
          color: theme.placeholder,
          fontStyle: "italic",
        },
        link: {
          color: theme.primary,
          textDecoration: "none",
          transition: "color 0.2s ease",
        },
        sectionTitle: {
          fontSize: "11px",
          fontWeight: "700",
          textTransform: "uppercase",
          letterSpacing: "0.12em",
          color: theme.previewAccent,
          margin: "0 0 10px",
          paddingBottom: "6px",
          borderBottom: `2px solid ${theme.previewAccent}`,
          display: "inline-block",
        },
        body: {
          fontSize: "14px",
          lineHeight: "1.65",
          color: theme.textSoft,
        },
        bodyEmpty: {
          color: theme.placeholder,
          fontStyle: "italic",
        },
        useSkillPills: true,
        skillPill: {
          background: theme.skillBg,
          color: theme.skillText,
          padding: "4px 12px",
          borderRadius: "20px",
          fontSize: "12px",
          fontWeight: "500",
          border: `1px solid ${theme.skillBorder}`,
        },
        separator: " | ",
      };
  }
}
