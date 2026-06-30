import React from "react";
import NavBar from "../../components/NavBar/NavBar";
import { Outlet } from "react-router";
import Footer from "../../components/Footer/Footer";

const AuthLayout = () => {
  return (
    <div className="max-w-11/12 md:max-w-10/12 mx-auto">
      <title>ToyTopia | Authentication</title>
      <header>
        <NavBar></NavBar>
      </header>
      <main>
        <Outlet></Outlet>
      </main>
      <div>
        <Footer></Footer>
      </div>
    </div>
  );
};

export default AuthLayout;
