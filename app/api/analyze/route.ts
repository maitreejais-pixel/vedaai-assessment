import { NextResponse } from "next/server";
import { gemini, imagePart, modelName } from "@/lib/gemini";
import type {
  PageImage,
  Question,
  Answer,
  Mapping,
  AnalysisResult,
} from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 120;

function parseJson<T>(text: string): T {
  const cleaned = text
    .replace(/^```json\s*/i, "")
    .replace(/```\s*$/i, "")
    .trim();
  return JSON.parse(cleaned) as T;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      questionPages: PageImage[];
      answerPages: PageImage[];
    };

    if (!body.questionPages?.length || !body.answerPages?.length) {
      return NextResponse.json(
        { error: "Both documents are required." },
        { status: 400 },
      );
    }

    const client = gemini();

    // Map image arrays for single multi-modal payload
    const qImages = body.questionPages.map((p) => imagePart(p.dataUrl));
    const aImages = body.answerPages.map((p) => imagePart(p.dataUrl));

    const prompt = `You are an expert AI teacher evaluating an exam paper against a student's handwritten answer sheet.

Images 1 to ${qImages.length} are the printed Question Paper pages.
Images ${qImages.length + 1} to ${qImages.length + aImages.length} are the student's handwritten Answer Sheet pages.

Task:
1. Extract all questions from the question paper in exact printed order with labels, texts, and marks.
2. Transcribe the student's handwritten answers and identify bounding box regions [ymin, xmin, ymax, xmax] normalized 0-1000 relative to that answer page image.
3. Map student answers to questions, evaluate correctness, assign scores, and provide concise feedback.

Return JSON with this EXACT schema:
{
  "questions": [
    {
      "id": "q-1",
      "label": "1.",
      "text": "Extracted question text",
      "pageStart": 1,
      "pageEnd": 1,
      "marks": 5
    }
  ],
  "answers": [
    {
      "id": "a-1",
      "label": "1.",
      "text": "Transcribed handwritten answer text",
      "regions": [
        {
          "page": 1,
          "box": [100, 100, 300, 800]
        }
      ]
    }
  ],
  "mappings": [
    {
      "questionId": "q-1",
      "answerId": "a-1",
      "confidence": 0.95,
      "status": "answered",
      "feedback": "Concise evaluation feedback",
      "score": 5,
      "maxMarks": 5
    }
  ],
  "unmatchedAnswerIds": [],
  "overall": {
    "score": 5,
    "maxScore": 5,
    "summary": "2-sentence overall evaluation summary."
  }
}

Evaluation Rules:
- Preserve question numbers/sub-parts ("1 (a)", "Q2", etc.) precisely.
- Match answers semantically and visually using the attached answer sheet images.
- For answered questions: set status to "answered", calculate maxMarks (default 5 if unstated), and assign an integer score (0 to maxMarks).
- For unanswered questions: set answerId to null, status to "unanswered", score to 0, and feedback noting it was omitted.
- Calculate overall score and maxScore as total sums.`;

    const response = await client.models.generateContent({
      model: modelName(),
      contents: [...qImages, ...aImages, prompt],
      config: {
        responseMimeType: "application/json",
        temperature: 0.1,
      },
    });

    if (!response.text) {
      throw new Error("Gemini returned an empty response");
    }

    const data = parseJson<{
      questions: Question[];
      answers: Answer[];
      mappings: Mapping[];
      unmatchedAnswerIds: string[];
      overall: AnalysisResult["overall"];
    }>(response.text);

    return NextResponse.json({
      questions: data.questions || [],
      answers: data.answers || [],
      mappings: data.mappings || [],
      unmatchedAnswerIds: data.unmatchedAnswerIds || [],
      overall: data.overall || {
        score: 0,
        maxScore: 0,
        summary: "No summary available.",
      },
    });
  } catch (error) {
    console.error("API Error:", error);
    const message = error instanceof Error ? error.message : "Analysis failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
