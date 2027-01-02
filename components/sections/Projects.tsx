import { FaGithub } from "react-icons/fa";
import { IoPlaySharp } from "react-icons/io5";
import { projects } from "../../options/projects";
import Section from "../Section";

const linkStyle =
  "inline-flex items-center gap-2 underline underline-offset-4 hover:text-neon-ice";

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <ul className="grid gap-6 md:grid-cols-2">
        {projects.map(({ name, kind, summary, stack, link, demo }) => (
          <li
            key={name}
            className="cut-panel flex flex-col items-start p-6 md:last:odd:col-span-2"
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
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 empty:hidden">
              {demo && (
                <a href={demo} className={linkStyle}>
                  <IoPlaySharp className="shrink-0" aria-hidden="true" />
                  {name} demo
                </a>
              )}
              {link && (
                <a href={link} className={linkStyle}>
                  <FaGithub className="shrink-0" aria-hidden="true" />
                  {name} on GitHub
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
