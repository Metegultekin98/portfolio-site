import { ReactElement, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { domAnimation, LazyMotion, m, MotionConfig } from "framer-motion";
import { IoPauseSharp, IoPlaySharp } from "react-icons/io5";
import { MdOutlineKeyboardReturn } from "react-icons/md";
import { SectionLink } from "../interfaces/ISectionLink";
import SectionNav from "./SectionNav";
import Synthwave from "./Synthwave";

interface LayoutProps {
  children?: ReactElement;
  sections?: SectionLink[];
}

const variants = {
  hidden: { opacity: 0, x: -200 },
  enter: { opacity: 1, x: 0 },
};

export default function Layout({ children, sections }: LayoutProps) {
  const { pathname } = useRouter();
  const [isPaused, setIsPaused] = useState(false);
  const isLanding = pathname === "/";

  return (
    <div
      className={`layout-container overflow-x-clip text-xl leading-snug text-white [font-variant-ligatures:none] md:text-2xl md:leading-snug ${isPaused ? "is-paused" : ""}`}
    >
      <Synthwave hasHorizon={isLanding} />

      <header
        className={`fixed inset-x-0 top-0 z-30 grid h-16 grid-cols-[1fr_auto_1fr] items-center px-4 ${sections ? "header-fade" : ""}`}
      >
        <button
          type="button"
          onClick={() => setIsPaused(!isPaused)}
          aria-label={`${isPaused ? "Play" : "Pause"} background animation`}
          className="flex items-center justify-self-start font-osd text-2xl motion-reduce:invisible md:text-4xl"
        >
          {isPaused ? "PLAY" : "PAUSE"}
          {isPaused ? (
            <IoPlaySharp aria-hidden="true" />
          ) : (
            <IoPauseSharp aria-hidden="true" />
          )}
        </button>

        {sections && <SectionNav sections={sections} />}

        {!isLanding && (
          <Link
            href="/"
            aria-label="Back to the start page"
            className="col-start-3 justify-self-end text-3xl md:text-4xl"
          >
            <MdOutlineKeyboardReturn aria-hidden="true" />
          </Link>
        )}
      </header>

      <LazyMotion features={domAnimation}>
        <MotionConfig reducedMotion="user">
          <m.main
            key={pathname}
            initial="hidden"
            animate="enter"
            variants={variants}
            transition={{ ease: "linear" }}
          >
            {children}
          </m.main>
        </MotionConfig>
      </LazyMotion>
    </div>
  );
}
