import React, { use } from "react";
import { AuthContext } from "../../contexts/AuthContext";
import NavBar from "../../components/NavBar/NavBar";
import Footer from "../../components/Footer/Footer";
import Swal from "sweetalert2";
import { toast } from "react-toastify";

const MyProfile = () => {
  const { user, updateUser, setLoading } = use(AuthContext);
  const name = user?.displayName || user?.providerData?.[0]?.displayName;
  const email = user?.email || user?.providerData?.[0]?.email;
  const photo = user?.photoURL || user?.providerData?.[0]?.photoURL;

  const handleEdit = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const photo = e.target.photo.value;

    updateUser(name, photo)
      .then(() => {
        toast("You Profile is Updated 🥰");
        setLoading(false);
      })
      .catch((error) => {
        Swal.fire(error.message);
      });
  };

  return (
    <div className="max-w-11/12 md:max-w-10/12 mx-auto">
      <title>ToyTopia | Prifile</title>

      <header className="mb-5">
        <NavBar></NavBar>
      </header>
      <main className=" bg-base-200">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-5 px-2 md:p-20">
          <img className="w-2xs rounded-2xl" src={photo} alt="" />
          <div className="space-y-4 w-full lg:w-[50%] border border-gray-400 rounded-2xl p-2">
            <h3 className="font-medium md:font-bold md:text-2xl">
              Name : {name}
            </h3>
            <p className="font-medium md:font-bold md:text-2xl">
              Email : {email}
            </p>
            <p className="font-medium md:font-bold md:text-2xl overflow-auto">
              PhotoURL : {photo}
            </p>
          </div>
          <div className="lg:hidden border border-base-300 w-full"></div>
          <div className="bg-base-200 md:flex items-center justify-center">
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-xl md:shadow-2xl">
              <h2 className="font-bold text-xl md:text-2xl text-center mt-5">
                Edit Profile
              </h2>
              <form onSubmit={handleEdit} className="card-body">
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

                  <button type="submit" className="btn btn-neutral mt-4">
                    Edit
                  </button>
                </fieldset>
              </form>
            </div>
          </div>
        </div>
      </main>
      <div className="mt-5">
        <Footer></Footer>
      </div>
    </div>
  );
};

export default MyProfile;
