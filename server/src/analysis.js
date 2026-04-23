const scoreClamped = (value) => Math.max(0, Math.min(100, value));

export const analyzeResume = (resume) => {
  const strengths = [];
  const improvements = [];

  let score = 40;

  if (resume.professional_summary?.trim()) {
    score += 12;
    strengths.push("Professional summary is present.");
  } else {
    improvements.push("Add a concise professional summary.");
  }

  if ((resume.skills || []).length >= 5) {
    score += 14;
    strengths.push("Skill section has strong keyword coverage.");
  } else {
    improvements.push("Add more role-specific skills.");
  }

  if ((resume.experience || []).length > 0) {
    score += 14;
    strengths.push("Experience section is included.");
  } else {
    improvements.push("Add at least one experience entry.");
  }

  if ((resume.project || []).length > 0) {
    score += 8;
    strengths.push("Projects section shows applied work.");
  } else {
    improvements.push("Include projects to demonstrate practical impact.");
  }

  if ((resume.education || []).length > 0) {
    score += 6;
    strengths.push("Education section is filled out.");
  } else {
    improvements.push("Add education details.");
  }

  const impactMentions = (resume.experience || []).some((item) =>
    /\d+|improved|increased|reduced|scaled|launched|led/i.test(item.description || ""),
  );

  if (impactMentions) {
    score += 10;
    strengths.push("Experience descriptions include impact-oriented language.");
  } else {
    improvements.push("Use measurable outcomes in experience descriptions.");
  }

  const personal = resume.personal_info || {};
  if (personal.full_name && personal.email && personal.phone && personal.location) {
    score += 10;
    strengths.push("Core contact information is complete.");
  } else {
    improvements.push("Complete the contact information section.");
  }

  return {
    score: scoreClamped(score),
    strengths,
    improvements,
    checks: {
      hasSummary: Boolean(resume.professional_summary?.trim()),
      skillsCount: (resume.skills || []).length,
      experienceCount: (resume.experience || []).length,
      projectCount: (resume.project || []).length,
      educationCount: (resume.education || []).length
    }
  };
};
