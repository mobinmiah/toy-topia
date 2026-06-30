import React, { use, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../contexts/AuthContext";
import Swal from "sweetalert2";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Register = () => {
  const { createUser, googleSignIn, updateUser } = use(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [passType, setPassType] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const photo = e.target.photo.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    const passLow = /[a-z]/;
    const passUp = /[A-Z]/;

    if (password < 6) {
      setError("Password should be at least 6 charecters");
      Swal.fire(error);
      return;
    }
    if (!passLow.test(password)) {
      setError("Password should contain at least one lowercase charecter");
      Swal.fire(error);
      return;
    }
    if (!passUp.test(password)) {
      setError("Password should contain at least one uppercase charecter");
      Swal.fire(error);
      return;
    }

    createUser(email, password)
      .then(() => {
        updateUser(name, photo);
        navigate(location.state ? location.state : "/");
        toast("Welcome to ToyTopia");
      })
      .catch((error) => {
        setError(error);
        Swal.fire(error.message);
      });
    localStorage.setItem("userEmail", JSON.stringify(email));
  };
  const handleGoogleSignIn = (e) => {
    e.preventDefault();
    googleSignIn()
      .then((result) => {
        toast(
          "Welcome to ToyTopia",
          result?.user?.displayName ||
            result?.user?.providerData[0]?.displayName
        );
        navigate(`${location.state ? location.state : "/"}`);
      })
      .catch((error) => {
        Swal.fire(error);
      });
  };
  return (
    <div className="bg-base-200 h-screen flex items-center justify-center">
      <title>ToyTopia | Registration</title>
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <h2 className="font-bold text-2xl text-center mt-5">Register Now</h2>
        <form onSubmit={handleRegister} className="card-body mb-0">
          <fieldset className="fieldset">
            <label className="label">Name</label>
            <input
              name="name"
              type="text"
              className="input"
              placeholder="Name"
            />
            <label className="label">PhotoURL</label>
            <input
              name="photo"
              type="text"
              className="input"
              placeholder="PhotoURL"
            />
            <label className="label">Email</label>
            <input
              name="email"
              type="email"
              className="input"
              placeholder="Email"
            />
            <label className="label">Password</label>
            <input
              name="password"
              type={passType ? "text" : "password"}
              className="input"
              placeholder="Password"
            />
            <div
              className="absolute bottom-56 right-13 text-xl z-10"
              onClick={() => setPassType(!passType)}
            >
              {passType ? <FaEyeSlash></FaEyeSlash> : <FaEye />}
            </div>

            <button type="submit" className="btn btn-neutral mt-4">
              Register
            </button>
          </fieldset>
          <p className="text-center font-medium">or</p>
          <button
            onClick={handleGoogleSignIn}
            className="btn bg-white text-black border-[#e5e5e5]"
          >
            <svg
              aria-label="Google logo"
              width="16"
              height="16"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 512 512"
            >
              <g>
                <path d="m0 0H512V512H0" fill="#fff"></path>
                <path
                  fill="#34a853"
                  d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                ></path>
                <path
                  fill="#4285f4"
                  d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                ></path>
                <path
                  fill="#fbbc02"
                  d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                ></path>
                <path
                  fill="#ea4335"
                  d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                ></path>
              </g>
            </svg>
            SignUp with Google
          </button>
        </form>
        <p className="text-center mb-5">
          Already have an account ?{" "}
          <Link className="text-primary" to="/auth/login">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
