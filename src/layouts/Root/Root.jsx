import React from "react";
import NavBar from "../../components/NavBar/NavBar";
import TrendingToys from "../../components/TrendingToys/TrendingToys";
import { Outlet } from "react-router";
import Footer from "../../components/Footer/Footer";
import About from "../../components/About/About";
const Root = () => {
  return (
    <div className=" bg-base-200">
      <title>ToyTopia | Home</title>
      <div className="md:max-w-11/12 lg:max-w-10/12 mx-auto">
        <header className="mb-2 md:mb-5">
          <nav>
            <NavBar></NavBar>
          </nav>
        </header>
        <main>
          <div className="bg-accent rounded-2xl">
            <TrendingToys></TrendingToys>
          </div>
          <section>
            <Outlet></Outlet>
          </section>
          <section>
            <About></About>
          </section>
        </main>
        <div className="mt-5">
          <Footer></Footer>
        </div>
      </div>
    </div>
  );
};

export default Root;
