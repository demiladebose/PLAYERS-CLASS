import React, { useState } from "react";
import { HiX } from "react-icons/hi";
import { MdMenu } from "react-icons/md";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="">
      <div className="flex py-6 px-4 md:px-8 items-center justify-between">
        {" "}
        <a href="/">
          <h1 className="text-green-500 font-bold text-3xl">Players</h1>
        </a>{" "}
        <div className="hidden md:flex space-x-8 text-sm">
          <a href="/">Home</a>
          <a href="/players">Players</a>
          <a href="#">About Us</a>
          <a href="#">FAQs</a>
        </div>
        <button className="hidden md:block bg-green-500 px-6 py-4 text-white rounded hover:bg-green-700">
          {" "}
          Get Started
        </button>
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-2xl">
            {isOpen ? <HiX /> : <MdMenu />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden flex flex-col p-4 space-y-4 shadow">
          <a href="/" className="hover:bg-gray-900  transition p-2 rounded">
            Home
          </a>
          <a
            href="/players"
            className="hover:bg-gray-900  transition p-2 rounded"
          >
            Players
          </a>
          <a
            href="/aboutus"
            className="hover:bg-gray-900  transition p-2 rounded"
          >
            About Us
          </a>
          <a href="/" className="hover:bg-gray-900  transition p-2 rounded">
            FAQs
          </a>
          <button className=" bg-green-500 py-2 text-white rounded hover:bg-green-700">
            Get Started
          </button>
        </div>
      )}
    </div>
  );
};

export default Navbar;
