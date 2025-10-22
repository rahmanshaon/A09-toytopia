import React from "react";
import useTitle from "../hooks/useTitle";

const TermsAndConditions = () => {
  useTitle("Terms and Conditions");
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="space-y-3">
        <h1>Terms and Conditions for ToyTopia</h1>
        <p>
          <strong>Last Updated: October 23, 2025</strong>
        </p>

        <h2>1. Introduction</h2>
        <p>
          Welcome to ToyTopia! These terms and conditions outline the rules and
          regulations for the use of ToyTopia's Website. By accessing this
          website, we assume you accept these terms and conditions. Do not
          continue to use ToyTopia if you do not agree to all of the terms and
          conditions stated on this page.
        </p>

        <h2>2. User Accounts</h2>
        <p>
          When you create an account with us, you must provide us with
          information that is accurate, complete, and current at all times.
          Failure to do so constitutes a breach of the Terms, which may result
          in immediate termination of your account on our Service. You are
          responsible for safeguarding the password that you use to access the
          Service and for any activities or actions under your password.
        </p>

        <h2>3. Content</h2>
        <p>
          Our Service allows you to post, link, store, share and otherwise make
          available certain information, text, graphics, or other material. You
          are responsible for the Content that you post on or through the
          Service, including its legality, reliability, and appropriateness. As
          this is a platform for a kids' toy store, all content must be
          family-friendly.
        </p>

        <h2>4. Intellectual Property</h2>
        <p>
          The Service and its original content, features, and functionality are
          and will remain the exclusive property of ToyTopia and its licensors.
          The Service is protected by copyright, trademark, and other laws of
          both the local and foreign countries.
        </p>

        <h2>5. Changes to Terms</h2>
        <p>
          We reserve the right, at our sole discretion, to modify or replace
          these Terms at any time. We will provide at least 30 days' notice
          prior to any new terms taking effect. What constitutes a material
          change will be determined at our sole discretion.
        </p>

        <h2>6. Contact Us</h2>
        <p>
          If you have any questions about these Terms, please contact us at
          support@toytopia.com.
        </p>
      </div>
    </div>
  );
};

export default TermsAndConditions;
