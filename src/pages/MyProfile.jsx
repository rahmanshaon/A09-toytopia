import React from "react";
import { toast } from "react-toastify";
import useAuth from "../hooks/useAuth";

const MyProfile = () => {
  const { user, updateUser} = useAuth();
  console.log("MyProfile: Current user data:", user);

  const handleUpdateProfile = (event) => {
    event.preventDefault();
    const form = event.target;
    const name = form.name.value;
    const photoURL = form.photoURL.value;

    console.log("Updating profile with:", { name, photoURL });

    updateUser(name, photoURL)
      .then(() => {
        console.log("Profile update successful on Firebase!");
        toast.success("Profile updated successfully!");
      })
      .catch((error) => {
        console.error("Profile update error:", error);
        toast.error(error.message);
      });
  };
  return (
    <div className="my-16 container mx-auto p-4 md:p-8">
      <h1 className="text-3xl font-semibold text-center mb-10">My Profile</h1>
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* User Information */}
        <div
          data-aos="fade-right"
          className="flex flex-col items-center p-6 bg-base-200 rounded-lg shadow-lg"
        >
          <div className="avatar mb-4">
            <div className="w-32 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
              {/* Display user photo or a placeholder */}
              <img
                src={
                  user?.photoURL
                    ? user.photoURL
                    : "https://i.ibb.co.com/zWY7nWbW/user.png"
                }
                alt="User Profile"
              />
            </div>
          </div>
          <h2 className="text-2xl font-semibold">
            {user?.displayName || "No Name Set"}
          </h2>
          <p className="text-gray-500 mt-2">{user?.email}</p>
        </div>

        {/* Update Profile Form */}
        <div
          data-aos="fade-left"
          className="p-6 bg-base-100 rounded-lg shadow-lg"
        >
          <h3 className="text-2xl text-center font-bold mb-6">
            Update Your Information
          </h3>
          <form onSubmit={handleUpdateProfile}>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Your Name</span>
              </label>
              <input
                type="text"
                name="name"
                defaultValue={user?.displayName}
                className="input input-bordered w-full"
                required
              />
            </div>
            <div className="form-control mt-4">
              <label className="label">
                <span className="label-text">Photo URL</span>
              </label>
              <input
                type="text"
                name="photoURL"
                defaultValue={user?.photoURL}
                className="input input-bordered w-full"
                required
              />
            </div>
            <div className="form-control mt-6">
              <button className="btn btn-gradient w-full">Save Changes</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
