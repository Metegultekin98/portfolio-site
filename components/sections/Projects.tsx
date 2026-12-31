import { FaGithub } from "react-icons/fa";
import { projects } from "../../options/projects";
import Section from "../Section";

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <ul className="grid gap-6 md:grid-cols-2">
        {projects.map(({ name, kind, summary, stack, link }) => (
          <li
            key={name}
            className="cut-panel flex flex-col items-start p-6 md:first:col-span-2"
          >
            <p className="text-neon-gold">{kind}</p>
            <h3 className="mb-3 mt-1 font-arcade uppercase leading-normal">
              {name}
            </h3>
            <p className="mb-4">{summary}</p>
            <ul className="mt-auto flex flex-wrap gap-2 text-neon-ice">
              {stack.map((item) => (
                <li key={item} className="border border-neon-cyan px-2">
                  {item}
                </li>
              ))}
            </ul>
            {link && (
              <a
                href={link}
                className="mt-5 inline-flex items-center gap-2 underline underline-offset-4 hover:text-neon-ice"
              >
                <FaGithub className="shrink-0" aria-hidden="true" />
                {name} on GitHub
              </a>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
