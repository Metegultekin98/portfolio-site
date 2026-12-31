interface NameProps {
  className?: string;
}

export default function Name({ className = "" }: NameProps) {
  return (
    <h1
      className={`title-shadow whitespace-nowrap font-outrun ${className}`}
      lang="tr"
    >
      Mete <span className="lowercase">G</span>ü
      <span className="uppercase">l</span>tekin
    </h1>
  );
}
