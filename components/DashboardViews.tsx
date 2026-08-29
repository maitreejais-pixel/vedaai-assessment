import React from "react";
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  FileSearch,
  Highlighter,
  Sparkles,
  Upload,
  Zap,
  ShieldCheck,
  Search,
  Filter,
  MoreHorizontal,
  Star,
  Clock,
  Download,
  Eye,
  Grid2X2,
  List,
  Plus,
  FolderOpen,
  FileText,
  BookOpen,
  BarChart3,
  Calendar,
  Users,
  AlertCircle,
  ChevronRight,
  X,
  ClipboardList,
  FlaskConical,
  HelpCircle,
  User as UserIcon,
  Lock,
  Bell,
  Palette,
  Cpu,
  Trash2,
  EyeOff,
  Camera,
} from "lucide-react";
import ClassroomView from "./ClassroomView";

export { ClassroomView };

interface HomeViewProps {
  onStartAssessment?: () => void;
}

export function HomeView({ onStartAssessment }: HomeViewProps) {
  return (
    <div className="veda-home">
      {/* HERO */}
      <section className="veda-hero">
        <div className="hero-copy">
          <div className="veda-eyebrow">
            <span className="eyebrow-dot" />
            AI-POWERED ASSESSMENT
          </div>

          <h1>
            Assessment,
            <br />
            <span>understood.</span>
          </h1>

          <p className="hero-description">
            VedaAI extracts questions, reads handwritten answers, maps them
            intelligently, and shows teachers exactly where every answer
            appears.
          </p>

          <div className="hero-actions">
            <button className="hero-primary" onClick={onStartAssessment}>
              Start an Assessment
              <ArrowRight size={16} />
            </button>

            <button
              className="hero-secondary"
              onClick={() =>
                document
                  .getElementById("veda-how-it-works")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              See how it works
            </button>
          </div>

          <div className="hero-trust">
            <span>
              <CheckCircle2 size={13} />
              Question extraction
            </span>
            <span>
              <CheckCircle2 size={13} />
              Answer mapping
            </span>
            <span>
              <CheckCircle2 size={13} />
              Exact highlighting
            </span>
          </div>
        </div>

        {/* HERO PRODUCT CARD */}
        <div className="hero-visual">
          <div className="hero-glow" />

          <div className="floating-card floating-card-top">
            <div className="mini-icon">
              <Sparkles size={14} />
            </div>
            <div>
              <strong>AI Mapping</strong>
              <span>19 answers identified</span>
            </div>
          </div>

          <div className="assessment-preview">
            <div className="preview-top">
              <div>
                <span className="preview-label">ASSESSMENT</span>
                <h3>Physics — Unit Test</h3>
              </div>
              <span className="preview-status">Analyzed</span>
            </div>

            <div className="preview-stats">
              <div>
                <strong>24</strong>
                <span>Questions</span>
              </div>
              <div>
                <strong>19</strong>
                <span>Answered</span>
              </div>
              <div>
                <strong>5</strong>
                <span>Unanswered</span>
              </div>
            </div>

            <div className="preview-list">
              <div className="preview-row">
                <span className="preview-number">11(a)</span>
                <span className="preview-question">
                  Explain Newton's first law...
                </span>
                <span className="preview-check">
                  <CheckCircle2 size={14} />
                </span>
              </div>

              <div className="preview-row active-preview">
                <span className="preview-number">11(b)</span>
                <span className="preview-question">
                  Define inertia and explain...
                </span>
                <span className="preview-check">
                  <Highlighter size={14} />
                </span>
              </div>

              <div className="preview-row">
                <span className="preview-number">12(a)</span>
                <span className="preview-question">
                  State the principle of...
                </span>
                <span className="preview-unanswered">—</span>
              </div>

              <div className="preview-row">
                <span className="preview-number">12(b)</span>
                <span className="preview-question">
                  Calculate the velocity...
                </span>
                <span className="preview-check">
                  <CheckCircle2 size={14} />
                </span>
              </div>
            </div>

            <div className="preview-footer">
              <span>AI confidence</span>
              <div className="confidence-bar">
                <div />
              </div>
              <strong>94%</strong>
            </div>
          </div>

          <div className="floating-card floating-card-bottom">
            <div className="location-icon">
              <FileSearch size={14} />
            </div>
            <div>
              <strong>Answer located</strong>
              <span>Page 4 · Question 11(b)</span>
            </div>
          </div>
        </div>
      </section>

      {/* VALUE STRIP */}
      <section className="veda-value-strip">
        <div>
          <Sparkles size={17} />
          <span>AI Question Extraction</span>
        </div>
        <div>
          <Brain size={17} />
          <span>Intelligent Answer Mapping</span>
        </div>
        <div>
          <Highlighter size={17} />
          <span>Precise Answer Highlighting</span>
        </div>
        <div>
          <Zap size={17} />
          <span>Faster Review</span>
        </div>
      </section>

      {/* WHY VEDAAI */}
      <section className="veda-section why-section">
        <div className="section-heading">
          <span className="section-eyebrow">WHY VEDAAI</span>
          <h2>
            Teachers shouldn't have to
            <br />
            <span>search for answers.</span>
          </h2>
          <p>
            Reviewing handwritten assessments shouldn't mean scanning page after
            page. VedaAI brings every question, answer and location together in
            one place.
          </p>
        </div>

        <div className="benefit-grid">
          <div className="benefit-card large-benefit">
            <div className="benefit-number">01</div>
            <div className="benefit-icon">
              <FileSearch size={20} />
            </div>
            <h3>Find every question</h3>
            <p>
              Extract questions in their original printed order, including
              labelled sub-parts such as 11(a) and 11(b).
            </p>
          </div>

          <div className="benefit-card">
            <div className="benefit-number">02</div>
            <div className="benefit-icon">
              <Brain size={20} />
            </div>
            <h3>Map answers intelligently</h3>
            <p>
              Answers can be identified even when students answer questions out
              of order.
            </p>
          </div>

          <div className="benefit-card">
            <div className="benefit-number">03</div>
            <div className="benefit-icon">
              <Highlighter size={20} />
            </div>
            <h3>See the exact evidence</h3>
            <p>
              Jump directly to the region of the answer sheet where the
              student's response was written.
            </p>
          </div>

          <div className="benefit-card">
            <div className="benefit-number">04</div>
            <div className="benefit-icon">
              <ShieldCheck size={20} />
            </div>
            <h3>Keep teachers in control</h3>
            <p>
              AI assists the review process while the teacher remains in control
              of the final assessment.
            </p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="veda-how-it-works" className="veda-section how-section">
        <div className="section-heading centered-heading">
          <span className="section-eyebrow">HOW VEDAAI WORKS</span>
          <h2>
            From paper to
            <br />
            <span>understanding.</span>
          </h2>
          <p>
            Four simple steps turn a handwritten assessment into a structured,
            reviewable result.
          </p>
        </div>

        <div className="workflow">
          {/* STEP 01 */}
          <div className="workflow-step">
            <div className="workflow-image">
              <img
                src="https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=1200&q=85"
                alt="Assessment papers on a desk"
              />
              <div className="image-label">01 · UPLOAD</div>
            </div>

            <div className="workflow-copy">
              <span>01</span>
              <h3>
                Upload
                <br />
                <em>your papers.</em>
              </h3>
              <p>
                Upload the question paper and the student's handwritten answer
                sheet as PDFs or images.
              </p>
            </div>
          </div>

          {/* STEP 02 */}
          <div className="workflow-step reverse">
            <div className="workflow-copy">
              <span>02</span>
              <h3>
                Let AI
                <br />
                <em>understand.</em>
              </h3>
              <p>
                VedaAI identifies questions, sub-questions and handwritten
                responses while preserving their structure.
              </p>
            </div>

            <div className="workflow-image">
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85"
                alt="Teacher working with digital assessment tools"
              />
              <div className="image-label">02 · UNDERSTAND</div>
            </div>
          </div>

          {/* STEP 03 */}
          <div className="workflow-step">
            <div className="workflow-image product-image">
              <div className="mapping-demo">
                <div className="mapping-header">
                  <span>ANSWER MAPPING</span>
                  <span>94% confidence</span>
                </div>

                <div className="mapping-line">
                  <span>11(a)</span>
                  <div />
                  <strong>Page 2</strong>
                </div>

                <div className="mapping-line selected">
                  <span>11(b)</span>
                  <div />
                  <strong>Page 4</strong>
                </div>

                <div className="mapping-line">
                  <span>12(a)</span>
                  <div />
                  <strong>Page 3</strong>
                </div>

                <div className="mapping-line">
                  <span>12(b)</span>
                  <div />
                  <strong>Page 1</strong>
                </div>
              </div>

              <div className="image-label">03 · MAP</div>
            </div>

            <div className="workflow-copy">
              <span>03</span>
              <h3>
                Map every
                <br />
                <em>answer.</em>
              </h3>
              <p>
                Answers are matched to their corresponding questions, even when
                the student doesn't follow the question order.
              </p>
            </div>
          </div>

          {/* STEP 04 */}
          <div className="workflow-step reverse">
            <div className="workflow-copy">
              <span>04</span>
              <h3>
                Review with
                <br />
                <em>confidence.</em>
              </h3>
              <p>
                Click a question and VedaAI takes you directly to the relevant
                answer region on the student's sheet.
              </p>

              <button className="inline-cta" onClick={onStartAssessment}>
                Try it yourself
                <ArrowRight size={14} />
              </button>
            </div>

            <div className="workflow-image highlight-demo">
              <div className="paper-demo">
                <div className="fake-lines">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>

                <div className="answer-highlight">
                  <small>Q11(b)</small>
                  <span />
                  <span />
                </div>
              </div>

              <div className="image-label">04 · REVIEW</div>
            </div>
          </div>
        </div>
      </section>

      {/* EDGE CASES */}
      <section className="veda-section edge-section">
        <div className="edge-heading">
          <span className="section-eyebrow">BUILT FOR REAL ANSWER SHEETS</span>
          <h2>
            Students don't always
            <br />
            <span>answer in order.</span>
          </h2>
        </div>

        <div className="edge-grid">
          <div className="edge-card">
            <span>01</span>
            <h3>Out-of-order answers</h3>
            <p>
              Question 12 can appear before Question 7. VedaAI still maps the
              response correctly.
            </p>
          </div>

          <div className="edge-card">
            <span>02</span>
            <h3>Unanswered questions</h3>
            <p>
              Quickly identify questions that have no corresponding response.
            </p>
          </div>

          <div className="edge-card">
            <span>03</span>
            <h3>Multi-page answers</h3>
            <p>
              Answers that continue across pages remain connected to the same
              question.
            </p>
          </div>

          <div className="edge-card">
            <span>04</span>
            <h3>Unmatched responses</h3>
            <p>
              Responses that don't confidently match a question can be flagged
              for teacher review.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="veda-final-cta">
        <div className="final-glow" />

        <div className="final-content">
          <span className="section-eyebrow">VEDAAI</span>
          <h2>
            Every answer
            <br />
            <span>has a place.</span>
          </h2>

          <p>Upload an assessment and let VedaAI do the searching.</p>

          <button
            className="hero-primary final-button"
            onClick={onStartAssessment}
          >
            Start an Assessment
            <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
}

export function AssignmentsView() {
  const [search, setSearch] = React.useState("");
  const [typeFilter, setTypeFilter] = React.useState("All");
  const [activeDay, setActiveDay] = React.useState<number | null>(null);
  const [selected, setSelected] = React.useState<Assignment | null>(null);

  interface Assignment {
    id: number;
    title: string;
    type: "Homework" | "Lab" | "Quiz";
    classAssigned: string;
    dueDay: number; // 0 = today, 1 = tomorrow, etc.
    dueLabel: string;
    submitted: number;
    total: number;
    status: "Active" | "Due Soon" | "Overdue" | "Graded";
    image: string;
    description: string;
  }

  const assignments: Assignment[] = [
    {
      id: 1,
      title: "Newtonian Mechanics Problem Set",
      type: "Homework",
      classAssigned: "Grade 11 - Physics",
      dueDay: 1,
      dueLabel: "Tomorrow",
      submitted: 26,
      total: 34,
      status: "Due Soon",
      image:
        "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80",
      description:
        "Ten problems covering Newton's three laws, applied to inclined planes and pulley systems. Show full working for partial credit.",
    },
    {
      id: 2,
      title: "Binary Search Trees Lab",
      type: "Lab",
      classAssigned: "Grade 12 - Computer Science",
      dueDay: 3,
      dueLabel: "Thu",
      submitted: 12,
      total: 28,
      status: "Active",
      image:
        "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80",
      description:
        "Implement insert, delete and in-order traversal for a BST, then benchmark against a naive linked list for 10k operations.",
    },
    {
      id: 3,
      title: "Quadratic Functions Quiz",
      type: "Quiz",
      classAssigned: "Grade 11 - Mathematics",
      dueDay: 0,
      dueLabel: "Today",
      submitted: 30,
      total: 34,
      status: "Due Soon",
      image:
        "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=800&q=80",
      description:
        "15-question timed quiz on vertex form, discriminants, and graph transformations. Auto-graded on submission.",
    },
    {
      id: 4,
      title: "Titration Lab Report",
      type: "Lab",
      classAssigned: "Grade 11 - Chemistry",
      dueDay: -1,
      dueLabel: "Yesterday",
      submitted: 15,
      total: 22,
      status: "Overdue",
      image:
        "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
      description:
        "Write up the acid-base titration performed in class, including calculated molarity and a discussion of sources of error.",
    },
    {
      id: 5,
      title: "Circuit Analysis Worksheet",
      type: "Homework",
      classAssigned: "Grade 12 - Advanced Tech",
      dueDay: 5,
      dueLabel: "Sat",
      submitted: 4,
      total: 28,
      status: "Active",
      image:
        "https://images.unsplash.com/photo-1453738773917-9c3eff1db985?auto=format&fit=crop&w=800&q=80",
      description:
        "Kirchhoff's voltage and current laws applied to eight mixed series-parallel circuits.",
    },
    {
      id: 6,
      title: "Recursion & Big-O Homework",
      type: "Homework",
      classAssigned: "Grade 11 - Computer Science",
      dueDay: 2,
      dueLabel: "Wed",
      submitted: 34,
      total: 34,
      status: "Graded",
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
      description:
        "Trace five recursive functions by hand and derive their time complexity. Fully graded and returned.",
    },
  ];

  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return {
      offset: i,
      name: d.toLocaleDateString("en-US", { weekday: "short" }),
      num: d.getDate(),
      count: assignments.filter((a) => a.dueDay === i).length,
    };
  });

  const typeFilters = ["All", "Homework", "Lab", "Quiz"];

  const typeIcon = (type: Assignment["type"]) =>
    type === "Homework" ? (
      <ClipboardList size={11} />
    ) : type === "Lab" ? (
      <FlaskConical size={11} />
    ) : (
      <HelpCircle size={11} />
    );

  const statusClass = (s: Assignment["status"]) =>
    s === "Active"
      ? "active"
      : s === "Due Soon"
        ? "due-soon"
        : s === "Overdue"
          ? "overdue"
          : "graded";

  const filtered = assignments.filter((a) => {
    const matchesSearch =
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.classAssigned.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === "All" || a.type === typeFilter;
    const matchesDay = activeDay === null || a.dueDay === activeDay;
    return matchesSearch && matchesType && matchesDay;
  });

  const activeCount = assignments.filter(
    (a) => a.status === "Active" || a.status === "Due Soon",
  ).length;
  const dueThisWeek = assignments.filter(
    (a) => a.dueDay >= 0 && a.dueDay <= 6,
  ).length;
  const avgSubmission = Math.round(
    (assignments.reduce((sum, a) => sum + a.submitted / a.total, 0) /
      assignments.length) *
      100,
  );
  const overdueCount = assignments.filter((a) => a.status === "Overdue").length;

  return (
    <div className="assign-page">
      {/* HEADER */}
      <div className="assign-header">
        <div>
          <div className="assign-eyebrow">
            <span />
            <small>Assignments</small>
          </div>
          <h1>Homework, labs & deadlines</h1>
          <p>
            Manage what's due, track submissions, and see who still needs to
            turn work in.
          </p>
        </div>

        <button className="assign-new-btn">
          <Plus size={16} />
          New assignment
        </button>
      </div>

      {/* STATS */}
      <div className="assign-stats">
        <div className="assign-stat active">
          <div className="assign-stat-top">
            <span>Active</span>
            <div className="assign-stat-icon orange">
              <ClipboardList size={15} />
            </div>
          </div>
          <p className="assign-stat-value">{activeCount}</p>
          <span className="assign-stat-caption">Awaiting submissions</span>
        </div>

        <div className="assign-stat">
          <div className="assign-stat-top">
            <span>Due This Week</span>
            <div className="assign-stat-icon blue">
              <Calendar size={15} />
            </div>
          </div>
          <p className="assign-stat-value">{dueThisWeek}</p>
          <span className="assign-stat-caption">Across all classes</span>
        </div>

        <div className="assign-stat">
          <div className="assign-stat-top">
            <span>Avg. Submission Rate</span>
            <div className="assign-stat-icon green">
              <Users size={15} />
            </div>
          </div>
          <p className="assign-stat-value">{avgSubmission}%</p>
          <span className="assign-stat-caption">Of enrolled students</span>
        </div>

        <div className="assign-stat">
          <div className="assign-stat-top">
            <span>Overdue</span>
            <div className="assign-stat-icon red">
              <AlertCircle size={15} />
            </div>
          </div>
          <p className="assign-stat-value">{overdueCount}</p>
          <span className="assign-stat-caption">Needs follow-up</span>
        </div>
      </div>

      {/* DEADLINE STRIP */}
      <div className="assign-deadline-block">
        <div className="assign-deadline-head">
          <Calendar size={13} />
          Next 7 days
        </div>
        <div className="assign-deadline-strip">
          {days.map((d) => (
            <div
              key={d.offset}
              onClick={() =>
                setActiveDay(activeDay === d.offset ? null : d.offset)
              }
              className={`assign-day ${activeDay === d.offset ? "active" : ""} ${d.count === 0 ? "empty" : ""}`}
            >
              <span className="assign-day-name">
                {d.offset === 0 ? "Today" : d.name}
              </span>
              <span className="assign-day-num">{d.num}</span>
              <span className="assign-day-count">{d.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* TOOLBAR */}
      <div className="assign-toolbar">
        <div className="assign-search">
          <Search size={14} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search assignments or classes..."
          />
        </div>

        <div className="assign-filters">
          {typeFilters.map((f) => (
            <button
              key={f}
              onClick={() => setTypeFilter(f)}
              className={typeFilter === f ? "active" : ""}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* GRID */}
      {filtered.length > 0 ? (
        <div className="assign-grid">
          {filtered.map((a) => (
            <button
              key={a.id}
              className="assign-card"
              onClick={() => setSelected(a)}
            >
              <div className="assign-card-image">
                <img src={a.image} alt={a.title} />
                <div className="assign-card-image-fade" />
                <span className="assign-type-badge">
                  {typeIcon(a.type)}
                  {a.type}
                </span>
                <span
                  className={`assign-status-badge ${statusClass(a.status)}`}
                >
                  {a.status}
                </span>
                <span className="assign-card-class">{a.classAssigned}</span>
              </div>

              <div className="assign-card-body">
                <h3>{a.title}</h3>
                <p>
                  {a.submitted} of {a.total} submitted
                </p>

                <div className="assign-progress-top">
                  <span>{Math.round((a.submitted / a.total) * 100)}%</span>
                  <span>submitted</span>
                </div>
                <div className="assign-progress-bar">
                  <div
                    className="assign-progress-fill"
                    style={{ width: `${(a.submitted / a.total) * 100}%` }}
                  />
                </div>

                <div className="assign-card-footer">
                  <span>
                    Due <strong>{a.dueLabel}</strong>
                  </span>
                  <ChevronRight size={13} />
                </div>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="assign-empty">
          <Search size={20} />
          <h3>No assignments found</h3>
          <p>Try a different search, day, or type filter.</p>
        </div>
      )}

      {/* DRAWER */}
      {selected && (
        <div
          className="assign-drawer-overlay"
          onClick={() => setSelected(null)}
        >
          <div className="assign-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="assign-drawer-image">
              <img src={selected.image} alt={selected.title} />
              <div className="assign-drawer-image-fade" />
              <button
                className="assign-drawer-close"
                onClick={() => setSelected(null)}
              >
                <X size={16} />
              </button>
              <div className="assign-drawer-title">
                <span>{selected.type}</span>
                <h2>{selected.title}</h2>
              </div>
            </div>

            <div className="assign-drawer-body">
              <div className="assign-drawer-meta">
                <span>
                  <Users size={11} />
                  {selected.classAssigned}
                </span>
                <span>
                  <Calendar size={11} />
                  Due {selected.dueLabel}
                </span>
                <span
                  className={`assign-status-badge ${statusClass(selected.status)}`}
                  style={{ position: "static" }}
                >
                  {selected.status}
                </span>
              </div>

              <p className="assign-drawer-desc">{selected.description}</p>

              <div className="assign-drawer-progress">
                <div className="assign-drawer-progress-top">
                  <strong>
                    {selected.submitted}/{selected.total}
                  </strong>
                  <span>
                    {Math.round((selected.submitted / selected.total) * 100)}%
                    submitted
                  </span>
                </div>
                <div className="assign-progress-bar">
                  <div
                    className="assign-progress-fill"
                    style={{
                      width: `${(selected.submitted / selected.total) * 100}%`,
                    }}
                  />
                </div>
              </div>

              <div className="assign-drawer-submissions">
                <h3>Recent submissions</h3>
                {["Ananya Sharma", "Priya Patel", "Alex Robinson"].map(
                  (name, i) => (
                    <div className="assign-sub-row" key={name}>
                      <div className="assign-sub-avatar">
                        {name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <p>{name}</p>
                      <span
                        className={`assign-sub-status ${i < 2 ? "done" : "pending"}`}
                      >
                        {i < 2 ? "Submitted" : "Pending"}
                      </span>
                    </div>
                  ),
                )}
              </div>

              <button className="assign-drawer-cta">
                View all submissions
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function LibraryView() {
  const [search, setSearch] = React.useState("");
  const [activeFilter, setActiveFilter] = React.useState("All");

  const resources = [
    {
      id: 1,
      icon: "⚛️",
      title: "Physics — Unit Test",
      type: "Assessment",
      subject: "Physics",
      date: "Today",
      pages: 8,
      questions: 24,
    },
    {
      id: 2,
      icon: "💻",
      title: "Computer Science Mid-Term",
      type: "Assessment",
      subject: "Computer Science",
      date: "Yesterday",
      pages: 12,
      questions: 32,
    },
    {
      id: 3,
      icon: "📐",
      title: "Mathematics Question Bank",
      type: "Question Bank",
      subject: "Mathematics",
      date: "18 Aug 2026",
      pages: 18,
      questions: 75,
    },
    {
      id: 4,
      icon: "🧪",
      title: "Chemistry Practice Paper",
      type: "Assessment",
      subject: "Chemistry",
      date: "15 Aug 2026",
      pages: 6,
      questions: 20,
    },
    {
      id: 5,
      icon: "📘",
      title: "Class 11 Physics Rubric",
      type: "Rubric",
      subject: "Physics",
      date: "12 Aug 2026",
      pages: 4,
      questions: 16,
    },
    {
      id: 6,
      icon: "💻",
      title: "Programming Fundamentals",
      type: "Question Bank",
      subject: "Computer Science",
      date: "10 Aug 2026",
      pages: 10,
      questions: 42,
    },
  ];

  const filters = ["All", "Assessments", "Question Banks", "Rubrics"];

  const filteredResources = resources.filter((resource) => {
    const matchesSearch =
      resource.title.toLowerCase().includes(search.toLowerCase()) ||
      resource.subject.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      activeFilter === "All" ||
      (activeFilter === "Assessments" && resource.type === "Assessment") ||
      (activeFilter === "Question Banks" &&
        resource.type === "Question Bank") ||
      (activeFilter === "Rubrics" && resource.type === "Rubric");
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="library-page">
      {/* HERO */}
      <div className="library-hero">
        <div>
          <div className="library-eyebrow">
            <span />
            YOUR WORKSPACE
          </div>
          <h1>
            My <span>Library</span>
          </h1>
          <p>
            Everything you need for smarter assessments — question banks,
            rubrics, papers and previous evaluations, all in one place.
          </p>
        </div>

        <button className="library-add-button">
          <Plus size={16} />
          Add resource
        </button>
      </div>

      {/* STATS */}
      <div className="library-stats">
        <div className="library-stat">
          <div className="stat-icon orange">
            <FolderOpen size={18} />
          </div>
          <div>
            <strong>42</strong>
            <span>Resources</span>
          </div>
        </div>
        <div className="library-stat">
          <div className="stat-icon purple">
            <FileText size={18} />
          </div>
          <div>
            <strong>18</strong>
            <span>Assessments</span>
          </div>
        </div>
        <div className="library-stat">
          <div className="stat-icon green">
            <Brain size={18} />
          </div>
          <div>
            <strong>486</strong>
            <span>Questions</span>
          </div>
        </div>
        <div className="library-stat">
          <div className="stat-icon blue">
            <BarChart3 size={18} />
          </div>
          <div>
            <strong>128</strong>
            <span>Evaluated</span>
          </div>
        </div>
      </div>

      {/* FEATURED */}
      <div className="library-featured">
        <div className="featured-art">
          <div className="paper paper-back" />
          <div className="paper paper-middle" />
          <div className="paper paper-front">
            <div className="paper-top">
              <span>PHYSICS</span>
              <span>PG 1/8</span>
            </div>
            <div className="fake-title" />
            <div className="fake-line wide" />
            <div className="fake-line" />
            <div className="fake-line short" />
            <div className="fake-highlight">
              <span />
              <span style={{ width: "70%" }} />
            </div>
          </div>
          <div className="ai-badge">
            <Sparkles size={12} />
            AI ready
          </div>
        </div>

        <div className="featured-content">
          <span className="featured-label">FEATURED</span>
          <h2>Physics — Unit Test</h2>
          <p>
            Your latest assessment is ready for intelligent evaluation.
            Questions, answers and handwritten responses can be mapped
            automatically.
          </p>
          <div className="featured-meta">
            <span>
              <FileText size={12} />
              24 questions
            </span>
            <span>
              <FileText size={12} />8 pages
            </span>
            <span>
              <Sparkles size={12} />
              94% confidence
            </span>
          </div>
          <button className="featured-button">
            Open assessment
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* RESOURCE SECTION */}
      <div className="resource-section">
        <div className="resource-header">
          <div>
            <h2>Recent resources</h2>
            <p>Your latest papers, question banks and rubrics</p>
          </div>

          <div className="library-search">
            <Search size={14} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search your library..."
            />
          </div>
        </div>

        <div className="library-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={activeFilter === filter ? "active" : ""}
            >
              {filter}
            </button>
          ))}
        </div>

        {filteredResources.length > 0 ? (
          <div className="resource-grid">
            {filteredResources.map((resource) => (
              <div key={resource.id} className="resource-card">
                <div className="resource-card-top">
                  <div className="resource-icon">{resource.icon}</div>
                  <div className="resource-arrow">
                    <ArrowRight size={13} />
                  </div>
                </div>

                <div className="resource-type">{resource.type}</div>
                <h3>{resource.title}</h3>
                <p>{resource.subject}</p>

                <div className="resource-footer">
                  <span>
                    {resource.pages} pages · {resource.questions} questions
                  </span>
                  <span>{resource.date}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="library-empty">
            <Search size={20} />
            <h3>No resources found</h3>
            <p>Try another search term or change the filter.</p>
          </div>
        )}
      </div>

      {/* FOOTER */}
      <div className="library-footer">
        <div className="footer-brand">
          <div className="footer-logo">
            <span>V</span>
            VedaAI
          </div>
          <p>Smarter assessment review for teachers, powered by AI.</p>
          <small>© 2026 VedaAI. All rights reserved.</small>
        </div>

        <div className="footer-column">
          <h4>Resources</h4>
          <button>Help Center</button>
          <button>Documentation</button>
          <button>Community</button>
        </div>

        <div className="footer-column">
          <h4>Legal</h4>
          <button>Privacy Policy</button>
          <button>Terms of Service</button>
          <button>Security</button>
        </div>

        <div className="footer-column">
          <h4>Follow</h4>
          <div className="social-buttons">
            <button>Instagram</button>
            <button>Twitter</button>
            <button>LinkedIn</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SettingsView() {
  const [activeSection, setActiveSection] = React.useState("profile");
  const [showPassword, setShowPassword] = React.useState(false);
  const [theme, setTheme] = React.useState("light");
  const [toggles, setToggles] = React.useState({
    emailDigest: true,
    assignmentReminders: true,
    gradingAlerts: false,
    productUpdates: false,
    twoFactor: false,
  });

  const toggle = (key: keyof typeof toggles) =>
    setToggles((prev) => ({ ...prev, [key]: !prev[key] }));

  const navItems = [
    { id: "profile", label: "Profile", icon: <UserIcon size={15} /> },
    { id: "security", label: "Account & Security", icon: <Lock size={15} /> },
    { id: "notifications", label: "Notifications", icon: <Bell size={15} /> },
    { id: "appearance", label: "Appearance", icon: <Palette size={15} /> },
    { id: "model", label: "Model & AI", icon: <Cpu size={15} /> },
  ];

  return (
    <div className="settings-page">
      <div className="settings-header">
        <div className="settings-eyebrow">
          <span />
          <small>Settings</small>
        </div>
        <h1>Account & Preferences</h1>
        <p>
          Manage your profile, security, notifications, and how VedaAI works for
          you.
        </p>
      </div>

      <div className="settings-layout">
        {/* NAV */}
        <div className="settings-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={activeSection === item.id ? "active" : ""}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
          <div className="settings-nav-divider" />
          <button className="danger" onClick={() => setActiveSection("danger")}>
            <Trash2 size={15} />
            Danger Zone
          </button>
        </div>

        {/* PANEL */}
        <div className="settings-panel">
          {activeSection === "profile" && (
            <div className="settings-section">
              <div className="settings-section-title">
                <div className="settings-section-icon">
                  <UserIcon size={15} />
                </div>
                <h2>Profile</h2>
              </div>
              <p className="settings-section-desc">
                This is visible to students and other teachers at your school.
              </p>

              <div className="settings-avatar-row">
                <img
                  className="settings-avatar"
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80"
                  alt="Profile avatar"
                />
                <button className="settings-avatar-btn">
                  <Camera size={13} />
                  Change photo
                </button>
              </div>

              <div className="settings-form">
                <div className="settings-field">
                  <label>Full name</label>
                  <input defaultValue="Maitree Jaiswal" />
                </div>
                <div className="settings-field">
                  <label>Email address</label>
                  <input defaultValue="maitree.jaiswal@vedaai.school" />
                </div>
                <div className="settings-field">
                  <label>Role</label>
                  <select defaultValue="Teacher">
                    <option>Teacher</option>
                    <option>Department Head</option>
                    <option>Administrator</option>
                  </select>
                </div>
                <div className="settings-field">
                  <label>School</label>
                  <input defaultValue="Delhi Public School" />
                </div>
                <div className="settings-field full">
                  <label>Bio</label>
                  <textarea defaultValue="Physics & Computer Science teacher, Grades 11–12." />
                </div>
              </div>
            </div>
          )}

          {activeSection === "security" && (
            <>
              <div className="settings-section">
                <div className="settings-section-title">
                  <div className="settings-section-icon">
                    <Lock size={15} />
                  </div>
                  <h2>Password</h2>
                </div>
                <p className="settings-section-desc">
                  Use a strong password you don't use elsewhere.
                </p>

                <div className="settings-form">
                  <div className="settings-field full">
                    <label>Current password</label>
                    <div className="settings-password-wrap">
                      <input
                        type={showPassword ? "text" : "password"}
                        defaultValue="••••••••••"
                      />
                      <button onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? (
                          <EyeOff size={14} />
                        ) : (
                          <Eye size={14} />
                        )}
                      </button>
                    </div>
                  </div>
                  <div className="settings-field">
                    <label>New password</label>
                    <input type="password" placeholder="New password" />
                  </div>
                  <div className="settings-field">
                    <label>Confirm new password</label>
                    <input type="password" placeholder="Confirm password" />
                  </div>
                </div>
              </div>

              <div className="settings-section">
                <div className="settings-section-title">
                  <div className="settings-section-icon">
                    <ShieldCheck size={15} />
                  </div>
                  <h2>Two-factor authentication</h2>
                </div>
                <p className="settings-section-desc">
                  Add an extra layer of security to your account.
                </p>

                <div className="settings-toggle-row" style={{ paddingLeft: 0 }}>
                  <div className="settings-toggle-info">
                    <strong>Require a code at sign-in</strong>
                    <span>Sent via authenticator app</span>
                  </div>
                  <button
                    className={`settings-switch ${toggles.twoFactor ? "on" : ""}`}
                    onClick={() => toggle("twoFactor")}
                  />
                </div>
              </div>

              <div className="settings-section">
                <div className="settings-section-title">
                  <div className="settings-section-icon">
                    <UserIcon size={15} />
                  </div>
                  <h2>Active sessions</h2>
                </div>
                <p className="settings-section-desc">
                  Where you're currently signed in.
                </p>

                <div className="settings-session" style={{ paddingLeft: 0 }}>
                  <div className="settings-session-icon">
                    <UserIcon size={15} />
                  </div>
                  <div className="settings-session-info">
                    <strong>MacBook Pro · Chrome</strong>
                    <span>Ghaziabad, IN · Active now</span>
                  </div>
                  <span className="settings-session-badge">This device</span>
                </div>
                <div className="settings-session" style={{ paddingLeft: 0 }}>
                  <div className="settings-session-icon">
                    <UserIcon size={15} />
                  </div>
                  <div className="settings-session-info">
                    <strong>iPhone · Safari</strong>
                    <span>Ghaziabad, IN · 2 days ago</span>
                  </div>
                  <button className="settings-session-signout">Sign out</button>
                </div>
              </div>
            </>
          )}

          {activeSection === "notifications" && (
            <div className="settings-section">
              <div className="settings-section-title">
                <div className="settings-section-icon">
                  <Bell size={15} />
                </div>
                <h2>Notifications</h2>
              </div>
              <p className="settings-section-desc">
                Choose what you want to be notified about.
              </p>

              {[
                {
                  key: "emailDigest" as const,
                  title: "Weekly email digest",
                  desc: "A summary of class performance every Monday",
                },
                {
                  key: "assignmentReminders" as const,
                  title: "Assignment reminders",
                  desc: "Notify me before a deadline passes",
                },
                {
                  key: "gradingAlerts" as const,
                  title: "Grading alerts",
                  desc: "When AI mapping finishes for a new submission",
                },
                {
                  key: "productUpdates" as const,
                  title: "Product updates",
                  desc: "New features and improvements to VedaAI",
                },
              ].map((item) => (
                <div
                  className="settings-toggle-row"
                  style={{ paddingLeft: 0 }}
                  key={item.key}
                >
                  <div className="settings-toggle-info">
                    <strong>{item.title}</strong>
                    <span>{item.desc}</span>
                  </div>
                  <button
                    className={`settings-switch ${toggles[item.key] ? "on" : ""}`}
                    onClick={() => toggle(item.key)}
                  />
                </div>
              ))}
            </div>
          )}

          {activeSection === "appearance" && (
            <div className="settings-section">
              <div className="settings-section-title">
                <div className="settings-section-icon">
                  <Palette size={15} />
                </div>
                <h2>Appearance</h2>
              </div>
              <p className="settings-section-desc">
                Choose how VedaAI looks on this device.
              </p>

              <div className="settings-theme-grid" style={{ paddingLeft: 0 }}>
                {[
                  { id: "light", label: "Light" },
                  { id: "dark", label: "Dark" },
                  { id: "system", label: "System" },
                ].map((t) => (
                  <div
                    key={t.id}
                    className={`settings-theme-card ${theme === t.id ? "active" : ""}`}
                    onClick={() => setTheme(t.id)}
                  >
                    <div className={`settings-theme-preview ${t.id}`} />
                    <span>
                      {theme === t.id && <CheckCircle2 size={13} />}
                      {t.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === "model" && (
            <div className="settings-section">
              <div className="settings-section-title">
                <div className="settings-section-icon">
                  <Cpu size={15} />
                </div>
                <h2>Model & AI</h2>
              </div>
              <p className="settings-section-desc">
                The model VedaAI uses for question extraction and answer
                mapping.
              </p>

              <div className="settings-model-card" style={{ marginLeft: 0 }}>
                <div className="settings-model-top">
                  <span className="settings-model-badge">
                    <CheckCircle2 size={11} />
                    Connected
                  </span>
                </div>

                <div className="settings-form" style={{ paddingLeft: 0 }}>
                  <div className="settings-field">
                    <label>Provider</label>
                    <select defaultValue="Gemini 3.6 Flash">
                      <option>Gemini 3.6 Flash</option>
                      <option>GPT-5.1</option>
                      <option>Claude Sonnet 5</option>
                    </select>
                  </div>
                  <div className="settings-field">
                    <label>API key</label>
                    <div className="settings-password-wrap">
                      <input
                        type="password"
                        defaultValue="sk-live-9f8a2c1b7e3d"
                      />
                      <Eye
                        size={14}
                        style={{
                          position: "absolute",
                          right: 10,
                          top: "50%",
                          transform: "translateY(-50%)",
                          color: "#aaa",
                        }}
                      />
                    </div>
                  </div>
                </div>

                <p
                  style={{
                    fontSize: 11,
                    color: "#9999a1",
                    margin: "16px 0 4px",
                  }}
                >
                  Monthly usage
                </p>
                <div className="settings-usage-bar">
                  <div
                    className="settings-usage-fill"
                    style={{ width: "62%" }}
                  />
                </div>
                <div className="settings-usage-caption">
                  <span>62,400 / 100,000 requests</span>
                  <span>Resets in 9 days</span>
                </div>
              </div>
            </div>
          )}

          {activeSection === "danger" && (
            <div className="settings-section">
              <div className="settings-section-title">
                <div
                  className="settings-section-icon"
                  style={{ background: "#fdecec", color: "#e2483a" }}
                >
                  <Trash2 size={15} />
                </div>
                <h2>Danger zone</h2>
              </div>
              <p className="settings-section-desc">
                These actions are permanent — proceed with caution.
              </p>

              <div className="settings-danger-row" style={{ paddingLeft: 0 }}>
                <div className="settings-danger-info">
                  <strong>Export your data</strong>
                  <span>
                    Download all your assessments, classes, and settings
                  </span>
                </div>
                <button className="settings-danger-btn">Export</button>
              </div>

              <div className="settings-danger-row" style={{ paddingLeft: 0 }}>
                <div className="settings-danger-info">
                  <strong>Delete account</strong>
                  <span>
                    Permanently remove your account and all associated data
                  </span>
                </div>
                <button className="settings-danger-btn filled">
                  Delete account
                </button>
              </div>
            </div>
          )}

          {activeSection !== "danger" && (
            <div className="settings-save-bar">
              <button className="settings-cancel-btn">Cancel</button>
              <button className="settings-save-btn">
                <CheckCircle2 size={14} />
                Save changes
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
