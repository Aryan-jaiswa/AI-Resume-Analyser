import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { clearSessionUser, getSessionUser } from "../utils/session";

const Navbar = () => {
  const navigate = useNavigate();
  const user = React.useMemo(() => getSessionUser() || { name: "Aryan" }, []);

  const logoutUser = () => {
    clearSessionUser();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/40 bg-white/85 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <img src="/logo.svg" alt="logo" className="h-10 w-auto" />
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-700">
              AI Resume Analyser
            </p>
            <p className="text-xs text-slate-500">Build, score, and refine resumes fast</p>
          </div>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/app"
            className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-teal-300 hover:text-teal-700"
          >
            Dashboard
          </Link>
          <p className="hidden text-sm text-slate-500 sm:block">Hi, {user?.name}</p>
          <button
            onClick={logoutUser}
            className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-teal-700"
          >
            Logout
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
