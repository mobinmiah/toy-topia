import React from "react";
import { FaStar } from "react-icons/fa";
import ToyCard from "./ToyCard";

const PopulerToys = ({ populerData }) => {
  return (
    <div className="mt-5">
      <h2 className="font-bold text-2xl md:text-3xl text-center py-5">
        Populer Toys
      </h2>
      <div className="md:grid grid-cols-2 lg:grid-cols-3 gap-5">
        {populerData.map((toy) => (
          <ToyCard key={toy.toyId} toy={toy}></ToyCard>
        ))}
      </div>
    </div>
  );
};

export default PopulerToys;
