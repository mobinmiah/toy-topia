import React, { use, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../contexts/AuthContext";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import Loading from "../../../../zap-shift-client/src/components/Loading/Loading";
import SocialButton from "../../../../zap-shift-client/src/pages/AuthPages/SocialButton/SocialButton";

const Login = () => {
  const { loginUser, loading } = use(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [passType, setPassType] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    loginUser(email, password)
      .then(() => {
        toast("welcome back");
        navigate(`${location.state ? location.state : "/"}`);
      })
      .catch((error) => {
        Swal.fire(error.message);
      });
  };

  // const handleGoogleSignIn = (e) => {
  //   e.preventDefault();
  //   googleSignIn()
  //     .then((result) => {
  //       toast("welcome back", result.user.displayName);
  //       navigate(`${location.state ? location.state : "/"}`);
  //     })
  //     .catch((error) => {
  //       Swal.fire(error.message);
  //     });
  // };

if(loading){
  return <Loading></Loading>
}

  return (
    <div className="bg-base-200 h-screen flex items-center justify-center">
      <title>ToyTopia | Login</title>
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <h2 className="font-bold text-2xl text-center mt-5">Login</h2>
        <form onSubmit={handleLogin} className="card-body">
          <fieldset className="fieldset">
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
              className="absolute bottom-61 right-13 text-xl z-10"
              onClick={() => setPassType(!passType)}
            >
              {passType ? <FaEyeSlash></FaEyeSlash> : <FaEye />}
            </div>
            <div>
              <Link to="/resetpassword" className="link link-hover">
                Forgot password?
              </Link>
            </div>
            <button type="submit" className="btn btn-neutral mt-4">
              Login
            </button>
          </fieldset>
         <SocialButton></SocialButton>
        </form>
        <p className="text-center mb-5">
          Don't have an account ?{" "}
          <Link className="text-primary" to="/auth/register">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
