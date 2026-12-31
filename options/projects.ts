import { Project } from "../interfaces/IProject";

export const projects: Project[] = [
  {
    name: "Butler Bot",
    kind: "Graduation thesis, 2022",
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
      "An early user API in Rust, built on the Rocket framework with DynamoDB as its database.",
    stack: ["Rust", "Rocket", "DynamoDB", "Serde"],
    link: "https://github.com/Metegultekin98/dynamo_api",
  },
];
