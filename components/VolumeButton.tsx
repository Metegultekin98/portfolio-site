import { useEffect, useRef, useState } from "react";

interface VolumeButtonProps {
  label: string;
  sign: string;
  onPress: () => void;
}

export default function VolumeButton({
  label,
  sign,
  onPress,
}: VolumeButtonProps) {
  const [isHeld, setIsHeld] = useState(false);
  const hasRepeated = useRef(false);

  useEffect(() => {
    if (!isHeld) return;

    const timer = setTimeout(() => {
      hasRepeated.current = true;
      onPress();
    }, 200);

    return () => clearTimeout(timer);
  });

  function handleClick() {
    if (!hasRepeated.current) {
      onPress();
    }

    hasRepeated.current = false;
  }

  return (
    <button
      type="button"
      aria-label={label}
      onPointerDown={({ button }) => setIsHeld(button === 0)}
      onPointerUp={() => setIsHeld(false)}
      onPointerLeave={() => setIsHeld(false)}
      onClick={handleClick}
      className="w-9 shrink-0 touch-manipulation select-none font-osd text-2xl hover:text-neon-green"
    >
      {sign}
    </button>
  );
}
