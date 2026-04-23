import "dotenv/config";
import cors from "cors";
import express from "express";
import multer from "multer";
import { randomUUID } from "node:crypto";
import { analyzeResume } from "./analysis.js";
import { initDatabase } from "./postgresStore.js";
import {
  createResumeRecord,
  createUserRecord,
  deleteResumeRecord,
  getDefaultUserId,
  getResumeByIdForUser,
  getUserByEmail,
  listResumesByUserId,
  updateResumeRecord,
} from "./postgresStore.js";
import { hashPassword, verifyPassword } from "./security.js";

const app = express();
const upload = multer({ storage: multer.memoryStorage() });
const PORT = Number(process.env.PORT || 4000);

const createBlankResume = (title, userId) => {
  const id = randomUUID();
  const now = new Date().toISOString();

  return {
    _id: id,
    userId,
    title: title || "Untitled Resume",
    public: false,
    template: "minimal-image",
    accent_color: "#0F766E",
    createdAt: now,
    updatedAt: now,
    personal_info: {
      full_name: "Your Name",
      email: "you@example.com",
      phone: "+91 98765 43210",
      location: "Bengaluru, India",
      linkedin: "https://www.linkedin.com/in/yourprofile",
      website: "https://yourportfolio.dev",
      profession: "Product Designer",
      image: ""
    },
    professional_summary:
      "Results-driven professional with strong problem-solving, communication, and delivery skills.",
    skills: ["Communication", "Leadership", "Problem Solving"],
    experience: [
      {
        _id: randomUUID(),
        company: "Your Company",
        position: "Your Role",
        start_date: "2023-01",
        end_date: "",
        description:
          "Owned key deliverables, partnered cross-functionally, and improved outcomes with measurable impact.",
        is_current: true
      }
    ],
    education: [
      {
        _id: randomUUID(),
        institution: "Your University",
        degree: "Bachelor's Degree",
        field: "Your Field",
        graduation_date: "2022-05",
        gpa: ""
      }
    ],
    project: [
      {
        _id: randomUUID(),
        name: "Flagship Project",
        type: "Portfolio Project",
        description:
          "Built an end-to-end solution with a strong focus on usability, quality, and measurable value."
      }
    ]
  };
};

const sanitizeUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  createdAt: user.createdAt
});

const getRequesterUserId = async (req) => {
  const headerUserId = req.header("x-user-id");
  if (headerUserId) return headerUserId;
  return getDefaultUserId();
};

app.use(
  cors({
    origin: true,
    credentials: true
  }),
);
app.use(express.json({ limit: "2mb" }));

app.get("/api/health", async (_req, res, next) => {
  try {
    const firstUserId = await getDefaultUserId();
    const resumes = firstUserId ? await listResumesByUserId(firstUserId) : [];
    res.json({
      success: true,
      message: "API is healthy",
      stats: {
        seededUserAvailable: Boolean(firstUserId),
        sampleResumeCount: resumes.length
      }
    });
  } catch (error) {
    next(error);
  }
});

app.post("/api/auth/register", async (req, res, next) => {
  try {
    const { name, email, password } = req.body || {};

    if (!name?.trim() || !email?.trim() || !password?.trim()) {
      return res.status(400).json({ success: false, message: "Name, email, and password are required." });
    }

    const existing = await getUserByEmail(email.trim());
    if (existing) {
      return res.status(409).json({ success: false, message: "Email is already registered." });
    }

    const user = await createUserRecord({
      id: randomUUID(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      passwordHash: hashPassword(password.trim()),
      createdAt: new Date().toISOString()
    });

    return res.status(201).json({
      success: true,
      message: "Account created successfully.",
      user: sanitizeUser(user)
    });
  } catch (error) {
    next(error);
  }
});

app.post("/api/auth/login", async (req, res, next) => {
  try {
    const { email, password } = req.body || {};

    if (!email?.trim() || !password?.trim()) {
      return res.status(400).json({ success: false, message: "Email and password are required." });
    }

    const user = await getUserByEmail(email.trim());
    if (!user || !verifyPassword(password.trim(), user.passwordHash)) {
      return res.status(401).json({ success: false, message: "Invalid email or password." });
    }

    return res.json({
      success: true,
      message: "Login successful.",
      user: sanitizeUser(user)
    });
  } catch (error) {
    next(error);
  }
});

app.get("/api/resumes", async (req, res, next) => {
  try {
    const userId = await getRequesterUserId(req);
    const resumes = userId ? await listResumesByUserId(userId) : [];
    res.json({ success: true, resumes });
  } catch (error) {
    next(error);
  }
});

app.get("/api/resumes/:resumeId", async (req, res, next) => {
  try {
    const userId = await getRequesterUserId(req);
    const resume = await getResumeByIdForUser(req.params.resumeId, userId);

    if (!resume) {
      return res.status(404).json({ success: false, message: "Resume not found." });
    }

    return res.json({ success: true, resume });
  } catch (error) {
    next(error);
  }
});

app.post("/api/resumes", async (req, res, next) => {
  try {
    const userId = await getRequesterUserId(req);
    const title = req.body?.title?.trim() || "Untitled Resume";
    const resume = createBlankResume(title, userId);
    const savedResume = await createResumeRecord(resume);

    return res.status(201).json({ success: true, message: "Resume created.", resume: savedResume });
  } catch (error) {
    next(error);
  }
});

app.post("/api/resumes/import", upload.single("resume"), async (req, res, next) => {
  try {
    const userId = await getRequesterUserId(req);
    const title = req.body?.title?.trim() || req.file?.originalname || "Imported Resume";
    const resume = createBlankResume(title, userId);

    resume.professional_summary =
      "Imported resume draft ready for cleanup and refinement in the builder.";

    if (req.file?.originalname) {
      resume.project = [
        {
          _id: randomUUID(),
          name: "Imported Resume Source",
          type: "Uploaded File",
          description: `Imported from ${req.file.originalname}. Review and tailor the extracted draft before applying.`
        }
      ];
    }

    const savedResume = await createResumeRecord(resume);

    return res.status(201).json({
      success: true,
      message: "Resume imported successfully.",
      resume: savedResume
    });
  } catch (error) {
    next(error);
  }
});

app.put("/api/resumes/:resumeId", async (req, res, next) => {
  try {
    const userId = await getRequesterUserId(req);
    const existing = await getResumeByIdForUser(req.params.resumeId, userId);

    if (!existing) {
      return res.status(404).json({ success: false, message: "Resume not found." });
    }

    const updatedResume = await updateResumeRecord({
      ...existing,
      ...req.body,
      _id: existing._id,
      userId,
      updatedAt: new Date().toISOString()
    });

    return res.json({
      success: true,
      message: "Resume updated successfully.",
      resume: updatedResume
    });
  } catch (error) {
    next(error);
  }
});

app.delete("/api/resumes/:resumeId", async (req, res, next) => {
  try {
    const userId = await getRequesterUserId(req);
    const deleted = await deleteResumeRecord(req.params.resumeId, userId);

    if (!deleted) {
      return res.status(404).json({ success: false, message: "Resume not found." });
    }

    return res.json({ success: true, message: "Resume deleted successfully." });
  } catch (error) {
    next(error);
  }
});

app.get("/api/resumes/:resumeId/analysis", async (req, res, next) => {
  try {
    const userId = await getRequesterUserId(req);
    const resume = await getResumeByIdForUser(req.params.resumeId, userId);

    if (!resume) {
      return res.status(404).json({ success: false, message: "Resume not found." });
    }

    return res.json({
      success: true,
      analysis: analyzeResume(resume)
    });
  } catch (error) {
    next(error);
  }
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({
    success: false,
    message: err.message || "Unexpected server error."
  });
});

await initDatabase();

app.listen(PORT, () => {
  console.log(`API server listening on http://127.0.0.1:${PORT}`);
});
