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
}

interface MusicPlayerProps {
  ref: Ref<Player>;
  isPaused: boolean;
  onPauseChange: (isPaused: boolean) => void;
  hasMenuBelow: boolean;
}

export default function MusicPlayer({
  ref,
  isPaused,
  onPauseChange,
  hasMenuBelow,
}: MusicPlayerProps) {
  const [status, setStatus] = useState<"loading" | "late" | "ready" | "failed">(
    "loading",
  );
  const [volume, setVolume] = useState(
    () => Number(getStorage()?.getItem("volume")) || 50,
  );
  const [canSetVolume, setCanSetVolume] = useState(false);
  const soundCloud = useRef<Window>(null);
  const meter = useRef<HTMLDivElement>(null);

  function send(method: string, value?: string | number) {
    soundCloud.current?.postMessage(JSON.stringify({ method, value }), host);
  }

  function showMeter() {
    meter.current?.animate({ opacity: [1, 1] }, 3000);
  }

  function changeVolume(amount: number) {
    const newVolume = Math.min(100, Math.max(0, volume + amount));

    setVolume(newVolume);
    send("setVolume", newVolume);
    showMeter();
    getStorage()?.setItem("volume", String(newVolume));
  }

  useImperativeHandle(ref, () => ({
    play: () => send("play"),
    pause: () => send("pause"),
  }));

  useEffect(() => {
    function handleMessage({ origin, source, data }: MessageEvent) {
      if (origin !== host) return;

      switch (JSON.parse(data).method) {
        case "ready":
          soundCloud.current = source as Window;
          events.forEach((event) => send("addEventListener", event));
          send("setVolume", volume);

          if (isPaused) {
            setStatus("ready");
          } else {
            send("play");
          }
          break;
        case "play":
          onPauseChange(false);
          break;
        case "playProgress":
          send("removeEventListener", "playProgress");
          setStatus("ready");
          showMeter();
          break;
        case "pause":
          onPauseChange(true);
          if (status === "loading") setStatus("ready");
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
    if (status !== "loading") return;

    const timer = setTimeout(() => setStatus("late"), 10000);

    return () => clearTimeout(timer);
  }, [status]);

  useEffect(() => {
    const audio = new Audio();
    audio.onvolumechange = () => setCanSetVolume(true);
    audio.volume = 0.5;
  }, []);

  return (
    <>
      <section
        aria-label="Music player"
        className={`fixed right-4 z-30 flex h-11 max-w-[calc(100vw-2rem)] divide-x divide-neon-cyan/50 border border-neon-cyan bg-panel shadow-[0_0_12px_rgba(22,182,212,0.7)] motion-safe:animate-slide-up ${hasMenuBelow ? "bottom-16 md:bottom-4" : "bottom-4"}`}
      >
        <div
          className="w-[42px] shrink-0 bg-cover"
          style={{ backgroundImage: `url(${cover})` }}
        />
        <div className="flex w-56 min-w-0 items-center px-2.5">
          {status !== "ready" && (
            <p role="status" className="absolute font-osd text-base">
              {status === "loading" ? "LOADING..." : "NO SIGNAL"}
            </p>
          )}
          {status !== "failed" && (
            <iframe
              src={song}
              title="Nightcall by Kavinsky"
              allow="autoplay; encrypted-media"
              className={`h-5 w-full [color-scheme:light] ${status === "ready" ? "" : "invisible"}`}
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

      {canSetVolume && (
        <VolumeMeter ref={meter} volume={volume} hasMenuBelow={hasMenuBelow} />
      )}
    </>
  );
}
