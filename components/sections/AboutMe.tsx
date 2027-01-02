import Image from "next/image";
import portrait from "../../public/images/me.jpg";
import CrtText from "../CrtText";
import Name from "../Name";

export default function AboutMe() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="flex min-h-screen flex-col items-center justify-center gap-10 pb-12 pt-24 lg:flex-row lg:gap-14"
    >
      <Image
        src={portrait}
        alt="Photo of Mete from behind in pink and blue light, wearing a quilted jacket with a gold scorpion on the back"
        sizes="(min-width: 768px) 20rem, 14rem"
        placeholder="blur"
        preload
        className="portrait h-56 w-56 shrink-0 rounded-full md:h-80 md:w-80"
      />
      <div>
        <div className="text-center lg:text-left">
          <Name className="text-[10.5vw] sm:text-6xl" />
          <p className="mt-2 text-neon-ice">Full stack and mobile developer</p>
        </div>

        <div className="cut-panel mt-6 p-6">
          <h2
            id="about-title"
            className="mb-4 font-arcade text-base uppercase md:text-2xl"
          >
            <CrtText>About Me</CrtText>
          </h2>
          <p>
            I&apos;m a full stack and mobile developer based in Istanbul with
            five years of professional experience. I build React Native apps and
            enterprise dashboards, and I have written ArkTS for HarmonyOS. At
            Lemoon Creative I led a small team on the official Land Rover app
            for Turkey. Now I&apos;m rewriting a workforce management app on my
            own. I&apos;m studying Japanese and want to work in Tokyo.
          </p>
          <p className="mt-4">
            Outside work I play guitar, go to the gym, collect vinyl, and play
            video games and trading card games. I&apos;m also making a 2D
            roguelite in Unity with friends.
          </p>
          <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6">
            <dt className="text-neon-gold">Education</dt>
            <dd>BSc Computer Engineering, Haliç University</dd>
            <dt className="text-neon-gold">Certificate</dt>
            <dd>
              <a
                href="https://www.coursera.org/account/accomplishments/verify/7LFSM5HF6YZU"
                className="underline underline-offset-4 hover:text-neon-ice"
              >
                Introduction to C# Programming and Unity
              </a>{" "}
              (Coursera, January 2022)
            </dd>
            <dt className="text-neon-gold">Turkish</dt>
            <dd>Native</dd>
            <dt className="text-neon-gold">English</dt>
            <dd>C1 (TOEFL iBT 100/120, March 2026)</dd>
            <dt className="text-neon-gold">Japanese</dt>
            <dd>Intermediate, studying for JLPT N3</dd>
          </dl>
        </div>
      </div>
    </section>
  );
}
