import React from "react";

const ArivalCard = ({ toy }) => {
  const { pictureURL, toyName, price, availableQuantity, sellerName } = toy;
  return (
    <div className="border border-base-300 rounded-2xl p-5">
      <img
        className="border border-base-300 p-4 rounded-2xl"
        src={pictureURL}
        alt={toyName}
      />

      <div className="flex flex-col justify-center items-center snap-y-4">
        <h4 className="card-title font-semibold text-gray-800">{toyName}</h4>
        <h5>By:{sellerName}</h5>
        <div className="flex justify-between items-center gap-20">
          <p className="text-lg font-bold text-[#D72050]">${price}</p>
          <p>Available {availableQuantity}</p>
        </div>
      </div>
    </div>
  );
};

export default ArivalCard;
