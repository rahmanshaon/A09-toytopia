import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router";
import useAuth from "../hooks/useAuth";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { createUser, updateUserProfile } = useAuth();

  const handleRegister = (event) => {
    event.preventDefault();
    const form = event.target;
    const name = form.name.value;
    const photoURL = form.photoURL.value;
    const email = form.email.value;
    const password = form.password.value;

    console.log("Registering with:", { name, photoURL, email, password });

    // --- Password Validation ---
    if (password.length < 6) {
      console.error("Password is less than 6 characters");
      return;
    } else if (!/[A-Z]/.test(password)) {
      console.error("Password doesn't have an uppercase letter");
      return;
    } else if (!/[a-z]/.test(password)) {
      console.error("Password doesn't have a lowercase letter");
      return;
    }

    // --- Create User with Firebase ---
    createUser(email, password)
      .then((result) => {
        console.log("Firebase user creation result:", result);
        // Update profile with name and photoURL
        updateUserProfile(name, photoURL)
          .then(() => {
            console.log("Profile updated successfully!");
          })
          .catch((error) => {
            console.error("Profile update error:", error);
          });
      })
      .catch((error) => {
        console.error("User creation error:", error);
      });
  };

  return (
    <div>
      <title>ToyTopia - Register</title>
      <h1 className="text-3xl text-center font-semibold my-5">
        Register your account
      </h1>

      <div className="hero">
        <div className="card shrink-0 w-full max-w-sm shadow-lg bg-base-100">
          <form onSubmit={handleRegister} className="card-body">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Name</span>
              </label>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                className="input input-bordered w-full"
                required
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Photo URL</span>
              </label>
              <input
                type="text"
                name="photoURL"
                placeholder="Photo URL"
                className="input input-bordered w-full"
                required
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                name="email"
                placeholder="email"
                className="input input-bordered w-full"
                required
              />
            </div>
            <div className="form-control relative">
              <label className="label">
                <span className="label-text">Password</span>
              </label>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="password"
                className="input input-bordered w-full"
                required
              />
              <span
                className="absolute right-[20px] top-[36px] cursor-pointer z-50"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
            <div className="form-control mt-6">
              <button className="btn btn-gradient text-white w-full hover:scale-105 transition-transform duration-200">
                Register
              </button>
            </div>
            <p className="text-center mt-4">
              Already have an account?{" "}
              <Link to="/login" className="link link-primary">
                Login
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
