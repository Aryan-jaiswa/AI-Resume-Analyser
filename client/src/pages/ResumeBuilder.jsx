import React from "react";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Eye,
  GraduationCap,
  Plus,
  Sparkles,
  Trash2,
  UserRound,
  Wrench,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ResumeTemplateRenderer from "../components/resume/ResumeTemplateRenderer";
import { resumeTemplates } from "../components/resume/resumeTemplates";
import { getResumeById, updateResume } from "../utils/resumeStorage";

const accentColors = ["#0F766E", "#2563EB", "#7C3AED", "#EA580C", "#E11D48"];

const sectionStyles =
  "rounded-[1.5rem] border border-slate-200/80 bg-white/90 p-5 shadow-[0_18px_55px_-42px_rgba(15,23,42,0.8)]";

const ResumeBuilder = () => {
  const { resumeId } = useParams();
  const navigate = useNavigate();
  const [resume, setResume] = React.useState(null);
  const [error, setError] = React.useState("");
  const [saveState, setSaveState] = React.useState("idle");

  React.useEffect(() => {
    const loadResume = async () => {
      try {
        const data = await getResumeById(resumeId);
        setResume(data);
        setError("");
      } catch (loadError) {
        setError(loadError.message);
        navigate("/app");
      }
    };

    loadResume();
  }, [navigate, resumeId]);

  const persistResume = (updater) => {
    setResume((current) => {
      if (!current) return current;
      const nextValue = typeof updater === "function" ? updater(current) : updater;
      setSaveState("saving");
      updateResume(resumeId, nextValue)
        .then((savedResume) => {
          setResume(savedResume);
          setSaveState("saved");
        })
        .catch((saveError) => {
          setError(saveError.message);
          setSaveState("error");
        });
      return nextValue;
    });
  };

  const updatePersonalField = (field, value) => {
    persistResume((current) => ({
      ...current,
      personal_info: {
        ...current.personal_info,
        [field]: value,
      },
    }));
  };

  const updateListItem = (section, itemId, field, value) => {
    persistResume((current) => ({
      ...current,
      [section]: current[section].map((item) =>
        item._id === itemId ? { ...item, [field]: value } : item,
      ),
    }));
  };

  const addListItem = (section) => {
    const id = `${section}-${Date.now()}`;
    const defaults = {
      experience: {
        _id: id,
        company: "",
        position: "",
        start_date: "",
        end_date: "",
        description: "",
        is_current: false,
      },
      education: {
        _id: id,
        institution: "",
        degree: "",
        field: "",
        graduation_date: "",
        gpa: "",
      },
      project: {
        _id: id,
        name: "",
        type: "",
        description: "",
      },
    };

    persistResume((current) => ({
      ...current,
      [section]: [...current[section], defaults[section]],
    }));
  };

  const removeListItem = (section, itemId) => {
    persistResume((current) => ({
      ...current,
      [section]: current[section].filter((item) => item._id !== itemId),
    }));
  };

  if (!resume) return null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <Link
            to="/app"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-teal-700"
          >
            <ArrowLeft className="size-4" />
            Back to dashboard
          </Link>
          <h1 className="mt-3 text-4xl font-semibold text-slate-900">{resume.title}</h1>
          <p className="mt-2 text-slate-600">
            Update resume content on the left and watch the selected template refresh live.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600">
            {saveState === "saving" && "Saving..."}
            {saveState === "saved" && "All changes saved"}
            {saveState === "error" && "Save failed"}
            {saveState === "idle" && "Ready to edit"}
          </div>
          <button
            onClick={() => navigate(`/app/preview/${resume._id}`)}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-sky-300 hover:text-sky-700"
          >
            <Eye className="size-4" />
            Full preview
          </button>
          <button
            onClick={() => persistResume((current) => ({ ...current }))}
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-teal-700"
          >
            <Sparkles className="size-4" />
            Save changes
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-6 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-6">
          <section className={sectionStyles}>
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-2xl bg-teal-50 p-3 text-teal-700">
                <UserRound className="size-5" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-slate-900">Personal details</h2>
                <p className="text-sm text-slate-500">The essentials recruiters look for first.</p>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {[
                ["full_name", "Full name"],
                ["profession", "Professional title"],
                ["email", "Email"],
                ["phone", "Phone"],
                ["location", "Location"],
                ["linkedin", "LinkedIn URL"],
                ["website", "Website"],
              ].map(([field, label]) => (
                <label key={field} className="text-sm font-medium text-slate-600">
                  {label}
                  <input
                    value={resume.personal_info?.[field] || ""}
                    onChange={(event) => updatePersonalField(field, event.target.value)}
                    className="mt-2 w-full px-4 py-3"
                  />
                </label>
              ))}
            </div>
            <label className="mt-4 block text-sm font-medium text-slate-600">
              Professional summary
              <textarea
                rows="5"
                value={resume.professional_summary || ""}
                onChange={(event) =>
                  persistResume((current) => ({
                    ...current,
                    professional_summary: event.target.value,
                  }))
                }
                className="mt-2 w-full px-4 py-3"
              />
            </label>
          </section>

          <section className={sectionStyles}>
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-2xl bg-sky-50 p-3 text-sky-700">
                <Wrench className="size-5" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-slate-900">Skills and styling</h2>
                <p className="text-sm text-slate-500">Fine tune keywords and visual direction.</p>
              </div>
            </div>

            <label className="block text-sm font-medium text-slate-600">
              Skills
              <textarea
                rows="3"
                value={(resume.skills || []).join(", ")}
                onChange={(event) =>
                  persistResume((current) => ({
                    ...current,
                    skills: event.target.value
                      .split(",")
                      .map((skill) => skill.trim())
                      .filter(Boolean),
                  }))
                }
                className="mt-2 w-full px-4 py-3"
                placeholder="React, JavaScript, Tailwind CSS, Figma"
              />
            </label>

            <div className="mt-5">
              <p className="text-sm font-medium text-slate-600">Template</p>
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                {resumeTemplates.map((template) => (
                  <button
                    key={template.id}
                    onClick={() =>
                      persistResume((current) => ({
                        ...current,
                        template: template.id,
                      }))
                    }
                    className={`rounded-2xl border px-4 py-4 text-left transition ${
                      resume.template === template.id
                        ? "border-teal-500 bg-teal-50"
                        : "border-slate-200 bg-slate-50 hover:border-teal-300"
                    }`}
                  >
                    <p className="font-semibold text-slate-900">{template.name}</p>
                    <p className="mt-1 text-sm text-slate-500">{template.description}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <p className="text-sm font-medium text-slate-600">Accent color</p>
              <div className="mt-3 flex flex-wrap gap-3">
                {accentColors.map((color) => (
                  <button
                    key={color}
                    onClick={() =>
                      persistResume((current) => ({
                        ...current,
                        accent_color: color,
                      }))
                    }
                    className={`size-11 rounded-full border-4 transition ${
                      resume.accent_color === color ? "scale-105 border-slate-900" : "border-white"
                    }`}
                    style={{ backgroundColor: color }}
                    aria-label={`Accent ${color}`}
                  />
                ))}
              </div>
            </div>
          </section>

          <section className={sectionStyles}>
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-2xl bg-violet-50 p-3 text-violet-700">
                <BriefcaseBusiness className="size-5" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-slate-900">Experience</h2>
                <p className="text-sm text-slate-500">Show ownership, outcomes, and progression.</p>
              </div>
            </div>
            <div className="space-y-5">
              {resume.experience.map((item) => (
                <div key={item._id} className="rounded-[1.25rem] border border-slate-200 bg-slate-50 p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="font-semibold text-slate-900">{item.position || "New role"}</p>
                    <button
                      onClick={() => removeListItem("experience", item._id)}
                      className="rounded-full border border-slate-200 p-2 text-slate-500 transition hover:border-rose-300 hover:text-rose-600"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <input
                      value={item.position}
                      onChange={(event) =>
                        updateListItem("experience", item._id, "position", event.target.value)
                      }
                      placeholder="Position"
                      className="px-4 py-3"
                    />
                    <input
                      value={item.company}
                      onChange={(event) =>
                        updateListItem("experience", item._id, "company", event.target.value)
                      }
                      placeholder="Company"
                      className="px-4 py-3"
                    />
                    <input
                      type="month"
                      value={item.start_date}
                      onChange={(event) =>
                        updateListItem("experience", item._id, "start_date", event.target.value)
                      }
                      className="px-4 py-3"
                    />
                    <input
                      type="month"
                      value={item.is_current ? "" : item.end_date}
                      onChange={(event) =>
                        updateListItem("experience", item._id, "end_date", event.target.value)
                      }
                      disabled={item.is_current}
                      className="px-4 py-3"
                    />
                  </div>
                  <label className="mt-3 flex items-center gap-2 text-sm text-slate-600">
                    <input
                      type="checkbox"
                      checked={item.is_current}
                      onChange={(event) =>
                        updateListItem("experience", item._id, "is_current", event.target.checked)
                      }
                    />
                    I currently work here
                  </label>
                  <textarea
                    rows="4"
                    value={item.description}
                    onChange={(event) =>
                      updateListItem("experience", item._id, "description", event.target.value)
                    }
                    placeholder="Describe your impact, tools, and measurable outcomes"
                    className="mt-3 w-full px-4 py-3"
                  />
                </div>
              ))}
            </div>
            <button
              onClick={() => addListItem("experience")}
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-dashed border-teal-300 px-4 py-2 text-sm font-medium text-teal-700 transition hover:border-teal-500 hover:bg-teal-50"
            >
              <Plus className="size-4" />
              Add experience
            </button>
          </section>

          <section className={sectionStyles}>
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-2xl bg-amber-50 p-3 text-amber-700">
                <GraduationCap className="size-5" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-slate-900">Education</h2>
                <p className="text-sm text-slate-500">Keep credentials clear and easy to scan.</p>
              </div>
            </div>
            <div className="space-y-5">
              {resume.education.map((item) => (
                <div key={item._id} className="rounded-[1.25rem] border border-slate-200 bg-slate-50 p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="font-semibold text-slate-900">
                      {item.institution || "New education entry"}
                    </p>
                    <button
                      onClick={() => removeListItem("education", item._id)}
                      className="rounded-full border border-slate-200 p-2 text-slate-500 transition hover:border-rose-300 hover:text-rose-600"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <input
                      value={item.institution}
                      onChange={(event) =>
                        updateListItem("education", item._id, "institution", event.target.value)
                      }
                      placeholder="Institution"
                      className="px-4 py-3"
                    />
                    <input
                      value={item.degree}
                      onChange={(event) =>
                        updateListItem("education", item._id, "degree", event.target.value)
                      }
                      placeholder="Degree"
                      className="px-4 py-3"
                    />
                    <input
                      value={item.field}
                      onChange={(event) =>
                        updateListItem("education", item._id, "field", event.target.value)
                      }
                      placeholder="Field of study"
                      className="px-4 py-3"
                    />
                    <input
                      type="month"
                      value={item.graduation_date}
                      onChange={(event) =>
                        updateListItem("education", item._id, "graduation_date", event.target.value)
                      }
                      className="px-4 py-3"
                    />
                    <input
                      value={item.gpa}
                      onChange={(event) =>
                        updateListItem("education", item._id, "gpa", event.target.value)
                      }
                      placeholder="GPA (optional)"
                      className="px-4 py-3 md:col-span-2"
                    />
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => addListItem("education")}
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-dashed border-amber-300 px-4 py-2 text-sm font-medium text-amber-700 transition hover:border-amber-500 hover:bg-amber-50"
            >
              <Plus className="size-4" />
              Add education
            </button>
          </section>

          <section className={sectionStyles}>
            <div className="mb-4">
              <h2 className="text-xl font-semibold text-slate-900">Projects</h2>
              <p className="text-sm text-slate-500">Highlight work that proves your strengths.</p>
            </div>
            <div className="space-y-5">
              {resume.project.map((item) => (
                <div key={item._id} className="rounded-[1.25rem] border border-slate-200 bg-slate-50 p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="font-semibold text-slate-900">{item.name || "New project"}</p>
                    <button
                      onClick={() => removeListItem("project", item._id)}
                      className="rounded-full border border-slate-200 p-2 text-slate-500 transition hover:border-rose-300 hover:text-rose-600"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <input
                      value={item.name}
                      onChange={(event) =>
                        updateListItem("project", item._id, "name", event.target.value)
                      }
                      placeholder="Project name"
                      className="px-4 py-3"
                    />
                    <input
                      value={item.type}
                      onChange={(event) =>
                        updateListItem("project", item._id, "type", event.target.value)
                      }
                      placeholder="Project type"
                      className="px-4 py-3"
                    />
                  </div>
                  <textarea
                    rows="4"
                    value={item.description}
                    onChange={(event) =>
                      updateListItem("project", item._id, "description", event.target.value)
                    }
                    placeholder="Describe what you built and why it matters"
                    className="mt-3 w-full px-4 py-3"
                  />
                </div>
              ))}
            </div>
            <button
              onClick={() => addListItem("project")}
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-dashed border-violet-300 px-4 py-2 text-sm font-medium text-violet-700 transition hover:border-violet-500 hover:bg-violet-50"
            >
              <Plus className="size-4" />
              Add project
            </button>
          </section>
        </div>

        <aside className="xl:sticky xl:top-24 xl:h-[calc(100vh-7rem)]">
          <div className="h-full overflow-hidden rounded-[2rem] border border-slate-200/80 bg-slate-950 p-4 shadow-[0_30px_90px_-55px_rgba(15,23,42,0.95)]">
            <div className="mb-4 flex items-center justify-between rounded-[1.25rem] border border-white/10 bg-white/5 px-4 py-3 text-white">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-teal-300">Live Preview</p>
                <p className="mt-1 text-sm text-slate-300">
                  {resumeTemplates.find((item) => item.id === resume.template)?.name}
                </p>
              </div>
              <div
                className="size-4 rounded-full border border-white/50"
                style={{ backgroundColor: resume.accent_color }}
              />
            </div>
            <div className="h-[calc(100%-4.5rem)] overflow-auto rounded-[1.5rem] bg-slate-100 p-4">
              <div className="origin-top scale-[0.72] sm:scale-[0.82] xl:scale-[0.72]">
                <ResumeTemplateRenderer
                  data={resume}
                  accentColor={resume.accent_color}
                  template={resume.template}
                />
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default ResumeBuilder;
