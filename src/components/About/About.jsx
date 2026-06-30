import React from "react";
import logo from "../../assets/logo.png";

const About = () => {
  return (
    <section className=" py-16 px-6 md:px-12 bg-base-100 rounded-2xl">
     
      <h2 className="font-bold text-3xl text-center py-5">About Us</h2>
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 items-center gap-10">
        <img
          src={logo}
          alt="ToyTopia Logo"
          className="rounded-2xl w-4/5 shadow-md"
        />

        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-secondary">
            Welcome to ToyTopia
          </h2>
          <p className="mb-4 text-base ">
            ToyTopia is a vibrant online marketplace where imagination meets
            playtime! We connect families with local toy sellers, offering a
            wide variety of toys — from building blocks and soft plushies to
            remote control racers and creative sets.
          </p>

          <p className="mb-6 text-base leading-relaxed">
            Our goal is to make every child’s playtime magical while supporting
            small local businesses. Discover toys that inspire learning,
            adventure, and creativity — all in one joyful platform.
          </p>

          <div className="grid  gap-4 mt-6">
            <button className="btn bg-secondary text-white rounded-full px-6">
              Explore Toys
            </button>
            <button className="btn btn-outline border-[#D72050] text-[#D72050] rounded-full px-6">
              Learn More
            </button>
           
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
