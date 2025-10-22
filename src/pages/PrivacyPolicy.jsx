import React from "react";
import useTitle from "../hooks/useTitle";

const PrivacyPolicy = () => {
  useTitle("Privacy Policy");
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="space-y-3">
        <h1>Privacy Policy for ToyTopia</h1>
        <p>
          <strong>Last Updated: October 23, 2025</strong>
        </p>

        <h2>1. Introduction</h2>
        <p>
          At ToyTopia, accessible from our website, one of our main priorities
          is the privacy of our visitors. This Privacy Policy document contains
          types of information that is collected and recorded by ToyTopia and
          how we use it.
        </p>

        <h2>2. Information We Collect</h2>
        <p>
          The personal information that you are asked to provide, and the
          reasons why you are asked to provide it, will be made clear to you at
          the point we ask you to provide your personal information.
        </p>
        <p>
          When you register for an Account, we may ask for your contact
          information, including items such as:
        </p>
        <ul>
          <li>Name</li>
          <li>Email address</li>
          <li>Photo URL</li>
        </ul>
        <p>
          We do not collect any payment information as this is a portfolio
          project and not a real e-commerce store.
        </p>

        <h2>3. How We Use Your Information</h2>
        <p>We use the information we collect in various ways, including to:</p>
        <ul>
          <li>Provide, operate, and maintain our website</li>
          <li>Improve, personalize, and expand our website</li>
          <li>Understand and analyze how you use our website</li>
          <li>
            Communicate with you, for customer service, to provide you with
            updates and other information relating to the website
          </li>
        </ul>

        <h2>4. Data Security</h2>
        <p>
          The security of your data is important to us but remember that no
          method of transmission over the Internet, or method of electronic
          storage is 100% secure. While we strive to use commercially acceptable
          means to protect your Personal Data (such as using Firebase
          Authentication), we cannot guarantee its absolute security.
        </p>

        <h2>5. Children's Information</h2>
        <p>
          Another part of our priority is adding protection for children while
          using the internet. We encourage parents and guardians to observe,
          participate in, and/or monitor and guide their online activity.
          ToyTopia does not knowingly collect any Personal Identifiable
          Information from children under the age of 13.
        </p>

        <h2>6. Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy, please contact us
          at privacy@toytopia.com.
        </p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
