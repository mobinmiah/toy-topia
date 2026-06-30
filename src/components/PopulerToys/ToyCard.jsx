import React from "react";
import { FaStar } from "react-icons/fa";
import { Link } from "react-router";

const ToyCard = ({ toy }) => {
  const { toyName, price, rating, availableQuantity, pictureURL, toyId } = toy;
  return (
    <div className="card bg-base-100 shadow-xs border border-base-100">
      <div className="px-4 pt-4">
        <img
          src={pictureURL}
          alt={toyName}
          className="rounded-xl w-full h-48 object-cover"
        />
      </div>

      <div className="card-body ">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="card-title text-lg font-semibold text-gray-800">
              {toyName}
            </h2>
          </div>
          <div>
            <p className="text-lg font-bold text-[#D72050]">${price}</p>
          </div>
        </div>

        <div className="flex items-center justify-between w-full mt-2">
          <p className="text-sm text-gray-500">
            Available: {availableQuantity}
          </p>
          <div className="flex items-center text-yellow-500 gap-1">
            <FaStar /> <span className="text-gray-700">{rating}</span>
          </div>
        </div>

        <div className="card-actions mt-4 w-full">
          <Link
            to={`/toydetails/${toyId}`}
            className="btn bg-secondary hover:bg-[#b51942] text-white w-full"
          >
            View More
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ToyCard;
