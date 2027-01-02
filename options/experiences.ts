import { Experience } from "../interfaces/IExperience";

export const experiences: Experience[] = [
  {
    company: "Shiftbox",
    role: "Mobile Developer (freelance)",
    period: "April 2026 to present",
    summary: "Rewriting a workforce management app in React Native (Expo).",
    work: [
      {
        highlights: [
          "Rewriting the whole mobile app on my own, in a team with one backend and one web developer. The new version is not released yet.",
          "It covers employee requests, agreements shown as PDFs, trainings, a calendar and notifications. It also tracks location in the background and receives live data over WebSocket.",
          "The interface changes by sector, for example between a company with branches and an outsourcing company.",
          "In late 2024, designed a section of Shiftbox Yönetim, the current app for managers, and prepared it for the API integration. The app was released in 2025, after my part was done.",
        ],
        link: {
          label: "Shiftbox Yönetim on the App Store",
          href: "https://apps.apple.com/app/id6749549018",
        },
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
      "Internal systems and dashboards for Turkish Airlines, Turkish Fuel Services (TFS) and Zorlu Energy (ZES), plus MeTech's own projects.",
    work: [
      {
        title: "Turkish Airlines",
        highlights: [
          "Worked with Turkish Technology, the airline's IT company, on the internal employee management system for Turkish Airlines employees in Turkey. More than 100 people worked on the project, and our outsourced team had three.",
          "Our most involved project was with Turkish Technic, the aircraft maintenance company of Turkish Airlines. We also visited them at Sabiha Gökçen Airport.",
          "Worked in React, with React-Admin and Material UI, and in C#/.NET with Oracle as the database. Files were stored in S3 and MinIO.",
          "Rewrote parts of about a dozen pages from C#/WebForms to Blazor.",
          "Was called in when pages loaded slowly, working from Graylog and Jenkins alongside the database logs. Also optimised the Entity Framework code behind those pages.",
          "Sped up one slow project by cleaning up its old code.",
        ],
      },
      {
        title: "Turkish Fuel Services (TFS)",
        highlights: [
          "Built internal dashboards in Next.js and React, with MobX for state and i18n for translations. We were a team of three again.",
          "The dashboards received live data over WebSocket.",
        ],
      },
      {
        title: "Zorlu Energy (ZES)",
        highlights: [
          "Helped with the Angular code from time to time, alongside the work for TFS.",
        ],
      },
      {
        title: "In-house projects",
        highlights: [
          "Worked on an admin dashboard, and on a service that stores contracts and terms with their versions and delivers them through an API.",
          "The frontend was React and Vite, with MobX, React Query, Material UI and Tailwind CSS.",
          "Forms used React Hook Form, with Zod to check the input.",
          "The backend was Express.js and Drizzle ORM, with PostgreSQL and MySQL. One small part used Redis.",
        ],
      },
    ],
  },
  {
    company: "Lemoon Creative",
    role: "Intern, then Mobile & Full Stack Developer",
    period: "September 2021 to August 2023",
    summary:
      "Client work for Jaguar/Land Rover, NebulaGTS, Ikas, Ford Trucks and VakıfBank.",
    work: [
      {
        title: "Jaguar/Land Rover",
        highlights: [
          "Led the team building two React Native apps for Land Rover and Jaguar owners in Turkey, for about half a year. We were three people most of the time, and five at most.",
          "Worked with Borusan, the distributor of both brands in Turkey, and with Wunderman Thompson.",
          "Added the D·engage marketing platform to the apps, and solved a problem with it in calls with its developers, in English.",
          "The Land Rover app was released in 2025, after my time at Lemoon. The Jaguar app was not released.",
        ],
        link: {
          label: "Land Rover Türkiye on Google Play",
          href: "https://play.google.com/store/apps/details?id=com.borusan.land_rover",
        },
      },
      {
        title: "NebulaGTS",
        highlights: [
          "Built a Vue 2 and Nuxt 2 dashboard for a freight app, with an Express.js and MongoDB backend.",
        ],
      },
      {
        title: "Ikas, Shopify, Ford Trucks and VakıfBank",
        highlights: [
          "Ikas: worked closely on e-commerce app projects in React, with Lemoon as a partner.",
          "Shopify: helped with jQuery code when I was new. Lemoon is a Shopify Partner.",
          "Ford Trucks: page design in HTML and CSS, early in my time at Lemoon.",
          "VakıfBank: helped a colleague with code in Vue and ServiceStack's #Script.",
          "The work for Ford Trucks and VakıfBank was in collaboration with Wunderman Thompson.",
        ],
      },
      {
        title: "In-house",
        highlights: [
          "Worked in C#/.NET on Lemoon's e-commerce sites and optimised their Entity Framework code. The sites ran on Smartstore with MSSQL databases.",
          "Worked on the first APIs of Lemoon's own e-commerce platform. The project was cancelled before it was finished.",
          "Learned Go and Rust for it. Go Auth API and Dynamo API come from that time.",
          "Ran weekly TypeScript and React sessions after work for one to two months. Five colleagues came, almost the whole development team.",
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
