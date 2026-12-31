import { ReactNode } from "react";
import CrtText from "./CrtText";

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

export default function Section({ id, title, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-16 py-12 md:py-20"
    >
      <h2
        id={`${id}-title`}
        className="mb-8 font-arcade text-2xl uppercase md:text-[2rem]"
      >
        <CrtText>{title}</CrtText>
      </h2>
      {children}
    </section>
  );
}
