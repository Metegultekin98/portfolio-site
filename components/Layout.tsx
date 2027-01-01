import { ReactElement, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { domAnimation, LazyMotion, m, MotionConfig } from "framer-motion";
import {
  IoPauseSharp,
  IoPlaySharp,
  IoVolumeHighSharp,
  IoVolumeMuteSharp,
} from "react-icons/io5";
import { MdOutlineKeyboardReturn } from "react-icons/md";
import { SectionLink } from "../interfaces/ISectionLink";
import MusicPlayer, { Player } from "./MusicPlayer";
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

function onPageLoad(callback: () => void) {
  window.addEventListener("load", callback);
  return () => window.removeEventListener("load", callback);
}

function isLoadedInSafari() {
  return "GestureEvent" in window && document.readyState === "complete";
}

export default function Layout({ children, sections }: LayoutProps) {
  const { pathname } = useRouter();
  const [isPaused, setIsPaused] = useState(false);
  const [isMusicOn, setIsMusicOn] = useState(false);
  const [hasPlayer, setHasPlayer] = useState(false);
  const shouldPreloadMusic = useSyncExternalStore(
    onPageLoad,
    isLoadedInSafari,
    () => false,
  );
  const player = useRef<Player>(null);
  const isLanding = pathname === "/";

  function togglePause() {
    setIsPaused(!isPaused);

    if (!isMusicOn) return;

    if (isPaused) {
      player.current?.play();
    } else {
      player.current?.pause();
    }
  }

  function toggleMusic() {
    setIsMusicOn(!isMusicOn);
    setHasPlayer(true);

    if (isMusicOn) {
      player.current?.stop();
    } else {
      setIsPaused(false);
      player.current?.play();
    }
  }

  return (
    <div
      className={`overflow-x-clip text-xl leading-snug text-white [font-variant-ligatures:none] md:text-2xl md:leading-snug ${isPaused ? "is-paused" : ""}`}
    >
      <Synthwave hasHorizon={isLanding} />
      <div className="crt-screen" aria-hidden="true" />

      <header className="fixed inset-x-0 top-0 z-30 grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-4 px-4">
        {sections && <div className="header-fade" aria-hidden="true" />}

        <div className="flex items-center gap-4 font-osd text-2xl md:text-4xl">
          <button
            type="button"
            onClick={togglePause}
            aria-label={`${isPaused ? "Play" : "Pause"} background animation${isMusicOn ? " and music" : ""}`}
            className="flex w-[calc(5ch+1em)] items-center motion-reduce:hidden"
          >
            {isPaused ? "PLAY" : "PAUSE"}
            {isPaused ? (
              <IoPlaySharp aria-hidden="true" />
            ) : (
              <IoPauseSharp aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleMusic}
            aria-label={`Turn music ${isMusicOn ? "off" : "on"}`}
            className="-m-2 p-2"
          >
            {isMusicOn ? (
              <IoVolumeHighSharp aria-hidden="true" />
            ) : (
              <IoVolumeMuteSharp aria-hidden="true" />
            )}
          </button>
        </div>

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

      {(hasPlayer || shouldPreloadMusic) && (
        <MusicPlayer
          ref={player}
          isOn={isMusicOn}
          isPaused={isPaused}
          onPauseChange={setIsPaused}
          hasMenuBelow={Boolean(sections)}
        />
      )}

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
