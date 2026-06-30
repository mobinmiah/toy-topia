import React, { use, useEffect, useState } from "react";
import { AuthContext } from "../../contexts/AuthContext";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import NavBar from "../../components/NavBar/NavBar";
import Footer from "../../components/Footer/Footer";

const ResetPassword = () => {
  const { passwordResetEmail } = use(AuthContext);
  const [email, setEamil] = useState("");

  useEffect(() => {
    const storedEamil = localStorage.getItem("user");
    const parsedEmail = JSON.parse(storedEamil);
    setEamil(parsedEmail);
  }, [email, setEamil]);

  const handleResetPassword = (e) => {
    e.preventDefault();

    passwordResetEmail(email)
      .then(() => {
        toast("Email sent to you");
        window.open("https://mail.google.com/", "_balnk");
      })
      .catch((error) => {
        Swal.fire(error.message);
      });
  };
  return (
    <div className="w-10/12 mx-auto h-screen">
      <title>ToyTopia | Reset Password</title>
      <div>
        <NavBar></NavBar>
      </div>
      <div className="bg-base-200 h-9/12 flex items-center justify-center">
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <h2 className="font-bold text-2xl text-center mt-5">
            Forgoten Password
          </h2>
          <form onSubmit={handleResetPassword} className="card-body">
            <fieldset className="fieldset flex flex-col items-center justify-center">
              <label className="label">Email</label>
              <input
                name="email"
                type="email"
                className="input w-full"
                value={email}
                onChange={(e) => setEamil(e.target.value)}
              />

              <button type="submit" className="btn btn-neutral mt-4">
                Get Password Reset Email
              </button>
            </fieldset>
          </form>
        </div>
      </div>
      <div>
        <Footer></Footer>
      </div>
    </div>
  );
};

export default ResetPassword;
