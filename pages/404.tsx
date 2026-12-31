import Head from "next/head";
import Link from "next/link";
import { ReactElement } from "react";
import { BiConfused } from "react-icons/bi";
import CrtText from "../components/CrtText";
import Layout from "../components/Layout";
import { NextPageWithLayout } from "../types/page";

const NotFound: NextPageWithLayout = () => {
  return (
    <div className="container flex min-h-screen flex-col items-center justify-center text-center font-arcade uppercase">
      <Head>
        <title>Page Not Found | Mete Gültekin</title>
      </Head>
      <h1 className="text-base min-[400px]:text-2xl md:text-5xl">
        <span className="block">
          <CrtText>404</CrtText>
        </span>
        <span className="mt-2 block">
          <CrtText>Page Not Found</CrtText>
        </span>
      </h1>
      <BiConfused
        className="mb-2 mt-5 text-4xl md:text-5xl"
        aria-hidden="true"
      />
      <p className="max-w-2xl text-base leading-normal">
        Looking for a page that doesn&apos;t exist? Let&apos;s get you back on
        track.
      </p>
      <Link href="/" data-text="< RETURN" className="glitch mt-8 text-base">
        <span>{"< RETURN"}</span>
      </Link>
    </div>
  );
};

NotFound.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default NotFound;
