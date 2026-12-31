import { clients } from "../options/clients";

export default function ClientWall() {
  return (
    <dl className="cut-panel grid gap-x-8 gap-y-7 p-6 md:grid-cols-3 md:gap-y-10 md:p-8">
      {clients.map(({ name, work }) => (
        <div key={name} className="neon-sign">
          <dt className="text-2xl uppercase">{name}</dt>
          <dd className="mt-1 font-terminal text-white">{work}</dd>
        </div>
      ))}
    </dl>
  );
}
