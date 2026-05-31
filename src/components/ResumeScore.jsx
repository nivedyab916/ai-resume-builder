import { theme } from "../theme";
import {
  calculateResumeScore,
  getScoreColor,
} from "../utils/calculateResumeScore";

function ResumeScore({ resumeData, sectionVisibility }) {
  const score = calculateResumeScore(resumeData, sectionVisibility);
  const scoreColor = getScoreColor(score, theme);

  return (
    <div
      style={{
        background: theme.card,
        borderRadius: theme.radius,
        boxShadow: theme.shadow,
        border: `1px solid ${theme.border}`,
        padding: "18px 20px",
        marginBottom: "16px",
        transition: "box-shadow 0.3s ease, transform 0.2s ease",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "12px",
        }}
      >
        <h3
          style={{
            margin: 0,
            fontSize: "14px",
            fontWeight: "700",
            color: theme.text,
            letterSpacing: "-0.01em",
          }}
        >
          Resume Score
        </h3>
        <span
          style={{
            fontSize: "20px",
            fontWeight: "700",
            color: scoreColor,
            transition: "color 0.3s ease",
          }}
        >
          {score}
          <span style={{ fontSize: "13px", color: theme.muted, fontWeight: "500" }}>
            /100
          </span>
        </span>
      </div>

      <div
        style={{
          height: "8px",
          background: theme.borderLight,
          borderRadius: "999px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${score}%`,
            background: scoreColor,
            borderRadius: "999px",
            transition: "width 0.4s ease, background 0.3s ease",
          }}
        />
      </div>

      <p
        style={{
          margin: "10px 0 0",
          fontSize: "12px",
          color: theme.muted,
          lineHeight: "1.4",
        }}
      >
        {score === 100
          ? "Excellent! Your resume is complete."
          : score >= 80
            ? "Almost there — fill in the remaining sections."
            : "Add more details to improve your resume score."}
      </p>
    </div>
  );
}

export default ResumeScore;
