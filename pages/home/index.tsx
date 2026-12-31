import { ReactElement } from "react";
import Layout from "../../components/Layout";
import { NextPageWithLayout } from "../../types/page";
import AboutMe from "../../components/sections/AboutMe";
import Experiences from "../../components/sections/Experiences";

const Home: NextPageWithLayout = () => {
  return (
    <div>
      <AboutMe />
      <Experiences />
    </div>
  );
};

Home.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default Home;
