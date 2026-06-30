import React from 'react';
import banner from "../../assets/banner.png";


const Banner = () => {
    return (
      <div className=" flex justify-between items-center bg-base-200 px-10 rounded-xl">
        <div className="space-y-6">
          <h1 className="font-black text-4xl text-primary">Discover Joy in Every Toy!</h1>
          <p className="font-medium text-xl text-accent">
            Welcome, your neighborhood’s happiest toy store! Explore colorful
            collections, fun games, and creative playthings from local sellers
            who make childhood magical.
          </p>
        </div>
        <div>
          <img src={banner} alt="" />
        </div>
      </div>
    );
};

export default Banner;