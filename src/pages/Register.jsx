import React, { useState } from "react";
import { FaEye, FaEyeSlash, FaGoogle } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router";
import useAuth from "../hooks/useAuth";
import { toast } from "react-toastify";
import useTitle from "../hooks/useTitle";

const Register = () => {
  useTitle("Register");
  const [showPassword, setShowPassword] = useState(false);
  const { createUser, googleSignIn, setUser, setLoading } = useAuth();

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

    // --- Password Validation ---
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters long");
      return;
    } else if (!/[A-Z]/.test(password)) {
      toast.error("Password must contain at least one uppercase letter");
      return;
    } else if (!/[a-z]/.test(password)) {
      toast.error("Password must contain at least one lowercase letter");
      return;
    } else if (!/[0-9]/.test(password)) {
      toast.error("Password must contain at least one number");
      return;
    } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      toast.error("Password must include at least one special character");
      return;
    }

    // --- Create User with Firebase ---
    setLoading(true);
    createUser(email, password, name, photoURL)
      .then((updatedUser) => {
        toast.success(
          `Welcome, ${updatedUser.displayName}! Account created successfully`
        );
        navigate(from, { replace: true });
      })
      .catch(() => {
        toast.error(
          "Failed to create account. Please check your details and try again."
        );
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleGoogleSignIn = () => {
    setLoading(true);
    googleSignIn()
      .then((result) => {
        setUser(result.user);
        toast.success(
          `Welcome, ${result.user.displayName}! Signed in successfully`
        );
        navigate(from, { replace: true });
      })
      .catch(() => {
        toast.error("Could not sign up with Google. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="my-16 container mx-auto p-5">
      <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-700 mb-10">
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
                {showPassword ? <FaEye /> : <FaEyeSlash />}
              </span>
            </div>
            <div className="form-control mt-6">
              <button className="btn btn-gradient text-white w-full hover:scale-105 transition-transform duration-200">
                Register
              </button>
            </div>
            <p className="text-center mt-4">
              Already have an account?{" "}
              <Link to="/login" className="link text-orange-500">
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
