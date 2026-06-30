import React, { use } from "react";
import { Link, NavLink } from "react-router";
import userImg from "../../assets/usrIcon.svg";
import { AuthContext } from "../../contexts/AuthContext";

const NavBar = () => {
  const { user, logoutUser } = use(AuthContext);

  const handleLogout = () => {
    logoutUser();
  };
  const links = (
    <>
      <li className="border border-base-300 rounded-[5px] font-semibold ml-2">
        <NavLink to="/">Home</NavLink>
      </li>
      <li className="border border-base-300 rounded-[5px] font-semibold ml-2">
        <Link to="/">About</Link>
      </li>
      <li className="border border-base-300 rounded-[5px] font-semibold ml-2">
        <Link to="/">Contact</Link>
      </li>
     
      <li className="border border-base-300 rounded-[5px] font-semibold ml-2">
        <NavLink to="/profile">My Profile</NavLink>
      </li>
    </>
  );
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <Link
          to="/"
          className="btn btn-ghost font-black text-xl md:text-2xl text-primary hover:text-primary-hover"
        >
          <span className="text-secondary">Toy</span>
          <span className="text-primary">Topia</span>
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>
      <div className="navbar-end">
        <div className="flex items-center gap-2">
          <div>
            <Link
              className={`flex justify-center items-center border ${
                user ? "border-primary" : "border-secondary"
              } rounded-full w-10 h-10`}
              to="/profile"
            >
             
              {user ? (
                <img
                  className=" object-cover m-1 rounded-full"
                  src={user?.photoURL || user?.providerData[0]?.photoURL}
                  alt={user.displayName}
                  title={user.displayName}
                />
              ) : (
                <img
                  className="w-full object-cover m-1"
                  src={userImg}
                  alt="user avatar"
                  title="user avatar"
                />
              )}
            </Link>
          </div>

          {user ? (
            <button
              onClick={handleLogout}
              className="btn text-secondary md:text-xl font-semibold border border-secondary"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/auth/login"
              className="btn text-primary md:text-xl font-semibold border border-primary"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default NavBar;
