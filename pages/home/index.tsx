import Head from "next/head";
import { ReactElement } from "react";
import Layout from "../../components/Layout";
import AboutMe from "../../components/sections/AboutMe";
import Contact from "../../components/sections/Contact";
import Experiences from "../../components/sections/Experiences";
import Projects from "../../components/sections/Projects";
import Skills from "../../components/sections/Skills";
import { sections } from "../../options/sections";
import { NextPageWithLayout } from "../../types/page";

const Home: NextPageWithLayout = () => {
  return (
    <div className="container max-w-6xl pb-24">
      <Head>
        <title>Portfolio | Mete Gültekin</title>
      </Head>
      <AboutMe />
      <Experiences />
      <Projects />
      <Skills />
      <Contact />
    </div>
  );
};

Home.getLayout = function getLayout(page: ReactElement) {
  return <Layout sections={sections}>{page}</Layout>;
};

export default Home;
