import React from "react";
import ArrivalCard from "./ArivalCard";

const NewArival = ({ araivalData }) => {
  return (
    <div>
      <h2 className="font-bold text-2xl md:text-3xl text-center text-inverse py-5">
        New Arivals
      </h2>
      <div className="bg-base-100 shadow-xl  border border-base-100 rounded-2xl p-5  gap-3 grid md:grid-cols-2 lg:grid-cols-1">
        {araivalData.map((toy) => (
          <ArrivalCard key={toy.toyId} toy={toy}></ArrivalCard>
        ))}
      </div>
    </div>
  );
};

export default NewArival;
