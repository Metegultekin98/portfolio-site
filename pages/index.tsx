import Link from "next/link";
import { ReactElement } from "react";
import Layout from "../components/Layout";
import Name from "../components/Name";
import SiteHead from "../components/SiteHead";
import styles from "../public/static/styles/Landing.module.css";
import { NextPageWithLayout } from "../types/page";

const Landing: NextPageWithLayout = () => {
  return (
    <div className={`${styles.landing} text-center`}>
      <SiteHead
        title="Mete Gültekin | Full Stack and Mobile Developer"
        description="Mete Gültekin is a full stack and mobile developer in Istanbul, open to relocating to Tokyo. He builds React Native apps and enterprise dashboards."
        path="/"
      />
      <Name className={styles.name} />
      <div className="flex flex-col items-center">
        <p className="mt-3 md:mt-5 md:text-3xl">
          Full stack and mobile developer
        </p>
        <p className="mt-6 font-arcade text-base uppercase leading-relaxed sm:text-2xl sm:leading-relaxed md:mt-8 md:text-[2rem] md:leading-relaxed">
          <span className={`${styles.landingTextOne} mr-4 sm:mr-8 md:mr-20`}>
            A Developer That
          </span>
          <span className={`${styles.landingTextTwo} ml-4 sm:ml-8 md:ml-20`}>
            Gets The Job Done
          </span>
        </p>
        <Link
          href="/home"
          className={`${styles.neonBtn} neon-button mt-8 px-4 py-2 text-xl md:mt-10 md:px-6 md:py-4 md:text-3xl`}
        >
          MEET HIM
        </Link>
      </div>
    </div>
  );
};

Landing.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default Landing;
