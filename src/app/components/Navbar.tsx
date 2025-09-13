"use client"
import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function handleMenu() {
    if (menuOpen === true) {
      setMenuOpen(false);
    } else {
      setMenuOpen(true);
    }
  }

  return (
    <div>
      <header style={{ backgroundColor: "black", color: "white" }} className="p-4">
        <nav className="container mx-auto flex flex-wrap items-center justify-between">
          <a href="#home">
            <img src="/gdg_logo.png" alt="GDG Logo" style={{ height: "60px" }} />
          </a>

          <div className="sm:hidden">
            <button onClick={handleMenu} style={{ fontSize: "25px", color: "white" }}>
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>

          {menuOpen ? (
            <ul className="w-full text-center mt-4 sm:flex sm:items-center sm:w-auto sm:space-x-8 sm:mt-0">
              <li><a href="#home" className="block py-2 hover:text-gray-400">Home</a></li>
              <li><a href="#events" className="block py-2 hover:text-gray-400">Events</a></li>
              <li><a href="#projects" className="block py-2 hover:text-gray-400">Projects</a></li>
              <li><a href="#members" className="block py-2 hover:text-gray-400">Members</a></li>
              <li><a href="#aboutUs" className="block py-2 hover:text-gray-400">About Us</a></li>
            </ul>
          ) : (
            <ul className="hidden sm:flex sm:items-center sm:w-auto sm:space-x-8 sm:mt-0">
              <li><a href="#home" className="block py-2 hover:text-gray-400">Home</a></li>
              <li><a href="#events" className="block py-2 hover:text-gray-400">Events</a></li>
              <li><a href="#projects" className="block py-2 hover:text-gray-400">Projects</a></li>
              <li><a href="#members" className="block py-2 hover:text-gray-400">Members</a></li>
              <li><a href="#aboutUs" className="block py-2 hover:text-gray-400">About Us</a></li>
            </ul>
          )}
        </nav>
      </header>
      <div className="border-t border-white -mt-2"></div>
    </div>
  );
}

export default Navbar;
