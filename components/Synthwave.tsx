interface SynthwaveProps {
  hasHorizon: boolean;
}

export default function Synthwave({ hasHorizon }: SynthwaveProps) {
  return (
    <div
      className={`synthwave ${hasHorizon ? "synthwave-horizon" : ""}`}
      aria-hidden="true"
    >
      <div className="synthwave-sky">
        <div className="synthwave-sun" />
      </div>
      <div className="synthwave-floor">
        <div className="synthwave-effect" />
      </div>
    </div>
  );
}
