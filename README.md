# VedaAI — AI-Powered Assessment & Grading Assistant

> **Developed by Maitree Jaiswal**  
> *A smart teaching assistant web application designed to parse question papers, map handwritten student answers, and automate assessment grading using multimodal AI.*

---

## 🚀 Live Demo & Repository
* **GitHub Repository:** [https://github.com/YOUR_USERNAME/vedaai-assessment](https://github.com/YOUR_USERNAME/vedaai-assessment)
* **Live Deployed URL:** *[Insert your Vercel / deployment URL here]*

---

## 📌 Overview & Goal
Evaluating handwritten examinations is time-consuming and prone to human inconsistency. **VedaAI** streamlines this workflow by enabling teachers to upload a **Question Paper (PDF/Images)** and a **Student Handwritten Answer Sheet (PDF/Images)**. 

The application automatically extracts questions in order, parses student responses, maps them together—even if answered out of order or across multiple pages—and delivers an instant, interactive grading summary with AI-driven feedback.

---

## ✨ Key Features & Assignment Scope Implemented

### 1. Core Workflow
* **Question Extraction:** Automatically parses and structures questions from the question paper in their correct printed order.
* **Answer Extraction & Mapping:** Extracts handwritten responses from the student's submission sheet and maps them to their respective question IDs (e.g., treating sub-parts like `11(a)` and `11(b)` as distinct entries).
* **Interactive Side-by-Side Interface:** Built closely adhering to the reference Figma design, providing a clean split-screen experience between evaluation breakdown and document visualization.
* **Smart Highlighting:** Clicking on any evaluated question dynamically points to or highlights the corresponding region on the student's answer sheet.

### 2. Edge-Case Handling
* **Out-of-Order Answers:** Accurately aligns answers even if a student skips questions or answers them out of sequence.
* **Multi-Page Support:** Seamlessly converts multi-page PDF answer sheets into sequential page frames for end-to-end processing.
* **Unanswered & Mismatched Questions:** Explicitly flags blank spaces, unanswered questions, or stray marks that do not map to any prompt.
* **Noisy Scans & Handwriting:** Leverages multimodal vision capabilities to handle uneven lighting, varied handwriting styles, and standard document noise without breaking.

---

## 🛠️ Tech Stack & AI Architecture
* **Frontend & Backend Framework:** [Next.js (App Router)](https://nextjs.org/) + React
* **Styling:** Tailwind CSS / Custom Modular CSS matching the Figma layout
* **AI Model/API:** Google Gemini (`gemini-3.6-flash`) utilizing multimodal vision and structured JSON outputs
* **Data Storage:** Stateless / In-memory execution (No database or authentication required)

---

## 📂 Example Testing PDFs (Sample Files)
To test the application out-of-the-box, you can use sample files placed in your local project environment (or download standard test papers):
* **Sample Question Paper (`sample_exam.pdf`):** Standard multi-section test featuring printed questions and distinct sub-parts (`a`, `b`).
* **Sample Answer Sheet (`sample_answer_sheet.pdf`):** Handwritten response sheet featuring sequential, multi-page layout with occasional out-of-order sequencing to test edge-case mapping.

---

## ⚙️ Getting Started Locally

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/YOUR_USERNAME/vedaai-assessment.git](https://github.com/YOUR_USERNAME/vedaai-assessment.git)
   cd vedaai-assessment
