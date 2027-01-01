import { Ref, useEffect, useImperativeHandle, useRef, useState } from "react";
import VolumeButton from "./VolumeButton";
import VolumeMeter from "./VolumeMeter";

const host = "https://w.soundcloud.com";
const song = `${host}/player/?url=https%3A//api.soundcloud.com/tracks/5829554&color=%2316b6d4&inverse=true&show_user=false`;
const cover = "https://i1.sndcdn.com/artworks-000005211471-me841b-t200x200.jpg";
const events = ["play", "playProgress", "pause", "finish", "error"];

function getStorage() {
  try {
    return localStorage;
  } catch {
    return null;
  }
}

export interface Player {
  play: () => void;
  pause: () => void;
  stop: () => void;
}

interface MusicPlayerProps {
  ref: Ref<Player>;
  isOn: boolean;
  isPaused: boolean;
  onPauseChange: (isPaused: boolean) => void;
  hasMenuBelow: boolean;
}

export default function MusicPlayer({
  ref,
  isOn,
  isPaused,
  onPauseChange,
  hasMenuBelow,
}: MusicPlayerProps) {
  const [status, setStatus] = useState<
    "loading" | "late" | "silent" | "ready" | "failed"
  >("loading");
  const [attempt, setAttempt] = useState(0);
  const [volume, setVolume] = useState(
    () => Number(getStorage()?.getItem("volume")) || 50,
  );
  const [canSetVolume, setCanSetVolume] = useState(false);
  const soundCloud = useRef<Window>(null);
  const isPlaying = useRef(false);
  const hasPlayed = useRef(false);
  const meter = useRef<HTMLDivElement>(null);
  const hint = useRef<HTMLParagraphElement>(null);
  const isPlayerShown = status === "ready" || status === "silent";

  function send(method: string, value?: string | number) {
    soundCloud.current?.postMessage(JSON.stringify({ method, value }), host);
  }

  function showMeter() {
    meter.current?.animate({ opacity: [1, 1] }, 3000);
    hint.current?.animate({ opacity: [0, 0] }, 3000);
  }

  function changeVolume(amount: number) {
    const newVolume = Math.min(100, Math.max(0, volume + amount));

    setVolume(newVolume);
    send("setVolume", newVolume);
    showMeter();
    getStorage()?.setItem("volume", String(newVolume));
  }

  useImperativeHandle(ref, () => ({
    play: () => {
      if (status === "silent") setStatus("loading");

      send("setVolume", volume);
      send("play");
    },
    pause: () => send("pause"),
    stop: () => {
      send("pause");
      send("addEventListener", "playProgress");

      if (volume === 0) setVolume(50);

      if (status === "late" || status === "failed") {
        setStatus("loading");
        setAttempt(attempt + 1);
      }
    },
  }));

  useEffect(() => {
    function handleMessage({ origin, source, data }: MessageEvent) {
      if (origin !== host) return;

      const { method } = JSON.parse(data);

      if (!isOn && method === "play") send("pause");
      if (!isOn && method !== "ready" && method !== "error") return;

      switch (method) {
        case "ready":
          soundCloud.current = source as Window;
          hasPlayed.current = false;
          events.forEach((event) => send("addEventListener", event));
          send("setVolume", volume);

          if (!isOn) {
            send("seekTo", 0);
          } else if (isPaused) {
            setStatus("silent");
          } else {
            send("play");
          }
          break;
        case "play":
          isPlaying.current = true;
          if (hasPlayed.current) onPauseChange(false);
          break;
        case "playProgress":
          if (!isPlaying.current) break;

          hasPlayed.current = true;
          send("removeEventListener", "playProgress");
          setStatus("ready");
          onPauseChange(false);
          showMeter();
          break;
        case "pause":
          isPlaying.current = false;

          if (hasPlayed.current) {
            onPauseChange(true);
          } else {
            setStatus("silent");
          }
          break;
        case "finish":
          send("play");
          break;
        case "error":
          setStatus("failed");
          break;
      }
    }

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  });

  useEffect(() => {
    if (!isOn || status !== "loading") return;

    const timer = setTimeout(() => setStatus("late"), 10000);

    return () => clearTimeout(timer);
  }, [isOn, status]);

  useEffect(() => {
    const audio = new Audio();
    audio.onvolumechange = () => setCanSetVolume(true);
    audio.volume = 0.5;
  }, []);

  return (
    <>
      <section
        aria-label="Music player"
        className={`fixed right-4 z-30 flex h-11 max-w-[calc(100vw-2rem)] divide-x divide-neon-cyan/50 border border-neon-cyan bg-panel shadow-[0_0_12px_rgba(22,182,212,0.7)] ${isOn ? "motion-safe:animate-slide-up" : "invisible"} ${hasMenuBelow ? "bottom-16 md:bottom-4" : "bottom-4"}`}
      >
        <div
          className="w-[42px] shrink-0 bg-cover"
          style={{ backgroundImage: `url(${cover})` }}
        />
        <div className="flex w-56 min-w-0 items-center px-2.5">
          {!isPlayerShown && (
            <p role="status" className="absolute font-osd text-base">
              {status === "loading" ? "LOADING..." : "NO SIGNAL"}
            </p>
          )}
          {status === "silent" && (
            <p
              ref={hint}
              role="status"
              className="pointer-events-none absolute bottom-full mb-2 whitespace-nowrap font-osd text-xl leading-none text-neon-green drop-shadow-outline"
            >
              <span aria-hidden="true">▼</span> PRESS PLAY
            </p>
          )}
          {status !== "failed" && (
            <iframe
              key={attempt}
              src={song}
              title="Nightcall by Kavinsky"
              allow="autoplay; encrypted-media"
              className={`h-5 w-full [color-scheme:light] ${isPlayerShown ? "" : "invisible"}`}
            />
          )}
        </div>
        {canSetVolume && (
          <>
            <VolumeButton
              label="Volume down"
              sign="-"
              onPress={() => changeVolume(-5)}
            />
            <VolumeButton
              label="Volume up"
              sign="+"
              onPress={() => changeVolume(5)}
            />
          </>
        )}
      </section>

      {isOn && canSetVolume && (
        <VolumeMeter ref={meter} volume={volume} hasMenuBelow={hasMenuBelow} />
      )}
    </>
  );
}
