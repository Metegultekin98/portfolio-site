import Link from "next/link";
import { ReactElement } from "react";
import Layout from "../components/Layout";
import styles from "../public/static/styles/Landing.module.css";
import { NextPageWithLayout } from "../types/page";
import { MdOutlineKeyboardReturn } from "react-icons/md";
import { useRouter } from "next/router";
import { BiConfused } from "react-icons/bi";

function BiSolidConfused() {
  return null;
}

const NotFound: NextPageWithLayout = () => {
  const router = useRouter();
  return (
    <div
      className={`${styles.landingPage} absolute left-2/4 top-2/4 -translate-y-2/4 -translate-x-2/4 text-xl md:text-5xl text-center overflow-hidden h-full flex-col flex justify-center`}
    >
      <div className="">
        <p
        // className={`${styles.landingTextOne} overflow-hidden whitespace-nowrap m-auto`}
        >
          404
        </p>
      </div>
      <div className="mt-2">
        <p
        // className={`${styles.landingTextTwo} overflow-hidden whitespace-nowrap m-auto`}
        >
          Page Not Found
        </p>
      </div>
      <BiConfused className="mt-5 mb-2 mx-auto" />
      <div className="text-xl glitch">
        <p
        // className={`${styles.landingTextTwo} overflow-hidden whitespace-nowrap m-auto`}
        >
          {
            "Looking for a page that doesn't exist? Let's get you back on track."
          }
        </p>
      </div>

      <div
        onClick={() => router.back()}
        className="mx-auto mt-8 flex items-center text-xl cursor-pointer hero-container"
      >
        <h2
          data-text="< RETURN"
          onPointerEnter={(e) => {
            e.currentTarget.classList.add("glitch");
            e.currentTarget.classList.add("layers");
          }}
          onPointerLeave={(e) => {
            e.currentTarget.classList.remove("glitch");
            e.currentTarget.classList.remove("layers");
          }}
        >
          <span>{"< RETURN"}</span>
        </h2>
      </div>
      {/*<MdOutlineKeyboardReturn className="ml-1" />*/}
      {/*<div*/}
      {/*    className={`${styles.neonSign} text-base md:text-3xl mt-12 md:mt-20 flex justify-center `}*/}
      {/*>*/}
      {/*    <Link href="/home">*/}
      {/*        <div className={`${styles.neonBtn} relative p-2 md:p-5 cursor-pointer rounded-lg`}>*/}
      {/*            <span>MEET HIM</span>*/}
      {/*        </div>*/}
      {/*    </Link>*/}
      {/*</div>*/}
    </div>
  );
};

NotFound.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default NotFound;
