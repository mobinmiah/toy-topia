import React from "react";

const Loading = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
      <span className="loading loading-spinner loading-lg text-[#D72050]"></span>
      <p className="text-[#D72050] font-medium animate-pulse">Loading...</p>
    </div>
  );
};

export default Loading;
