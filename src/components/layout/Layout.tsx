import styles from "./Layout.module.css";
import { ViewTransition } from "react";
import { Outlet } from "react-router";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { WIP } from "../layout/WIP";

export function Layout() {
  return (
    <>
      {/* <WIP></WIP> */}
      <div className="container">
        <Header />
        <ViewTransition>
          <main>
            <Outlet />
          </main>
        </ViewTransition>
        <Footer />
      </div>
    </>
  );
}
