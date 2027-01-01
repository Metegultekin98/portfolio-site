import "../public/static/styles/globals.css";
import "../public/static/styles/layout_bg.css";
import "../public/static/styles/Modal.css";
import { Analytics } from "@vercel/analytics/next";
import type { AppProps } from "next/app";
import { fontVariables } from "../options/fonts";
import { NextPageWithLayout } from "../types/page";

type AppPropsWithLayout = AppProps & {
  Component: NextPageWithLayout;
};

function MyApp({ Component, pageProps }: AppPropsWithLayout) {
  const getLayout = Component.getLayout ?? ((page) => page);

  return (
    <div className={`${fontVariables} font-terminal`}>
      {getLayout(<Component {...pageProps} />)}
      <Analytics />
    </div>
  );
}

export default MyApp;
