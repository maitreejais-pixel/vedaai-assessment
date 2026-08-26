"use client";

import { useState } from "react";
import {
  Bell,
  ChevronDown,
  CircleHelp,
  Menu,
  Settings,
  Sparkles,
} from "lucide-react";
import UploadScreen from "@/components/UploadScreen";
import ResultsScreen from "@/components/ResultsScreen";
import Link from "next/link";
import type { AnalysisResult, PageImage } from "@/lib/types";

export default function AssessmentEvaluationView() {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [answerPages, setAnswerPages] = useState<PageImage[]>([]);

  return (
    <div className="app">
      <header className="topbar">
        <Link href="/" className="crumb">
          ← <span>Exams</span>
        </Link>
        <div className="profile">
          <CircleHelp size={14} />
          <Bell size={14} />
          <Sparkles size={14} />
          <span className="avatar">M</span>
          <b>Machur Rastogi</b>
          <ChevronDown size={12} />
        </div>
      </header>
      {!result ? (
        <UploadScreen
          onComplete={(r, _q, a) => {
            setResult(r);
            setAnswerPages(a);
          }}
        />
      ) : (
        <ResultsScreen result={result} answerPages={answerPages} />
      )}
    </div>
  );
}
