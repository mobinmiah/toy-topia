import React from "react";

const ReasonCard = ({ item }) => {
  const { icon, title, description } = item;
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-6 flex flex-col items-center">
      <div className="mb-4">{icon}</div>
      <h3 className="text-lg font-semibold mb-2 text-[#D72050]">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
};

export default ReasonCard;
