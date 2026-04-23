const now = "2026-04-22T00:00:00.000Z";

export const seedData = {
  users: [
    {
      id: "user-demo-1",
      name: "Aryan Jaiswal",
      email: "aryan@example.com",
      password: "demo123",
      createdAt: now,
    },
    {
      id: "user-demo-2",
      name: "Saurav Suman",
      email: "saurav@example.com",
      password: "demo123",
      createdAt: now,
    }
  ],
  resumes: [
    {
      _id: "68d2a31a1c4dd38875bb037e",
      userId: "user-demo-1",
      title: "Aryan's Resume",
      public: true,
      template: "minimal-image",
      accent_color: "#14B8A6",
      createdAt: "2025-09-23T13:39:38.395Z",
      updatedAt: "2025-09-23T13:39:38.395Z",
      personal_info: {
        full_name: "Aryan Jaiswal",
        email: "aryan@example.com",
        phone: "9123456789",
        location: "Bangalore, India",
        linkedin: "https://www.linkedin.com/in/aryan",
        website: "https://www.example.com",
        profession: "Full Stack Developer",
        image: ""
      },
      professional_summary:
        "Highly analytical full stack developer with experience transforming ideas into robust digital products using React, Node.js, and modern deployment workflows.",
      skills: [
        "JavaScript",
        "React JS",
        "Full Stack Development",
        "Git",
        "GitHub",
        "NextJS",
        "Express",
        "NodeJS",
        "TypeScript"
      ],
      experience: [
        {
          _id: "68d2a31a1c4dd38875bb037f",
          company: "Example Technologies",
          position: "Senior Full Stack Developer",
          start_date: "2023-06",
          end_date: "",
          description:
            "Architected, developed, and deployed innovative full-stack applications.\nBuilt robust backend systems and intuitive front-end interfaces to deliver meaningful digital experiences.",
          is_current: true
        },
        {
          _id: "68d4f7abc8f0d46dc8a8b114",
          company: "Example Technologies",
          position: "Full Stack Developer",
          start_date: "2019-08",
          end_date: "2023-05",
          description:
            "Engineered and deployed scalable full-stack web applications and translated complex requirements into reliable product features.",
          is_current: false
        }
      ],
      education: [
        {
          _id: "68d2a31a1c4dd38875bb0380",
          institution: "Bangalore Institute of Technology",
          degree: "B.TECH",
          field: "CSE",
          graduation_date: "2027-05",
          gpa: "8.8"
        },
        {
          _id: "68d2a31a1c4dd38875bb0381",
          institution: "Star International School",
          degree: "HIGHER SECONDARY",
          field: "PCM",
          graduation_date: "2019-03",
          gpa: "8.9"
        }
      ],
      project: [
        {
          _id: "68d4f882c8f0d46dc8a8b139",
          name: "Team Task Management System",
          type: "Web Application",
          description:
            "Collaborative task management system designed for teams to create, assign, track, and manage tasks in real time."
        },
        {
          _id: "68d4f89dc8f0d46dc8a8b147",
          name: "EduHub",
          type: "EdTech Platform",
          description:
            "Online learning platform where instructors can create courses with lessons, quizzes, and downloadable resources."
        }
      ]
    },
    {
      _id: "78e3b42c2d5ff49286cc148f",
      userId: "user-demo-2",
      title: "Saurav's Resume",
      public: true,
      template: "modern",
      accent_color: "#6366F1",
      createdAt: "2025-09-25T15:10:21.184Z",
      updatedAt: "2025-09-25T15:10:21.184Z",
      personal_info: {
        full_name: "Saurav Suman",
        email: "saurav@example.com",
        phone: "0987654321",
        location: "San Francisco, CA, USA",
        linkedin: "https://www.linkedin.com/in/sauravsuman",
        website: "https://www.sauravsuman.dev",
        profession: "Frontend Engineer",
        image: ""
      },
      professional_summary:
        "Creative and detail-oriented Frontend Engineer with 5+ years of experience crafting responsive, user-centric web applications using React, Vue, and modern CSS frameworks.",
      skills: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "React",
        "Vue.js",
        "Tailwind CSS",
        "Accessibility",
        "REST APIs"
      ],
      experience: [
        {
          _id: "78e3b42c2d5ff49286cc1490",
          company: "TechSpark Inc.",
          position: "Lead Frontend Engineer",
          start_date: "2022-02",
          end_date: "",
          description:
            "Leading a team of frontend developers to build accessible and scalable user interfaces. Improved frontend performance and design system consistency.",
          is_current: true
        }
      ],
      education: [
        {
          _id: "78e3b42c2d5ff49286cc1492",
          institution: "University of Digital Arts",
          degree: "B.Sc.",
          field: "Computer Science",
          graduation_date: "2018-06",
          gpa: "3.8"
        }
      ],
      project: [
        {
          _id: "78e3b42c2d5ff49286cc1494",
          name: "FitTrack",
          type: "Health & Fitness Dashboard",
          description:
            "Fitness analytics dashboard that allows users to log workouts, track progress, and visualize performance."
        }
      ]
    }
  ]
};
