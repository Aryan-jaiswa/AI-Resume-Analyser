import { query, withTransaction } from "./db.js";
import { seedData } from "./seedData.js";
import { hashPassword } from "./security.js";

const mapResumeRow = (row) => ({
  _id: row.id,
  userId: row.user_id,
  title: row.title,
  public: row.is_public,
  template: row.template,
  accent_color: row.accent_color,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
  personal_info: row.personal_info,
  professional_summary: row.professional_summary,
  skills: row.skills,
  experience: row.experience,
  education: row.education,
  project: row.project,
});

const mapUserRow = (row) => ({
  id: row.id,
  name: row.name,
  email: row.email,
  passwordHash: row.password_hash,
  createdAt: row.created_at,
});

export const initDatabase = async () => {
  await query(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await query(`
    CREATE TABLE IF NOT EXISTS resumes (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      is_public BOOLEAN NOT NULL DEFAULT FALSE,
      template TEXT NOT NULL,
      accent_color TEXT NOT NULL,
      personal_info JSONB NOT NULL,
      professional_summary TEXT NOT NULL DEFAULT '',
      skills JSONB NOT NULL DEFAULT '[]'::jsonb,
      experience JSONB NOT NULL DEFAULT '[]'::jsonb,
      education JSONB NOT NULL DEFAULT '[]'::jsonb,
      project JSONB NOT NULL DEFAULT '[]'::jsonb,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  const { rows } = await query("SELECT COUNT(*)::int AS count FROM users");
  if (rows[0].count > 0) return;

  await withTransaction(async (client) => {
    for (const user of seedData.users) {
      await client.query(
        `
          INSERT INTO users (id, name, email, password_hash, created_at)
          VALUES ($1, $2, $3, $4, $5)
        `,
        [user.id, user.name, user.email.toLowerCase(), hashPassword(user.password), user.createdAt],
      );
    }

    for (const resume of seedData.resumes) {
      await client.query(
        `
          INSERT INTO resumes (
            id, user_id, title, is_public, template, accent_color, personal_info,
            professional_summary, skills, experience, education, project, created_at, updated_at
          )
          VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb, $8, $9::jsonb, $10::jsonb, $11::jsonb, $12::jsonb, $13, $14)
        `,
        [
          resume._id,
          resume.userId,
          resume.title,
          resume.public,
          resume.template,
          resume.accent_color,
          JSON.stringify(resume.personal_info),
          resume.professional_summary,
          JSON.stringify(resume.skills),
          JSON.stringify(resume.experience),
          JSON.stringify(resume.education),
          JSON.stringify(resume.project),
          resume.createdAt,
          resume.updatedAt,
        ],
      );
    }
  });
};

export const listResumesByUserId = async (userId) => {
  const { rows } = await query(
    `
      SELECT * FROM resumes
      WHERE user_id = $1
      ORDER BY updated_at DESC
    `,
    [userId],
  );

  return rows.map(mapResumeRow);
};

export const getResumeByIdForUser = async (resumeId, userId) => {
  const { rows } = await query(
    `
      SELECT * FROM resumes
      WHERE id = $1 AND user_id = $2
      LIMIT 1
    `,
    [resumeId, userId],
  );

  return rows[0] ? mapResumeRow(rows[0]) : null;
};

export const createResumeRecord = async (resume) => {
  const { rows } = await query(
    `
      INSERT INTO resumes (
        id, user_id, title, is_public, template, accent_color, personal_info,
        professional_summary, skills, experience, education, project, created_at, updated_at
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb, $8, $9::jsonb, $10::jsonb, $11::jsonb, $12::jsonb, $13, $14)
      RETURNING *
    `,
    [
      resume._id,
      resume.userId,
      resume.title,
      resume.public,
      resume.template,
      resume.accent_color,
      JSON.stringify(resume.personal_info),
      resume.professional_summary,
      JSON.stringify(resume.skills),
      JSON.stringify(resume.experience),
      JSON.stringify(resume.education),
      JSON.stringify(resume.project),
      resume.createdAt,
      resume.updatedAt,
    ],
  );

  return mapResumeRow(rows[0]);
};

export const updateResumeRecord = async (resume) => {
  const { rows } = await query(
    `
      UPDATE resumes
      SET
        title = $3,
        is_public = $4,
        template = $5,
        accent_color = $6,
        personal_info = $7::jsonb,
        professional_summary = $8,
        skills = $9::jsonb,
        experience = $10::jsonb,
        education = $11::jsonb,
        project = $12::jsonb,
        updated_at = $13
      WHERE id = $1 AND user_id = $2
      RETURNING *
    `,
    [
      resume._id,
      resume.userId,
      resume.title,
      resume.public,
      resume.template,
      resume.accent_color,
      JSON.stringify(resume.personal_info),
      resume.professional_summary,
      JSON.stringify(resume.skills),
      JSON.stringify(resume.experience),
      JSON.stringify(resume.education),
      JSON.stringify(resume.project),
      resume.updatedAt,
    ],
  );

  return rows[0] ? mapResumeRow(rows[0]) : null;
};

export const deleteResumeRecord = async (resumeId, userId) => {
  const { rowCount } = await query(
    `
      DELETE FROM resumes
      WHERE id = $1 AND user_id = $2
    `,
    [resumeId, userId],
  );

  return rowCount > 0;
};

export const getUserByEmail = async (email) => {
  const { rows } = await query(
    `
      SELECT * FROM users
      WHERE email = $1
      LIMIT 1
    `,
    [email.toLowerCase()],
  );

  return rows[0] ? mapUserRow(rows[0]) : null;
};

export const createUserRecord = async (user) => {
  const { rows } = await query(
    `
      INSERT INTO users (id, name, email, password_hash, created_at)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `,
    [user.id, user.name, user.email.toLowerCase(), user.passwordHash, user.createdAt],
  );

  return mapUserRow(rows[0]);
};

export const getDefaultUserId = async () => {
  const { rows } = await query(
    `
      SELECT id
      FROM users
      ORDER BY created_at ASC
      LIMIT 1
    `,
  );

  return rows[0]?.id || null;
};
