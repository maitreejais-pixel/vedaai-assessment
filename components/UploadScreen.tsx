"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FileText, Image as ImageIcon, Upload, X, Sparkles, CheckCircle2 } from "lucide-react";
import PdfPages from "./PdfPages";
import type { AnalysisResult, PageImage } from "@/lib/types";

const accepted = ".pdf,.png,.jpg,.jpeg,.webp";

type FileState = { file: File; pages: PageImage[] } | null;

function DropZone({ title, fileState, setFileState }: { title: string; fileState: FileState; setFileState: (v: FileState) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);
  const [renderFile, setRenderFile] = useState<File | null>(null);

  const acceptFile = useCallback((file: File) => {
    if (!file.type.includes("pdf") && !file.type.startsWith("image/")) return;
    if (file.type === "application/pdf") {
      setRenderFile(file);
      setFileState({ file, pages: [] });
    } else {
      const reader = new FileReader();
      reader.onload = () => setFileState({ file, pages: [{ page: 1, dataUrl: String(reader.result), width: 0, height: 0 }] });
      reader.readAsDataURL(file);
    }
  }, [setFileState]);

  useEffect(() => {
    if (fileState?.file !== renderFile && fileState?.file.type !== "application/pdf") setRenderFile(null);
  }, [fileState, renderFile]);

  return <>
    {renderFile && <PdfPages file={renderFile} onPages={(pages) => setFileState({ file: renderFile, pages })} />}
    <div className={`drop ${drag ? "drag" : ""}`}
      onDragEnter={(e) => { e.preventDefault(); setDrag(true); }}
      onDragOver={(e) => e.preventDefault()}
      onDragLeave={() => setDrag(false)}
      onDrop={(e) => { e.preventDefault(); setDrag(false); const f = e.dataTransfer.files[0]; if (f) acceptFile(f); }}>
      <input ref={inputRef} hidden type="file" accept={accepted} onChange={(e) => e.target.files?.[0] && acceptFile(e.target.files[0])} />
      {!fileState ? <>
        <Upload size={20} strokeWidth={1.6} />
        <strong>Upload {title}</strong>
        <small>PDF, JPG, PNG · Max 10MB</small>
        <button type="button" className="cta" onClick={() => inputRef.current?.click()}>Choose file</button>
      </> : <div className="fileChip">
        <div className="fileIcon">PDF</div>
        <div className="fileText"><b>{fileState.file.name}</b><span>{fileState.pages.length ? `${fileState.pages.length} page${fileState.pages.length > 1 ? "s" : ""} ready` : "Rendering…"}</span></div>
        <button className="remove" type="button" onClick={() => { setFileState(null); setRenderFile(null); }}><X size={14}/></button>
      </div>}
    </div>
  </>;
}

export default function UploadScreen({ onComplete }: { onComplete: (result: AnalysisResult, questionPages: PageImage[], answerPages: PageImage[]) => void }) {
  const [question, setQuestion] = useState<FileState>(null);
  const [answer, setAnswer] = useState<FileState>(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState("Preparing documents…");
  const [error, setError] = useState("");

  async function analyze() {
    if (!question?.pages.length || !answer?.pages.length) return;
    setLoading(true); setError("");
    const stages = [
      ["Extracting questions…", 24],
      ["Reading handwritten answers…", 52],
      ["Mapping answers to questions…", 78],
      ["Preparing teacher view…", 94],
    ] as const;
    let index = 0;
    const timer = window.setInterval(() => { if (index < stages.length) { setStage(stages[index][0]); setProgress(stages[index][1]); index++; } }, 1100);
    try {
      const res = await fetch("/api/analyze", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ questionPages: question.pages, answerPages: answer.pages }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Analysis failed");
      setProgress(100); setStage("Done");
      window.setTimeout(() => onComplete(data, question.pages, answer.pages), 300);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Analysis failed");
      setLoading(false);
    } finally { window.clearInterval(timer); }
  }

  if (loading) return <div className="processing"><div className="spark">✦</div><h2>{stage}</h2><p>This may take a little while</p><div className="progress"><div style={{ width: `${progress}%` }} /></div><p>{progress}%</p></div>;

  return <div className="content">
    <div className="heading"><h1>Upload <span>Question Paper &amp; Answer Sheets</span></h1><p>Upload both files to get started</p></div>
    <div className="uploadWrap">
      <div className="uploadIllustration">🧑‍🏫</div>
      <div className="uploadCards">
        <DropZone title="Question Paper" fileState={question} setFileState={setQuestion} />
        <DropZone title="Answer Sheet" fileState={answer} setFileState={setAnswer} />
      </div>
      <button className="cta" disabled={!question?.pages.length || !answer?.pages.length} onClick={analyze}><Sparkles size={12} style={{ verticalAlign:"-2px", marginRight:5 }} /> Start Mapping →</button>
      {error && <div style={{ marginTop:12, textAlign:"center", color:"#c84b2a", fontSize:11 }}>{error}</div>}
      <p className="hint"><CheckCircle2 size={10} style={{ verticalAlign:"-2px", marginRight:4 }} />Once both files are uploaded, you’ll be able to map answers with questions.</p>
    </div>
  </div>;
}
