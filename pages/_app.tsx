import { AppProps } from "next/app";
import "styles/globals.scss";
import { ToastContainer, Flip } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Layout from "components/Layout/Layout";
import Container from "components/Container";
import { Provider } from "react-redux";
import { store } from "redux/store/store";
import Head from "next/head";
import { appWithTranslation } from "next-i18next";
import { GoToTopButton } from "components/GoToTopBtn/GoToTopBtn";

const App = ({ Component, pageProps }: AppProps) => (
  <Provider store={store}>
    <Head>
      <link
        rel="apple-touch-icon"
        sizes="180x180"
        href="/favicon/apple-touch-icon.png"
      />
      <link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href="/favicon/favicon-32x32.png"
      />
      <link
        rel="icon"
        type="image/png"
        sizes="16x16"
        href="/favicon/favicon-16x16.png"
      />
      <link rel="manifest" href="/site.webmanifest" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
    </Head>
    <ToastContainer
      position="top-center"
      theme="light"
      autoClose={5000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick
      rtl={false}
      transition={Flip}
      pauseOnFocusLoss
      draggable
      pauseOnHover
    />
    <Layout>
      <main>
        {/* <Container> */}
        <Component {...pageProps} />
        <GoToTopButton />
        {/* </Container> */}
      </main>
    </Layout>
  </Provider>
);

export default appWithTranslation(App);
