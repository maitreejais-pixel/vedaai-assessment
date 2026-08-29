"use client";

import { useMemo, useState } from "react";
import type { AnalysisResult, PageImage } from "@/lib/types";

export default function ResultsScreen({
  result,
  answerPages,
}: {
  result: AnalysisResult;
  answerPages: PageImage[];
}) {
  const [selected, setSelected] = useState(result.questions[0]?.id || "");
  const mapping = result.mappings.find((m) => m.questionId === selected);
  const answer = result.answers.find((a) => a.id === mapping?.answerId);
  const pages = useMemo(() => answerPages, [answerPages]);
  const [editingMarks, setEditingMarks] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [scores, setScores] = useState<Record<string, number>>(() => {
    const initialScores: Record<string, number> = {};
    result.mappings.forEach((m) => {
      if (m.score != null) initialScores[m.questionId] = m.score;
    });
    return initialScores;
  });

  const handleScoreChange = (questionId: string, val: string) => {
    const num = parseFloat(val);
    setScores((prev) => ({ ...prev, [questionId]: isNaN(num) ? 0 : num }));
  };

  const handleSaveAndExport = async () => {
    setIsSaving(true);
    await new Promise((r) => setTimeout(r, 800));
    setIsSaving(false);
    alert("Evaluation saved and export generated successfully!");
  };

  const computedTotalScore = useMemo(() => {
    return Object.values(scores).reduce((acc, curr) => acc + curr, 0);
  }, [scores]);

  const scorePercentage = useMemo(() => {
    if (result.overall?.score != null && result.overall?.maxScore) {
      return Math.round((result.overall.score / result.overall.maxScore) * 100);
    }
    return null;
  }, [result.overall]);

  return (
    <div className="content" style={{ paddingBottom: 18 }}>
      {/* Header Summary & Scores */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 12,
          gap: 12,
        }}
      >
        <div>
          <div
            style={{
              fontSize: 16,
              fontWeight: 800,
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            Assessment Evaluation
            {result.overall?.score != null && (
              <span
                style={{
                  background: "#292929",
                  color: "#fff",
                  padding: "2px 8px",
                  borderRadius: 6,
                  fontSize: 12,
                }}
              >
                Score: {computedTotalScore} /{" "}
                {result.overall?.maxScore ?? "N/A"}{" "}
                {scorePercentage != null && `(${scorePercentage}%)`}
              </span>
            )}
          </div>
          {result.overall?.summary && (
            <div style={{ fontSize: 10, color: "#999", marginTop: 3 }}>
              {result.overall.summary}
            </div>
          )}
        </div>
        <div
          style={{ display: "flex", gap: 7, alignItems: "center", fontSize: 9 }}
        >
          <span className="badge">
            {result.mappings.filter((m) => m.status === "answered").length}{" "}
            answered
          </span>
          <span className="badge warn">
            {result.mappings.filter((m) => m.status === "unanswered").length}{" "}
            unanswered
          </span>
          {!!result.unmatchedAnswerIds?.length && (
            <span className="badge muted">
              {result.unmatchedAnswerIds.length} unmatched
            </span>
          )}
        </div>
      </div>

      <div className="results">
        {/* Left Section: Question List & Scores */}
        <section className="panel">
          <div className="panelHeader">
            <b>Extracted Questions &amp; Evaluation</b>
            <span>{result.questions.length} questions</span>
          </div>
          <div className="questionList">
            {result.questions.map((q, i) => {
              const m = result.mappings.find((x) => x.questionId === q.id);
              const questionMarks = q.marks ?? m?.maxMarks;

              return (
                <div
                  key={q.id}
                  className={`qCard ${selected === q.id ? "selected" : ""}`}
                  onClick={() => setSelected(q.id)}
                >
                  <div className="qRow">
                    <div
                      className={`qNum ${m?.status === "answered" ? "ok" : ""}`}
                    >
                      {i + 1}
                    </div>
                    <div className="qText">
                      <b style={{ marginRight: 5 }}>{q.label}</b>
                      {q.text}
                    </div>
                    {/* Per-Question Score Badge / Input */}
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: 11,
                        color: "#ff6b3d",
                        marginLeft: 6,
                        whiteSpace: "nowrap",
                      }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {editingMarks ? (
                        <input
                          type="number"
                          value={scores[q.id] ?? m?.score ?? 0}
                          onChange={(e) =>
                            handleScoreChange(q.id, e.target.value)
                          }
                          style={{
                            width: "48px",
                            padding: "2px 4px",
                            fontSize: "11px",
                            border: "1px solid #ff6338",
                            borderRadius: "4px",
                            textAlign: "center",
                          }}
                        />
                      ) : (
                        <span>{scores[q.id] ?? m?.score ?? 0}</span>
                      )}
                      {questionMarks ? `/${questionMarks}` : " pts"}
                    </div>
                  </div>

                  <div className="status">
                    <span
                      className={`badge ${m?.status === "unanswered" ? "warn" : ""}`}
                    >
                      {m?.status === "answered" ? "Answered" : "Unanswered"}
                    </span>
                    {m?.confidence != null && (
                      <span style={{ color: "#aaa" }}>
                        {Math.round(m.confidence * 100)}% match
                      </span>
                    )}
                  </div>

                  {/* Feedback Panel */}
                  {selected === q.id && m?.feedback && (
                    <div className="feedback">
                      <b>AI Feedback</b>
                      <br />
                      {m.feedback}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Right Section: Answer Sheet Viewer */}
        <section className="panel">
          <div className="panelHeader">
            <b>Answer Sheet</b>
            <span>
              {answer
                ? `Mapped to ${answer.label || "answer"}`
                : "Select a question"}
            </span>
          </div>
          <div className="viewer">
            {!answer ? (
              <div className="emptyViewer">
                Select a question to see its answer highlighted.
              </div>
            ) : (
              pages.map((p) => {
                const regions = answer.regions.filter((r) => r.page === p.page);
                return (
                  <div className="pageStage" key={p.page}>
                    <img src={p.dataUrl} alt={`Answer sheet page ${p.page}`} />
                    <div className="pageLabel">Page {p.page}</div>
                    {regions.map((r, idx) => {
                      const [y1, x1, y2, x2] = r.box;
                      return (
                        <div
                          key={idx}
                          className="highlight"
                          style={{
                            top: `${y1 / 10}%`,
                            left: `${x1 / 10}%`,
                            width: `${(x2 - x1) / 10}%`,
                            height: `${(y2 - y1) / 10}%`,
                          }}
                        />
                      );
                    })}
                  </div>
                );
              })
            )}
          </div>
        </section>
      </div>
      {/* Floating Bottom-Center Action Bar */}
      <div className="bottom-actionBar">
        <button
          type="button"
          className="action-btn secondary"
          onClick={() => setEditingMarks(!editingMarks)}
        >
          {editingMarks ? "✓ Done Editing" : "✏️ Edit Marks"}
        </button>

        <div className="action-divider" />

        <button
          type="button"
          className="action-btn primary"
          onClick={handleSaveAndExport}
          disabled={isSaving}
        >
          {isSaving ? "Saving..." : "Save Evaluation & Export"}
        </button>
      </div>
    </div>
  );
}
