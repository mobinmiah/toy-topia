import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import NavBar from "../../components/NavBar/NavBar";
import Footer from "../../components/Footer/Footer";
import ToyDetailsCard from "../ToyDetailsCard/ToyDetailsCard";

const ToyDetails = () => {
  const data = useLoaderData();
  const { id } = useParams();
  const [toy, setToy] = useState({});

  useEffect(() => {
    const toyDetails = data.find((eachToy) => eachToy.toyId == id);
    setToy(toyDetails);
  }, [data, id]);
  // console.log(toy);
  return (
    <div className="bg-base-200">
      <title>ToyTopia | Toy Details</title>
      <div className="w-11/12 m:w-10/12 mx-auto">
        <header>
          <NavBar></NavBar>
        </header>
        <main className="my-5">
          <ToyDetailsCard key={toy.toyId} toy={toy}></ToyDetailsCard>
        </main>
        <div>
          <Footer></Footer>
        </div>
      </div>
    </div>
  );
};

export default ToyDetails;
