import React from "react";
import { Lock, Mail, User2Icon } from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { loginUser, registerUser } from "../utils/resumeStorage";
import { setSessionUser } from "../utils/session";

const Login = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [state, setState] = React.useState(searchParams.get("state") || "login");
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    password: "",
  });
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const action = state === "login" ? loginUser : registerUser;
      const user = await action(formData);
      setSessionUser(user);
      navigate("/app");
    } catch (submissionError) {
      setError(submissionError.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(45,212,191,0.18),_transparent_28%),linear-gradient(180deg,_#f8fafc_0%,_#ecfeff_100%)] px-4 py-10">
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-6xl overflow-hidden rounded-[2rem] border border-white/70 bg-white/80 shadow-[0_35px_100px_-55px_rgba(15,23,42,0.75)] backdrop-blur xl:grid-cols-[0.92fr_1.08fr]">
        <div className="bg-slate-950 px-8 py-10 text-white sm:px-12">
          <Link to="/" className="inline-flex items-center gap-3">
            <img src="/logo.svg" alt="logo" className="h-11 w-auto" />
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-teal-300">
                AI Resume Analyser
              </p>
              <p className="text-xs text-slate-400">Backend-connected workspace</p>
            </div>
          </Link>

          <div className="mt-14">
            <p className="text-sm uppercase tracking-[0.28em] text-teal-300">Welcome back</p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight">
              Sign in to access the live backend-powered resume workspace.
            </h1>
            <p className="mt-5 max-w-md text-slate-300">
              Accounts and resumes are now served from the API. Demo account:
              {" "}`aryan@example.com` / `demo123`
            </p>
          </div>

          <div className="mt-10 space-y-3">
            {[
              "Express API with persistent JSON data storage",
              "Real auth, resume CRUD, and analysis endpoints",
              "Frontend now reads and writes through HTTP APIs",
            ].map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center px-6 py-10 sm:px-10">
          <form onSubmit={handleSubmit} className="mx-auto w-full max-w-md">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-teal-700">
              {state === "login" ? "Login" : "Create account"}
            </p>
            <h2 className="mt-3 text-4xl font-semibold text-slate-900">
              {state === "login" ? "Access your workspace" : "Start your workspace"}
            </h2>
            <p className="mt-3 text-slate-500">
              {state === "login"
                ? "Use the seeded demo account or register a new one."
                : "Create an account and the API will persist your session data locally."}
            </p>

            {state !== "login" && (
              <label className="mt-8 block text-sm font-medium text-slate-600">
                Full name
                <div className="mt-2 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3">
                  <User2Icon size={18} color="#64748b" />
                  <input
                    type="text"
                    name="name"
                    placeholder="Aryan Jaiswal"
                    className="w-full border-none p-0 ring-0"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
              </label>
            )}

            <label className="mt-5 block text-sm font-medium text-slate-600">
              Email
              <div className="mt-2 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3">
                <Mail size={18} color="#64748b" />
                <input
                  type="email"
                  name="email"
                  placeholder="aryan@example.com"
                  className="w-full border-none p-0 ring-0"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </label>

            <label className="mt-5 block text-sm font-medium text-slate-600">
              Password
              <div className="mt-2 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3">
                <Lock size={18} color="#64748b" />
                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  className="w-full border-none p-0 ring-0"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>
            </label>

            {error && (
              <p className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 w-full rounded-2xl bg-slate-900 py-3.5 font-medium text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting
                ? "Please wait..."
                : state === "login"
                  ? "Login"
                  : "Create account"}
            </button>

            <p className="mt-5 text-sm text-slate-500">
              {state === "login" ? "Need an account?" : "Already have an account?"}{" "}
              <button
                type="button"
                onClick={() => {
                  setError("");
                  setState((prev) => (prev === "login" ? "register" : "login"));
                }}
                className="font-medium text-teal-700 hover:underline"
              >
                {state === "login" ? "Sign up" : "Login"}
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
