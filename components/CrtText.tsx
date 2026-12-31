interface CrtTextProps {
  children: string;
}

export default function CrtText({ children }: CrtTextProps) {
  return (
    <span className="crt-text" data-text={children}>
      {children}
    </span>
  );
}
