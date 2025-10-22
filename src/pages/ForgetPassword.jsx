import React, { useEffect, useState } from "react";
import useAuth from "../hooks/useAuth";
import { toast } from "react-toastify";
import { Link, useLocation } from "react-router";
import useTitle from "../hooks/useTitle";

const ForgetPassword = () => {
  useTitle("Reset Password");

  const { resetPassword, setLoading } = useAuth();

  const location = useLocation();

  const [email, setEmail] = useState("");

  useEffect(() => {
    if (location.state?.email) {
      setEmail(location.state.email);
    }
  }, [location.state]);

  const handleResetPassword = (event) => {
    event.preventDefault();
    if (!email) {
      return toast.error("Please enter your email address.");
    }

    setLoading(true);
    resetPassword(email)
      .then(() => {
        toast.success(
          "Password reset email sent! Redirecting to your inbox..."
        );
        setTimeout(() => {
          window.open("https://mail.google.com/", "_blank");
        }, 3000);
      })
      .catch((error) => {
        toast.error(error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="container mx-auto p-5">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-700 my-10">
        Reset Your Password
      </h2>
      <div className="hero">
        <div className="card shrink-0 w-full max-w-sm shadow-lg bg-base-100">
          <form onSubmit={handleResetPassword} className="card-body">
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
            <div className="form-control mt-6">
              <button className="btn btn-gradient w-full">
                Send Reset Link
              </button>
            </div>

            <p className="text-center mt-4">
              Go Back to{" "}
              <Link to="/login" className="link text-orange-500">
                Login
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ForgetPassword;
