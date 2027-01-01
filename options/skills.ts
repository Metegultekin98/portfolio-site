import { SkillGroup } from "../interfaces/ISkillGroup";

export const skillGroups: SkillGroup[] = [
  {
    name: "Frontend",
    skills: [
      "React",
      "Next.js",
      "Vue",
      "Nuxt",
      "Angular",
      "Blazor",
      "Astro",
      "Tailwind CSS",
    ],
  },
  {
    name: "Mobile",
    skills: [
      "React Native (Expo)",
      "ArkTS for HarmonyOS",
      "Weixin Mini Programs",
      "Huawei Mini Programs",
    ],
  },
  {
    name: "Backend",
    skills: [
      ".NET",
      "ASP.NET",
      "Java",
      "Spring Boot",
      "Node.js",
      "Express.js",
      "AWS Lambda",
    ],
  },
  {
    name: "Languages",
    skills: ["TypeScript", "JavaScript", "C#", "Java", "Python", "HTML/CSS"],
  },
  {
    name: "Databases",
    skills: ["PostgreSQL", "MySQL", "MSSQL", "DynamoDB"],
  },
  {
    name: "Tools",
    skills: [
      "Git",
      "GitHub Actions",
      "Jenkins and Graylog (reading logs)",
      "Jira",
      "Figma",
      "Adobe XD",
      "Illustrator",
      "Unity",
    ],
  },
  {
    name: "Practices",
    skills: [
      "Forms with React Hook Form",
      "Validation with Zod",
      "API error handling",
      "WebSocket messaging",
    ],
  },
  {
    name: "Small scale",
    skills: [
      "Go",
      "Rust",
      "Ruby on Rails",
      "Lit",
      "RabbitMQ",
      "MongoDB",
      "Redis",
      "Docker",
    ],
  },
];
