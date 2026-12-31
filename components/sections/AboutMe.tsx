import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function AboutMe() {
  const [height, setHeight] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHeight(ref.current?.clientHeight || 0);
  }, [setHeight]);

  return (
    <div
      ref={ref}
      key={height}
      className="flex px-10 items-center gap-x-5 justify-center"
      style={{ marginTop: `calc(50vh - ((${height}px / 2) + 3rem))` }}
    >
      <Image
        src="/images/me.png"
        alt="me"
        width={0}
        height={0}
        sizes="100vw"
        className="overflow-hidden rounded-full min-w-min w-60 h-60 object-cover object-top opacity-75"
      />
      <div>
        <h2 className="text-xl mb-4">About Me</h2>
        <p className="text-xs">
          Hey there! I’m a software developer who loves building fast, sleek,
          and intuitive applications. Whether it’s crafting dynamic UIs with
          React and Vue, optimizing backend systems with .NET and Express.js, or
          fine-tuning mobile apps with React Native—I thrive on solving complex
          problems and creating smooth digital experiences.
        </p>
        <p className="text-xs mt-2">
          When I’m not coding, you’ll probably find me lifting weights, jamming
          on my guitar, or digging through vinyl records for the perfect sound.
          I have a soft spot for retro aesthetics, cyberpunk vibes, and anything
          that feels like it belongs in an ‘80s sci-fi movie. Always open to
          cool projects and new collaborations—let’s make something awesome!
        </p>
      </div>
    </div>
  );
}
