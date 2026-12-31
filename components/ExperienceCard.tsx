import { IoPlaySharp } from "react-icons/io5";
import { Experience } from "../interfaces/IExperience";
import Modal from "./Modal";

export default function ExperienceCard({
  company,
  role,
  period,
  summary,
  work,
}: Experience) {
  const overview = (
    <>
      <span className="mb-3 block font-arcade uppercase leading-normal lg:text-2xl lg:leading-normal">
        {company}
      </span>
      <span className="block text-neon-ice">{role}</span>
      <span className="block text-neon-gold">{period}</span>
      <span className="mt-3 block">{summary}</span>
    </>
  );

  if (!work) {
    return <div className="cut-panel h-full p-6">{overview}</div>;
  }

  return (
    <Modal
      title={company}
      classNames={{
        button:
          "cut-panel cut-panel-neon flex h-full w-full flex-col items-start p-6 text-left",
      }}
      buttonContent={
        <>
          {overview}
          <span
            className="mt-auto flex items-center gap-1 pt-4 font-osd text-lg"
            aria-hidden="true"
          >
            PLAY <IoPlaySharp />
          </span>
        </>
      }
    >
      <p className="text-neon-ice">{role}</p>
      <p className="text-neon-gold">{period}</p>
      {work.map(({ title, highlights }) => (
        <div key={title ?? company} className="mt-5">
          {title && <h4 className="mb-2 font-neon text-neon-blush">{title}</h4>}
          <ul className="list-[square] space-y-3 pl-5 marker:text-neon-pink">
            {highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>
      ))}
    </Modal>
  );
}
