import { Ref } from "react";

const steps = Array.from({ length: 20 }, (_, index) => index * 5);

interface VolumeMeterProps {
  ref: Ref<HTMLDivElement>;
  volume: number;
  hasMenuBelow: boolean;
}

export default function VolumeMeter({
  ref,
  volume,
  hasMenuBelow,
}: VolumeMeterProps) {
  return (
    <div
      ref={ref}
      role="status"
      className={`pointer-events-none fixed left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 font-osd text-xl leading-none text-neon-green opacity-0 drop-shadow-outline md:bottom-20 md:block md:text-4xl xl:bottom-4 ${hasMenuBelow ? "bottom-28" : "bottom-16"}`}
    >
      VOLUME <span className="sr-only">{volume}%</span>
      <div
        className="flex h-5 items-center gap-[3px] md:mt-2 md:h-9 md:gap-1.5"
        aria-hidden="true"
      >
        {steps.map((step) => (
          <span
            key={step}
            className={`w-1.5 bg-neon-green md:w-3 ${step < volume ? "h-full" : "h-1 md:h-1.5"}`}
          />
        ))}
      </div>
    </div>
  );
}
