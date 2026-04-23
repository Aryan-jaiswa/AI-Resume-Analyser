import React from "react";
import {
  ArrowRight,
  CheckCircle2,
  FileSpreadsheet,
  LayoutTemplate,
  ScanSearch,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  { label: "Templates ready", value: "4" },
  { label: "Resume sections", value: "10+" },
  { label: "Edit speed", value: "< 5 min" },
];

const features = [
  {
    icon: ScanSearch,
    title: "Resume-ready analysis",
    text: "Review structure, readability, and skills coverage before you send applications out.",
  },
  {
    icon: LayoutTemplate,
    title: "Live template switching",
    text: "Swap between modern, classic, and minimal layouts while preserving your content.",
  },
  {
    icon: FileSpreadsheet,
    title: "Builder with real sections",
    text: "Edit summary, skills, experience, education, and projects from one connected workspace.",
  },
  {
    icon: ShieldCheck,
    title: "Local-first demo flow",
    text: "Everything works instantly in the browser so you can explore the full UI without backend setup.",
  },
];

const Home = () => {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(45,212,191,0.22),_transparent_30%),linear-gradient(180deg,_#f8fffd_0%,_#ecfdf5_45%,_#f8fafc_100%)] text-slate-900">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-4 py-6 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <img src="/logo.svg" alt="logo" className="h-11 w-auto" />
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-teal-700">
              AI Resume Analyser
            </p>
            <p className="text-xs text-slate-500">Sharper resumes. Faster decisions.</p>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 transition hover:border-teal-300 hover:text-teal-700"
          >
            Login
          </Link>
          <Link
            to="/app"
            className="rounded-full bg-slate-950 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-teal-700"
          >
            Open App
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-6 lg:px-8">
        <section className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/80 px-4 py-2 text-sm text-teal-800 shadow-sm backdrop-blur">
              <Sparkles className="size-4" />
              Frontend experience completed end to end
            </div>
            <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-tight sm:text-6xl">
              Build, preview, and refine a polished resume in one focused workspace.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              This project now includes a complete landing page, login screen, dashboard,
              interactive resume builder, and printable preview powered by local demo data.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/app"
                className="inline-flex items-center gap-2 rounded-full bg-teal-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
              >
                Start building
                <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-teal-300 hover:text-teal-700"
              >
                Demo login
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              {stats.map((item) => (
                <div
                  key={item.label}
                  className="min-w-36 rounded-3xl border border-white/60 bg-white/75 px-5 py-4 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.45)] backdrop-blur"
                >
                  <p className="text-2xl font-semibold text-slate-900">{item.value}</p>
                  <p className="text-sm text-slate-500">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/60 bg-slate-950 p-5 text-white shadow-[0_35px_120px_-55px_rgba(15,23,42,0.85)]">
            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-teal-300">Live Preview</p>
                  <h2 className="mt-2 text-2xl font-semibold">Resume cockpit</h2>
                </div>
                <div className="rounded-full bg-teal-400/20 px-3 py-1 text-xs text-teal-200">
                  Local demo mode
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-white p-4 text-slate-900">
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Score</p>
                  <p className="mt-2 text-4xl font-semibold">92%</p>
                  <p className="mt-2 text-sm text-slate-500">
                    Strong skill coverage and readable structure.
                  </p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Next step</p>
                  <p className="mt-2 text-lg font-medium">Tailor for product roles</p>
                  <p className="mt-2 text-sm text-slate-300">
                    Adjust summary and feature key project impact.
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {[
                  "Interactive dashboard with create, edit, and delete actions",
                  "Full resume builder with section-based editing",
                  "Printable preview using existing templates",
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                  >
                    <CheckCircle2 className="mt-0.5 size-4 text-teal-300" />
                    <p className="text-sm text-slate-200">{point}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-20">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-700">
              What's included
            </p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
              A complete frontend flow instead of placeholder pages.
            </h2>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {features.map((feature) => {
              const FeatureIcon = feature.icon;

              return (
                <article
                  key={feature.title}
                  className="rounded-[1.75rem] border border-slate-200/70 bg-white/80 p-6 shadow-[0_24px_70px_-50px_rgba(15,23,42,0.8)] backdrop-blur"
                >
                  <div className="inline-flex rounded-2xl bg-teal-50 p-3 text-teal-700">
                    <FeatureIcon className="size-5" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{feature.text}</p>
                </article>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
