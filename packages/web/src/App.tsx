import { appName } from "@draftwise/shared";
import "./styles.css";

const workflowSteps = [
  "Create a reusable profile vault",
  "Paste a job description",
  "Generate grounded resume and cover letter drafts",
  "Review evidence, tune, and export"
];

export function App() {
  return (
    <main className="app-shell">
      <section className="intro">
        <p className="eyebrow">Local-first resume and cover-letter generation</p>
        <h1>{appName}</h1>
        <p>
          Build tailored, ATS-friendly documents from a saved professional profile without
          recreating your experience for every application.
        </p>
      </section>

      <section className="workflow" aria-label="Core workflow">
        {workflowSteps.map((step, index) => (
          <article className="workflow-step" key={step}>
            <span>{index + 1}</span>
            <p>{step}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
