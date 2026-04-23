import React from "react";
import { ArrowLeft, Download, FileText, PencilLine } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ResumeTemplateRenderer from "../components/resume/ResumeTemplateRenderer";
import { getResumeAnalysis, getResumeById } from "../utils/resumeStorage";

const Preview = () => {
  const { resumeId } = useParams();
  const navigate = useNavigate();
  const [resume, setResume] = React.useState(null);
  const [analysis, setAnalysis] = React.useState(null);
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    const loadResume = async () => {
      try {
        const [resumeData, analysisData] = await Promise.all([
          getResumeById(resumeId),
          getResumeAnalysis(resumeId),
        ]);
        setResume(resumeData);
        setAnalysis(analysisData);
        setError("");
      } catch (loadError) {
        setError(loadError.message);
        navigate("/app");
      }
    };

    loadResume();
  }, [navigate, resumeId]);

  if (!resume) return null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <Link
            to={`/app/builder/${resume._id}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-teal-700"
          >
            <ArrowLeft className="size-4" />
            Back to editor
          </Link>
          <h1 className="mt-3 text-4xl font-semibold text-slate-900">{resume.title}</h1>
          <p className="mt-2 text-slate-600">
            Review your final layout, then print or save it as PDF from the browser dialog.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            to={`/app/builder/${resume._id}`}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-teal-300 hover:text-teal-700"
          >
            <PencilLine className="size-4" />
            Edit resume
          </Link>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-teal-700"
          >
            <Download className="size-4" />
            Print / Save PDF
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-6 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      {analysis && (
        <section className="mb-6 grid gap-4 lg:grid-cols-[0.34fr_0.66fr]">
          <div className="rounded-[1.75rem] border border-white/60 bg-white/90 p-6 shadow-[0_18px_55px_-42px_rgba(15,23,42,0.8)]">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-teal-700">Resume score</p>
            <p className="mt-4 text-5xl font-semibold text-slate-900">{analysis.score}%</p>
            <p className="mt-2 text-sm text-slate-500">Generated from the backend analysis endpoint.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-[1.75rem] border border-white/60 bg-white/90 p-6 shadow-[0_18px_55px_-42px_rgba(15,23,42,0.8)]">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-emerald-700">Strengths</p>
              <div className="mt-4 space-y-2 text-sm text-slate-600">
                {analysis.strengths.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
            </div>
            <div className="rounded-[1.75rem] border border-white/60 bg-white/90 p-6 shadow-[0_18px_55px_-42px_rgba(15,23,42,0.8)]">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-700">Next improvements</p>
              <div className="mt-4 space-y-2 text-sm text-slate-600">
                {analysis.improvements.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="rounded-[2rem] border border-slate-200/80 bg-white/90 p-5 shadow-[0_28px_85px_-50px_rgba(15,23,42,0.85)]">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-[1.5rem] bg-slate-50 px-5 py-4">
          <div className="flex items-center gap-3">
            <div
              className="rounded-2xl p-3 text-white"
              style={{ backgroundColor: resume.accent_color }}
            >
              <FileText className="size-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">{resume.personal_info?.full_name}</p>
              <p className="text-sm text-slate-500">{resume.personal_info?.profession}</p>
            </div>
          </div>

          <div className="text-sm text-slate-500">
            Template: <span className="font-medium text-slate-800">{resume.template}</span>
          </div>
        </div>

        <ResumeTemplateRenderer
          data={resume}
          accentColor={resume.accent_color}
          template={resume.template}
        />
      </section>
    </div>
  );
};

export default Preview;
