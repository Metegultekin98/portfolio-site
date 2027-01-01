import Head from "next/head";
import { ReactElement } from "react";
import Credits from "../../components/Credits";
import Layout from "../../components/Layout";
import SiteHead from "../../components/SiteHead";
import AboutMe from "../../components/sections/AboutMe";
import Contact from "../../components/sections/Contact";
import Experiences from "../../components/sections/Experiences";
import Projects from "../../components/sections/Projects";
import Skills from "../../components/sections/Skills";
import { profile } from "../../options/profile";
import { sections } from "../../options/sections";
import { NextPageWithLayout } from "../../types/page";

const Home: NextPageWithLayout = () => {
  return (
    <div className="container max-w-6xl pb-32 md:pb-24">
      <SiteHead
        title="Portfolio | Mete Gültekin"
        description="The experience and projects of Mete Gültekin, a full stack and mobile developer who works with React Native, React, Next.js and .NET."
        path="/home"
      />
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }}
        />
      </Head>
      <AboutMe />
      <Experiences />
      <Projects />
      <Skills />
      <Contact />
      <Credits />
    </div>
  );
};

Home.getLayout = function getLayout(page: ReactElement) {
  return <Layout sections={sections}>{page}</Layout>;
};

export default Home;
