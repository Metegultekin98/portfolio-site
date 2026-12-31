import { SectionLink } from "../interfaces/ISectionLink";

interface SectionNavProps {
  sections: SectionLink[];
}

export default function SectionNav({ sections }: SectionNavProps) {
  return (
    <nav
      aria-label="Sections"
      className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-curtain bg-void md:static md:border-0 md:bg-transparent"
    >
      <ul className="flex justify-between px-1 md:gap-8 md:px-0">
        {sections.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className="block px-1 py-3 font-osd text-xs uppercase hover:text-neon-ice min-[400px]:text-sm md:px-0 md:text-base"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
