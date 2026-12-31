import { experiences } from "../../options/experiences";
import ClientWall from "../ClientWall";
import ExperienceCard from "../ExperienceCard";
import Section from "../Section";

export default function Experiences() {
  return (
    <Section id="experience" title="Experience">
      <h3 className="mb-4 font-arcade text-base uppercase">Client Work</h3>
      <ClientWall />

      <h3 className="mb-4 mt-12 font-arcade text-base uppercase">Timeline</h3>
      <ul className="grid gap-6 md:grid-cols-2">
        {experiences.map((experience) => (
          <li
            key={experience.company}
            className={experience.work ? "" : "md:col-span-2"}
          >
            <ExperienceCard {...experience} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
