export type PageImage = {
  page: number;
  dataUrl: string;
  width: number;
  height: number;
};

export type Question = {
  id: string;
  label: string;
  text: string;
  pageStart: number;
  pageEnd: number;
  marks?: number | null;
};

export type AnswerRegion = {
  page: number;
  box: [number, number, number, number];
};

export type Answer = {
  id: string;
  label: string | null;
  text: string;
  regions: AnswerRegion[];
};

export type Mapping = {
  questionId: string;
  answerId: string | null;
  confidence: number;
  status: "answered" | "unanswered" | "unmatched";
  feedback?: string;
  score?: number | null;
  maxMarks?: number | null;
};

export type AnalysisResult = {
  questions: Question[];
  answers: Answer[];
  mappings: Mapping[];
  unmatchedAnswerIds?: string[];
  overall: { score: number | null; maxScore: number | null; summary: string };
};
