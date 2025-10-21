import React, { useState } from "react";
import { FaEye, FaEyeSlash, FaGoogle } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router";
import useAuth from "../hooks/useAuth";
import { toast } from "react-toastify";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { createUser, updateUserProfile, googleSignIn } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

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
      toast.error("Password is less than 6 characters");
      return;
    } else if (!/[A-Z]/.test(password)) {
      toast.error("Password doesn't have an uppercase letter");
      return;
    } else if (!/[a-z]/.test(password)) {
      toast.error("Password doesn't have a lowercase letter");
      return;
    }

    // --- Create User with Firebase ---
    createUser(email, password)
      .then((result) => {
        // console.log("Firebase user creation result:", result);
        // Update profile with name and photoURL
        updateUserProfile(name, photoURL)
          .then(() => {
            toast.success("Account created successfully!");
            navigate(from, { replace: true });
          })
          .catch((error) => {
            toast.error(error.message);
          });
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  const handleGoogleSignIn = () => {
    googleSignIn()
      .then((result) => {
        console.log("Google Sign-Up successful!", result.user);
        toast.success(`Welcome, ${result.user.displayName}! Account created.`);
        navigate(from, { replace: true });
      })
      .catch((error) => {
        console.error("Google Sign-In Error:", error.code);
        toast.error("Could not sign up with Google. Please try again.");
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

          <div className="divider px-8">OR</div>
          <div className="px-8 pb-8">
            <button
              onClick={handleGoogleSignIn}
              className="btn btn-outline btn-primary w-full"
            >
              <FaGoogle /> Sign up with Google
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
