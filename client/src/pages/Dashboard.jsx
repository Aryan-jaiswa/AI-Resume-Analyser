import React, { useEffect, useState } from "react";
import {
  Eye,
  FilePenLineIcon,
  PencilIcon,
  PlusIcon,
  TrashIcon,
  UploadCloudIcon,
  XIcon,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  createResume,
  deleteResume,
  getResumes,
  importResume,
  updateResume,
} from "../utils/resumeStorage";

const Dashboard = () => {
  const navigate = useNavigate();
  const [allResumes, setAllResumes] = useState([]);
  const [showCreateResume, setShowCreateResume] = useState(false);
  const [showUploadResume, setShowUploadResume] = useState(false);
  const [title, setTitle] = useState("");
  const [resumeFile, setResumeFile] = useState(null);
  const [editResumeId, setEditResumeId] = useState("");
  const [loading, setLoading] = useState(true);
  const [working, setWorking] = useState(false);
  const [error, setError] = useState("");

  const refreshResumes = async () => {
    setLoading(true);
    try {
      const resumes = await getResumes();
      setAllResumes(resumes);
      setError("");
    } catch (refreshError) {
      setError(refreshError.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshResumes();
  }, []);

  const handleCreateResume = async (event) => {
    event.preventDefault();
    setWorking(true);
    try {
      const created = await createResume(title.trim() || "Untitled Resume");
      setShowCreateResume(false);
      setTitle("");
      await refreshResumes();
      navigate(`/app/builder/${created._id}`);
    } catch (creationError) {
      setError(creationError.message);
    } finally {
      setWorking(false);
    }
  };

  const handleUploadResume = async (event) => {
    event.preventDefault();
    setWorking(true);
    try {
      const uploaded = await importResume({
        title: title.trim(),
        file: resumeFile,
      });
      setShowUploadResume(false);
      setTitle("");
      setResumeFile(null);
      await refreshResumes();
      navigate(`/app/builder/${uploaded._id}`);
    } catch (uploadError) {
      setError(uploadError.message);
    } finally {
      setWorking(false);
    }
  };

  const handleTitleEdit = async (event) => {
    event.preventDefault();
    setWorking(true);
    try {
      const targetResume = allResumes.find((resume) => resume._id === editResumeId);
      if (!targetResume) return;

      await updateResume(editResumeId, {
        ...targetResume,
        title: title.trim() || targetResume.title,
      });
      setEditResumeId("");
      setTitle("");
      await refreshResumes();
    } catch (editError) {
      setError(editError.message);
    } finally {
      setWorking(false);
    }
  };

  const openEditModal = (resume) => {
    setEditResumeId(resume._id);
    setTitle(resume.title);
  };

  const handleDeleteResume = async (resumeId) => {
    setWorking(true);
    try {
      await deleteResume(resumeId);
      await refreshResumes();
    } catch (deleteError) {
      setError(deleteError.message);
    } finally {
      setWorking(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="overflow-hidden rounded-[2rem] border border-white/60 bg-white/75 p-8 shadow-[0_25px_80px_-45px_rgba(15,23,42,0.7)] backdrop-blur-xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-700">
              Resume workspace
            </p>
            <h1 className="mt-3 text-4xl font-semibold text-slate-900">
              Manage your resumes from one clean dashboard.
            </h1>
            <p className="mt-4 max-w-2xl text-slate-600">
              Create a new resume, upload an existing draft, then edit sections and preview
              different layouts in real time.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <button
              onClick={() => setShowCreateResume(true)}
              className="flex min-h-36 flex-col justify-between rounded-[1.5rem] border border-dashed border-teal-300 bg-teal-50/80 p-5 text-left transition hover:-translate-y-0.5 hover:border-teal-500 hover:shadow-lg"
            >
              <PlusIcon className="size-11 rounded-2xl bg-teal-600 p-2.5 text-white" />
              <div>
                <p className="text-lg font-semibold text-slate-900">Create Resume</p>
                <p className="mt-1 text-sm text-slate-600">Start from a polished server-backed template.</p>
              </div>
            </button>

            <button
              onClick={() => setShowUploadResume(true)}
              className="flex min-h-36 flex-col justify-between rounded-[1.5rem] border border-dashed border-sky-300 bg-sky-50/80 p-5 text-left transition hover:-translate-y-0.5 hover:border-sky-500 hover:shadow-lg"
            >
              <UploadCloudIcon className="size-11 rounded-2xl bg-sky-600 p-2.5 text-white" />
              <div>
                <p className="text-lg font-semibold text-slate-900">Upload Draft</p>
                <p className="mt-1 text-sm text-slate-600">Send a file to the API and open an editable draft.</p>
              </div>
            </button>
          </div>
        </div>
      </section>

      {error && (
        <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      <section className="mt-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Your resumes</h2>
            <p className="text-sm text-slate-500">
              {loading ? "Loading from API..." : `${allResumes.length} item(s) available from the backend`}
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {!loading &&
            allResumes.map((resume) => (
              <article
                key={resume._id}
                className="rounded-[1.75rem] border border-slate-200/70 bg-white/85 p-6 shadow-[0_20px_70px_-48px_rgba(15,23,42,0.75)] transition hover:-translate-y-1 hover:shadow-[0_28px_85px_-45px_rgba(15,23,42,0.8)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div
                    className="inline-flex rounded-2xl p-3 text-white"
                    style={{ backgroundColor: resume.accent_color }}
                  >
                    <FilePenLineIcon className="size-5" />
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => openEditModal(resume)}
                      className="rounded-full border border-slate-200 p-2 text-slate-500 transition hover:border-teal-300 hover:text-teal-700"
                    >
                      <PencilIcon className="size-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteResume(resume._id)}
                      className="rounded-full border border-slate-200 p-2 text-slate-500 transition hover:border-rose-300 hover:text-rose-600"
                    >
                      <TrashIcon className="size-4" />
                    </button>
                  </div>
                </div>

                <h3 className="mt-5 text-xl font-semibold text-slate-900">{resume.title}</h3>
                <p className="mt-2 text-sm text-slate-500">{resume.personal_info?.profession}</p>
                <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-600">
                  {resume.professional_summary}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {resume.skills?.slice(0, 4).map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                  <p className="text-xs text-slate-400">
                    Updated {new Date(resume.updatedAt).toLocaleDateString()}
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => navigate(`/app/preview/${resume._id}`)}
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-sky-300 hover:text-sky-700"
                    >
                      <Eye className="size-4" />
                      Preview
                    </button>
                    <button
                      onClick={() => navigate(`/app/builder/${resume._id}`)}
                      className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-teal-700"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              </article>
            ))}
        </div>
      </section>

      {showCreateResume && (
        <form
          onSubmit={handleCreateResume}
          onClick={() => setShowCreateResume(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-md rounded-[1.75rem] border border-white/50 bg-white p-7 shadow-2xl"
          >
            <h2 className="text-2xl font-semibold text-slate-900">Create a resume</h2>
            <p className="mt-2 text-sm text-slate-500">Give your draft a name to get started.</p>
            <input
              onChange={(event) => setTitle(event.target.value)}
              value={title}
              type="text"
              placeholder="Senior Product Designer Resume"
              className="mt-5 w-full px-4 py-3"
              required
            />
            <button
              disabled={working}
              className="mt-5 w-full rounded-2xl bg-teal-600 py-3 font-medium text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {working ? "Creating..." : "Create Resume"}
            </button>
            <XIcon
              className="absolute right-5 top-5 cursor-pointer text-slate-400 transition hover:text-slate-700"
              onClick={() => {
                setShowCreateResume(false);
                setTitle("");
              }}
            />
          </div>
        </form>
      )}

      {showUploadResume && (
        <form
          onSubmit={handleUploadResume}
          onClick={() => setShowUploadResume(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-md rounded-[1.75rem] border border-white/50 bg-white p-7 shadow-2xl"
          >
            <h2 className="text-2xl font-semibold text-slate-900">Upload a resume</h2>
            <p className="mt-2 text-sm text-slate-500">
              This flow sends the file to the backend and creates an editable imported draft.
            </p>

            <input
              onChange={(event) => setTitle(event.target.value)}
              value={title}
              type="text"
              placeholder="Optional custom title"
              className="mt-5 w-full px-4 py-3"
            />

            <label
              htmlFor="resume-input"
              className="mt-4 flex cursor-pointer flex-col items-center justify-center rounded-[1.5rem] border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center transition hover:border-teal-400 hover:bg-teal-50"
            >
              <UploadCloudIcon className="size-12 text-slate-400" />
              <p className="mt-3 text-sm font-medium text-slate-700">
                {resumeFile ? resumeFile.name : "Choose PDF, DOC, or DOCX"}
              </p>
              <p className="mt-1 text-xs text-slate-500">The API accepts the upload and creates a draft entry.</p>
            </label>
            <input
              type="file"
              id="resume-input"
              accept=".pdf,.doc,.docx"
              hidden
              onChange={(event) => setResumeFile(event.target.files?.[0] || null)}
              required
            />

            <button
              disabled={working}
              className="mt-5 w-full rounded-2xl bg-slate-900 py-3 font-medium text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {working ? "Importing..." : "Import to Builder"}
            </button>
            <XIcon
              className="absolute right-5 top-5 cursor-pointer text-slate-400 transition hover:text-slate-700"
              onClick={() => {
                setShowUploadResume(false);
                setTitle("");
                setResumeFile(null);
              }}
            />
          </div>
        </form>
      )}

      {editResumeId && (
        <form
          onSubmit={handleTitleEdit}
          onClick={() => setEditResumeId("")}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-md rounded-[1.75rem] border border-white/50 bg-white p-7 shadow-2xl"
          >
            <h2 className="text-2xl font-semibold text-slate-900">Edit title</h2>
            <p className="mt-2 text-sm text-slate-500">Rename this resume without changing its content.</p>
            <input
              onChange={(event) => setTitle(event.target.value)}
              value={title}
              type="text"
              placeholder="Enter Resume Title"
              className="mt-5 w-full px-4 py-3"
              required
            />
            <button
              disabled={working}
              className="mt-5 w-full rounded-2xl bg-teal-600 py-3 font-medium text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {working ? "Updating..." : "Update Title"}
            </button>
            <XIcon
              className="absolute right-5 top-5 cursor-pointer text-slate-400 transition hover:text-slate-700"
              onClick={() => {
                setEditResumeId("");
                setTitle("");
              }}
            />
          </div>
        </form>
      )}
    </div>
  );
};

export default Dashboard;
