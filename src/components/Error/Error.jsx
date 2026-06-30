import React from "react";
import { Link } from "react-router";

const Error = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-base-200 px-4 text-center">
      <h1 className="text-error text-8xl font-extrabold mb-6">404</h1>
      <h2 className="text-3xl md:text-4xl font-semibold text-error mb-4">
        Page Not Found
      </h2>
      <p className="text-error mb-6 max-w-md">
        The page you are looking for might have been removed, had its name
        changed, or is temporarily unavailable.
      </p>
      <Link
        to="/"
        className="px-6 py-3 bg-error font-semibold rounded-lg"
      >
        Go Back Home
      </Link>
      
    </div>
  );
};

export default Error;
