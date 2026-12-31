import { Experience } from "../interfaces/IExperience";

export const experiences: Experience[] = [
  {
    company: "Shiftbox",
    role: "Mobile Developer (freelance)",
    period: "April 2026 to present",
    summary: "A workforce management app in React Native (Expo).",
    work: [
      {
        highlights: [
          "Build and maintain the mobile app in React Native (Expo).",
          "The app covers employee requests, agreements shown as PDFs, trainings, a calendar and notifications.",
          "The interface changes by sector, for example between a company with branches and an outsourcing company.",
          "Also worked on it in late 2024.",
        ],
      },
    ],
  },
  {
    company: "Huawei",
    role: "Full Stack & Mobile Developer (outsource contractor)",
    period: "September 2025 to June 2026",
    summary: "HarmonyOS components in ArkTS and an enterprise web dashboard.",
    work: [
      {
        highlights: [
          "Built mobile application components and UI layers in ArkTS for HarmonyOS.",
          "Built an enterprise web dashboard with Java (Spring Boot) and Vue 3, integrated with internal APIs and authentication services.",
          "Built an ArkTS middleware framework that lets Huawei Mini Program and Weixin (WeChat) share business logic.",
        ],
      },
    ],
  },
  {
    company: "MeTech Digital",
    role: "Full Stack Developer (outsource contractor)",
    period: "August 2023 to August 2025",
    summary:
      "An internal system for Turkish Airlines, and dashboards for Turkish Fuel Services (TFS) and Zorlu Energy (ZES).",
    work: [
      {
        title: "Turkish Airlines",
        highlights: [
          "Worked on the internal employee management system, used by Turkish Airlines employees in Turkey, and converted C#/WebForms pages in it to Blazor.",
          "Was called in when pages loaded slowly, working from Graylog and Jenkins alongside the database logs.",
        ],
      },
      {
        title: "Turkish Fuel Services (TFS) and Zorlu Energy (ZES)",
        highlights: [
          "Built .NET backend services, with management dashboards in Vue and Angular.",
          "Worked with PostgreSQL and MSSQL, including query optimisation.",
        ],
      },
    ],
  },
  {
    company: "Lemoon Creative",
    role: "Intern, then Mobile & Full Stack Developer",
    period: "September 2021 to August 2023",
    summary:
      "Client work for Jaguar/Land Rover, VakıfBank, Ford Trucks, Ikas and NebulaGTS.",
    work: [
      {
        title: "Jaguar/Land Rover",
        highlights: [
          "Led a team of five developers building the official mobile app in React Native, coordinating with stakeholders in the UK and Turkey.",
        ],
      },
      {
        title: "VakıfBank, Ford Trucks and Ikas",
        highlights: [
          "Delivered web applications in React, Next.js, Vue, Nuxt and jQuery, in collaboration with Wunderman Thompson.",
        ],
      },
      {
        title: "NebulaGTS",
        highlights: [
          "Built a Vue 2 and Nuxt 2 dashboard for a freight app, with an Express.js backend.",
        ],
      },
      {
        title: "In-house",
        highlights: [
          "Worked on Lemoon's own e-commerce platform in React, Vue, Blazor, C#/.NET, Rust and Go.",
          "That work ran from web services and internal tooling to the client apps.",
          "Ran weekly TypeScript and React training sessions for junior developers.",
          "Started as an intern and became an employee in December 2021.",
        ],
      },
    ],
  },
  {
    company: "Gözcü Technologies",
    role: "Web Developer (freelance)",
    period: "July to August 2023",
    summary: "A Vue 3 and Nuxt 3 web app with TypeScript and Tailwind CSS.",
  },
];
