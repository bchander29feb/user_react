import React from "react";

const Footer = () => {
  return (
    <footer className="mt-10 bg-gray-900 px-6 py-8 text-white">
      <div className="mx-auto max-w-7xl text-center">
        <h2 className="text-xl font-bold">My Website</h2>

        <p className="mt-2 text-sm text-gray-400">
          © 2026 My Website. All rights reserved.
        </p>

        <div className="mt-4 flex justify-center gap-6 text-sm">
          <a href="#" className="hover:text-blue-400">
            Home
          </a>

          <a href="#" className="hover:text-blue-400">
            About
          </a>

          <a href="#" className="hover:text-blue-400">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
