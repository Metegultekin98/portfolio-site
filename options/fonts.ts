import { Nunito, Press_Start_2P, VT323 } from "next/font/google";
import localFont from "next/font/local";

const osd = localFont({
  src: "../public/static/fonts/VCR_OSD_MONO_1.001.ttf",
  variable: "--font-osd",
});

const outrun = localFont({
  src: "../public/static/fonts/Outrun_future_Bold.otf",
  variable: "--font-outrun",
});

const arcade = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-arcade",
});

const terminal = VT323({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-terminal",
});

const neon = Nunito({
  subsets: ["latin"],
  variable: "--font-neon",
});

export const fontVariables = [arcade, osd, outrun, terminal, neon]
  .map((font) => font.variable)
  .join(" ");
