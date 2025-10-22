import React from "react";
import { toast } from "react-toastify";

const Newsletter = () => {
  const handleSubscribe = (event) => {
    event.preventDefault();
    const email = event.target.email.value;

    if (email) {
      toast.success("Thank you for subscribing to our newsletter!");
      event.target.reset();
    } else {
      toast.error("Please enter your email address to subscribe.");
    }
  };

  return (
    <div className="hero py-20">
      <div className="hero-content text-center">
        <div className="w-full">
          <h3 className="text-3xl md:text-4xl font-bold text-center text-gray-700">
            Subscribe to Our Newsletter
          </h3>
          <p className="py-6 mb-5">
            Get the latest updates on new toys and special offers!
          </p>

          <form onSubmit={handleSubscribe}>
            <div className="form-control">
              <div className="join md:min-w-xl lg:min-w-2xl mx-auto">
                <input
                  type="email"
                  name="email"
                  placeholder="email@example.com"
                  className="input w-full join-item rounded-l-full border-orange-400 border-2 outline-none focus:outline-none"
                />
                <button
                  type="submit"
                  className="btn btn-gradient border-orange-400 border-2  join-item rounded-r-full"
                >
                  Subscribe
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Newsletter;
