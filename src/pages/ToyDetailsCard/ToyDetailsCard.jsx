import React from "react";
import { Link } from "react-router";
import { toast } from "react-toastify";

const ToyDetailsCard = ({ toy }) => {
  const {
    pictureURL,
    toyName,
    description,
    price,
    rating,
    sellerName,
    sellerEmail,
    availableQuantity,
    subCategory,
  } = toy;
  return (
    <div className="flex flex-col lg:flex-row justify-between items-center">
      <div className=" bg-base-100 shadow-lg rounded-lg overflow-hidden w-full h-full p-5 flex flex-col lg:flex-row justify-between items-center mb-5">
        <img
          className="w-56 h-56 object-cover border border-secondary rounded-xl"
          src={pictureURL}
          alt={toyName}
        />
        <div className="p-5">
          <h2 className="text-xl font-bold text-gray-800">{toyName}</h2>
          <p className="text-gray-600 mt-1">{description}</p>
          <div className="mt-3 flex justify-between items-center">
            <span className="text-lg font-semibold text-secondary">
              ${price}
            </span>
            <span className="text-sm text-gray-500">{rating} ⭐</span>
          </div>
          <div className="flex flex-col md:flex-row justify-between md:items-center">
            <div className="mt-2 text-sm text-gray-500">
              <p>Seller: {sellerName}</p>
              <p>Email: {sellerEmail}</p>
              <p>Available: {availableQuantity}</p>
              <p>Category: {subCategory}</p>
            </div>
            <Link
              to="/"
              className="mt-4 w-fit bg-secondary text-white py-2 px-4 rounded hover:bg-[#b71745]"
            >
              Go Back
            </Link>
          </div>
        </div>
      </div>
      <div className="bg-base-200 flex items-center justify-center w-full">
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <h2 className="font-bold text-2xl text-center mt-5">Try The Toy</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault(), toast("Thank You For Trying");
            }}
            className="card-body"
          >
            <fieldset className="fieldset">
              <label className="label">Name</label>
              <input
                name="name"
                type="text"
                className="input"
                placeholder="Name"
                required
              />
              <label className="label">Email</label>
              <input
                name="email"
                type="email"
                className="input"
                placeholder="Email"
                required
              />

              <button
                type="submit"
                className="btn btn-neutral bg-secondary mt-4"
              >
                Try Now
              </button>
            </fieldset>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ToyDetailsCard;
