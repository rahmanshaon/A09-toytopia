import React, { useState } from "react";
import { FaEye, FaEyeSlash, FaGoogle } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router";
import useAuth from "../hooks/useAuth";
import { toast } from "react-toastify";
import useTitle from "../hooks/useTitle";

const Login = () => {
  useTitle("Login");
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const { signIn, googleSignIn, setUser, setLoading } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const handleLogin = (event) => {
    event.preventDefault();
    const form = event.target;
    // const email = form.email.value;
    const password = form.password.value;

    setLoading(true);
    signIn(email, password)
      .then((result) => {
        setUser(result.user);
        toast.success("Login Successful!");
        navigate(from, { replace: true });
      })
      .catch((error) => {
        toast.error(error.message);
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
        toast.success(`Welcome, ${result.user.displayName}!`);
        navigate(from, { replace: true });
      })
      .catch((error) => {
        toast.error("Could not sign in with Google. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="container mx-auto p-5">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-700 my-16 mb-10">
        Login your account
      </h2>

      <div className="hero ">
        <div className="card shrink-0 w-full max-w-sm shadow-lg bg-base-100">
          <form onSubmit={handleLogin} className="card-body">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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

            <label className="label">
              <Link
                to="/forget-password"
                state={{ email: email }}
                className="label-text-alt link link-hover hover:text-orange-400"
              >
                Forgot password?
              </Link>
            </label>

            <div className="form-control mt-6">
              <button className="btn btn-gradient text-white w-full hover:scale-105 transition-transform duration-200">
                Login
              </button>
            </div>
            <p className="text-center mt-4">
              New to ToyTopia?{" "}
              <Link
                to="/register"
                state={location.state}
                className="link text-orange-500"
              >
                Create an account
              </Link>
            </p>
          </form>

          <div className="divider px-8">OR</div>
          <div className="px-8 pb-8">
            <button
              onClick={handleGoogleSignIn}
              className="btn btn-outline btn-primary w-full"
            >
              <FaGoogle /> Sign in with Google
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
