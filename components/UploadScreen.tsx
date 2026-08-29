"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  FileText,
  Image as ImageIcon,
  Upload,
  X,
  Sparkles,
  CheckCircle2,
  Check,
} from "lucide-react";
import PdfPages from "./PdfPages";
import type { AnalysisResult, PageImage } from "@/lib/types";

const accepted = ".pdf,.png,.jpg,.jpeg,.webp";
const MAX_SIZE = 10 * 1024 * 1024;

type FileState = { file: File; pages: PageImage[] } | null;

const STAGES = [
  { label: "Extracting questions…", threshold: 24 },
  { label: "Reading handwritten answers…", threshold: 52 },
  { label: "Mapping answers to questions…", threshold: 78 },
  { label: "Preparing teacher view…", threshold: 94 },
] as const;

function DropZone({
  title,
  fileState,
  setFileState,
}: {
  title: string;
  fileState: FileState;
  setFileState: (v: FileState) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);
  const [renderFile, setRenderFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");

  const acceptFile = useCallback(
    (file: File) => {
      setFileError("");
      if (!file.type.includes("pdf") && !file.type.startsWith("image/")) {
        setFileError("Unsupported file type. Use PDF, JPG, PNG or WEBP.");
        return;
      }
      if (file.size > MAX_SIZE) {
        setFileError("File is larger than 10MB.");
        return;
      }
      if (file.type === "application/pdf") {
        setRenderFile(file);
        setFileState({ file, pages: [] });
      } else {
        const reader = new FileReader();
        reader.onload = () =>
          setFileState({
            file,
            pages: [
              { page: 1, dataUrl: String(reader.result), width: 0, height: 0 },
            ],
          });
        reader.readAsDataURL(file);
      }
    },
    [setFileState],
  );

  useEffect(() => {
    if (
      fileState?.file !== renderFile &&
      fileState?.file.type !== "application/pdf"
    )
      setRenderFile(null);
  }, [fileState, renderFile]);

  return (
    <>
      {renderFile && (
        <PdfPages
          file={renderFile}
          onPages={(pages) => setFileState({ file: renderFile, pages })}
        />
      )}
      <div
        className={`drop ${drag ? "drag" : ""}`}
        onDragEnter={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragOver={(e) => e.preventDefault()}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          const f = e.dataTransfer.files[0];
          if (f) acceptFile(f);
        }}
      >
        <input
          ref={inputRef}
          hidden
          type="file"
          accept={accepted}
          onChange={(e) => e.target.files?.[0] && acceptFile(e.target.files[0])}
        />
        {!fileState ? (
          <>
            <div className="drop-icon-wrap">
              <Upload size={18} strokeWidth={1.8} />
            </div>
            <strong>Upload {title}</strong>
            <small>
              PDF, JPG, PNG · Max 10MB ·{" "}
              <span
                className="drop-browse-link"
                onClick={() => inputRef.current?.click()}
              >
                browse
              </span>
            </small>
            <button
              type="button"
              className="cta"
              onClick={() => inputRef.current?.click()}
            >
              Choose file
            </button>
            {fileError && <div className="file-error">{fileError}</div>}
          </>
        ) : (
          <div className="file-ready">
            <div className="file-ready-top">
              <div className="fileIcon">
                {fileState.file.type === "application/pdf" ? (
                  "PDF"
                ) : (
                  <ImageIcon size={11} />
                )}
              </div>
              <div className="fileText">
                <b>{fileState.file.name}</b>
                <span>
                  {fileState.pages.length
                    ? `${fileState.pages.length} page${fileState.pages.length > 1 ? "s" : ""} ready`
                    : "Rendering…"}
                </span>
              </div>
              <button
                className="remove"
                type="button"
                onClick={() => {
                  setFileState(null);
                  setRenderFile(null);
                  setFileError("");
                }}
              >
                <X size={14} />
              </button>
            </div>

            <div className="file-thumbs">
              {fileState.pages.length > 0
                ? fileState.pages.map((p) => (
                    <div className="file-thumb" key={p.page}>
                      <img src={p.dataUrl} alt={`Page ${p.page}`} />
                      <span className="file-thumb-badge">{p.page}</span>
                    </div>
                  ))
                : [0, 1, 2].map((i) => (
                    <div className="file-thumb-skeleton" key={i} />
                  ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default function UploadScreen({
  onComplete,
}: {
  onComplete: (
    result: AnalysisResult,
    questionPages: PageImage[],
    answerPages: PageImage[],
  ) => void;
}) {
  const [question, setQuestion] = useState<FileState>(null);
  const [answer, setAnswer] = useState<FileState>(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState("Preparing documents…");
  const [error, setError] = useState("");

  const questionReady = !!question?.pages.length;
  const answerReady = !!answer?.pages.length;

  async function analyze() {
    if (!question?.pages.length || !answer?.pages.length) return;
    setLoading(true);
    setError("");
    let index = 0;
    const timer = window.setInterval(() => {
      if (index < STAGES.length) {
        setStage(STAGES[index].label);
        setProgress(STAGES[index].threshold);
        index++;
      }
    }, 1100);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          questionPages: question.pages,
          answerPages: answer.pages,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Analysis failed");
      setProgress(100);
      setStage("Done");
      window.setTimeout(
        () => onComplete(data, question.pages, answer.pages),
        300,
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "Analysis failed");
      setLoading(false);
    } finally {
      window.clearInterval(timer);
    }
  }

  if (loading) {
    const currentIndex = STAGES.findIndex((s) => s.label === stage);
    return (
      <div className="processing">
        <div className="process-orbit">
          <div className="process-orbit-ring" />
          <div className="process-orbit-center">
            <Sparkles size={22} />
          </div>
        </div>
        <h2>{stage}</h2>
        <p>This may take a little while</p>

        <div className="process-steps">
          {STAGES.map((s, i) => {
            const state =
              i < currentIndex ? "done" : i === currentIndex ? "current" : "";
            return (
              <div className={`process-step ${state}`} key={s.label}>
                <span className="process-step-icon">
                  {state === "done" && <Check size={11} />}
                </span>
                {s.label}
              </div>
            );
          })}
        </div>

        <div className="progress" style={{ marginTop: 24 }}>
          <div style={{ width: `${progress}%` }} />
        </div>
        <p>{progress}%</p>
      </div>
    );
  }

  return (
    <div className="content">
      <div className="heading">
        <div className="upload-eyebrow">
          <Sparkles size={11} />
          AI-Powered Mapping
        </div>
        <h1>
          Upload <span>Question Paper &amp; Answer Sheets</span>
        </h1>
        <p>
          Drop in both files and VedaAI extracts, maps, and highlights every
          answer.
        </p>
      </div>

      <div className="upload-steps">
        <div className={`upload-step ${questionReady ? "done" : "current"}`}>
          <div className="upload-step-circle">
            {questionReady ? <Check size={13} /> : "1"}
          </div>
          <span>Question paper</span>
        </div>

        <div
          className="upload-step-line"
          style={{ ["--fill" as any]: questionReady ? 1 : 0 }}
        />

        <div
          className={`upload-step ${answerReady ? "done" : questionReady ? "current" : ""}`}
        >
          <div className="upload-step-circle">
            {answerReady ? <Check size={13} /> : "2"}
          </div>
          <span>Answer sheet</span>
        </div>

        <div
          className="upload-step-line"
          style={{ ["--fill" as any]: answerReady ? 1 : 0 }}
        />

        <div
          className={`upload-step ${questionReady && answerReady ? "current" : ""}`}
        >
          <div className="upload-step-circle">3</div>
          <span>Start mapping</span>
        </div>
      </div>

      <div className="uploadWrap">
        <div className="uploadIllustration">🧑‍🏫</div>
        <div className="uploadCards">
          <DropZone
            title="Question Paper"
            fileState={question}
            setFileState={setQuestion}
          />
          <DropZone
            title="Answer Sheet"
            fileState={answer}
            setFileState={setAnswer}
          />
        </div>
        <button
          className="cta"
          disabled={!questionReady || !answerReady}
          onClick={analyze}
        >
          <Sparkles
            size={12}
            style={{ verticalAlign: "-2px", marginRight: 5 }}
          />{" "}
          Start Mapping →
        </button>
        {error && (
          <div
            style={{
              marginTop: 12,
              textAlign: "center",
              color: "#c84b2a",
              fontSize: 11,
            }}
          >
            {error}
          </div>
        )}
        <p className="hint">
          <CheckCircle2
            size={10}
            style={{ verticalAlign: "-2px", marginRight: 4 }}
          />
          Once both files are uploaded, you’ll be able to map answers with
          questions.
        </p>
      </div>
    </div>
  );
}
