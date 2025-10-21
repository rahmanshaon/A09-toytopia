import React from "react";
import useAuth from "../hooks/useAuth";
import { toast } from "react-toastify";

const ForgetPassword = () => {
  const { resetPassword } = useAuth();

  const handleResetPassword = (event) => {
    event.preventDefault();
    const email = event.target.email.value;
    resetPassword(email)
      .then(() => {
        toast.success("Password reset email sent! Please check your inbox.");
        window.location.href = "https://mail.google.com/";
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  return (
    <div>
      <h1 className="text-3xl text-center font-semibold my-5">
        Reset Your Password
      </h1>
      <div className="hero">
        <div className="card shrink-0 w-full max-w-sm shadow-lg bg-base-100">
          <form onSubmit={handleResetPassword} className="card-body">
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
            <div className="form-control mt-6">
              <button className="btn btn-gradient w-full">
                Send Reset Link
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ForgetPassword;
