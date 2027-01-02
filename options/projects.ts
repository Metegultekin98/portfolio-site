import { Project } from "../interfaces/IProject";

export const projects: Project[] = [
  {
    name: "Contacts API",
    kind: "Take-home assignment, 2025",
    summary:
      "A REST API that stores people with their company and contact details. It also makes reports by location: each request goes into a RabbitMQ queue, and a background worker collects everyone at that location. It was my first project with RabbitMQ.",
    stack: [
      "C#",
      "ASP.NET Core",
      "Entity Framework Core",
      "PostgreSQL",
      "RabbitMQ",
    ],
    link: "https://github.com/Metegultekin98/ContactsAPI",
  },
  {
    name: "Employee Management",
    kind: "Take-home assignment, 2025",
    summary:
      "A web app for keeping employee records, in English and Turkish. You can search, add, edit and delete people, and see them as a table or as cards. It runs entirely in the browser, with no server.",
    stack: ["JavaScript", "Lit", "Redux Toolkit", "Vaadin Router", "Vite"],
    link: "https://github.com/Metegultekin98/employee-management-app",
    demo: "https://metegultekin98.github.io/employee-management-app/",
  },
  {
    name: "Butler Bot",
    kind: "Graduation thesis, 2021",
    summary:
      "A Discord music bot that answers like a butler. It handles a song queue with loop, shuffle, skip and volume commands, and it can also play saved radio streams.",
    stack: ["Node.js", "discord.js", "DisTube", "FFmpeg"],
    link: "https://github.com/Metegultekin98/ButlerBot",
  },
  {
    name: "Go Auth API",
    kind: "Small personal project, 2023",
    summary:
      "A login API written for AWS Lambda, with DynamoDB for the users and JWTs for the sessions.",
    stack: ["Go", "AWS Lambda", "DynamoDB", "JWT"],
    link: "https://github.com/Metegultekin98/Go-Dynamo-Lambda-Auth-API",
  },
  {
    name: "Dynamo API",
    kind: "Small personal project, 2023",
    summary:
      "A user API in Rust, built on the Rocket framework with DynamoDB as its database. It can create, read, update and delete users.",
    stack: ["Rust", "Rocket", "DynamoDB", "Serde"],
    link: "https://github.com/Metegultekin98/dynamo_api",
  },
  {
    name: "Subscription API",
    kind: "Take-home assignment, 2026",
    summary:
      "A small Rails API for a video streaming service. Apple's webhooks activate and renew each subscription, and a cancelled user can keep watching until the paid period ends.",
    stack: ["Ruby", "Rails", "PostgreSQL", "Minitest"],
    link: "https://github.com/Metegultekin98/video_subscription_api",
  },
  {
    name: "Album Recommender",
    kind: "Unfinished project with a friend, 2023 to 2024",
    summary:
      "A site to replace the spreadsheet where my friend and I rate albums, and to recommend new ones. I wrote the backend, which adds details from Spotify's API, and my friend wrote the recommendation algorithm. The Next.js frontend never got past the basics, and the code is private.",
    stack: ["Python", "Django", "DynamoDB", "Next.js", "Spotify API"],
  },
];
