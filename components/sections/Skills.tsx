import { skillGroups } from "../../options/skills";
import Section from "../Section";

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="cut-panel grid gap-x-8 p-6 md:grid-cols-[auto_1fr] md:p-8">
        {skillGroups.map(({ name, skills }) => (
          <div
            key={name}
            className="border-b border-curtain py-4 first:pt-0 last:border-0 last:pb-0 md:col-span-2 md:grid md:grid-cols-subgrid"
          >
            <dt className="font-arcade text-base uppercase leading-8 text-neon-gold">
              {name}
            </dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <li key={skill} className="border border-neon-cyan px-2">
                    {skill}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
