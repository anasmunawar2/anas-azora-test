import { useState } from "react";
import { HiMenuAlt3 } from "react-icons/hi";
import { IoCloseOutline } from "react-icons/io5";

import Logo from "../assets/icons/logo.svg";
import Language from "../assets/icons/english.svg";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="w-full bg-dark text-white sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto flex items-center py-4 px-4">
          {/* Logo - Left */}
          <div className="flex items-center">
            <img
              src={Logo}
              alt="Logo"
              className="h-[1.9375rem] w-[1.25rem] cursor-pointer"
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8 text-white ml-auto">
            {/* Menu */}
            <ul className="flex items-center gap-8 text-sm font-medium">
              <li className="cursor-pointer hover:text-gray-400">
                How it works
              </li>
              <li className="cursor-pointer hover:text-gray-400">All apps</li>
              <li className="cursor-pointer hover:text-gray-400">Pricing</li>
              <li className="cursor-pointer hover:text-gray-400">For Teams</li>
              <li className="cursor-pointer hover:text-gray-400">Blog</li>
              <li className="cursor-pointer hover:text-gray-400">Podcast</li>
            </ul>

            <div className="h-[1.25rem] border-l border-white"></div>

            {/* Right Controls */}
            <div className="flex items-center gap-4">
              <img
                src={Language}
                alt="Language"
                className="object-cover w-6 h-4"
              />

              <span className="text-sm font-medium cursor-pointer hover:text-gray-400">
                Sign In
              </span>

              <button className="border border-white rounded-[0.375rem] px-4 py-1.5 text-sm text-white font-normal cursor-pointer hover:bg-white hover:text-black transition">
                Try free
              </button>
            </div>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden ml-auto text-white text-3xl"
            onClick={() => setOpen(true)}
          >
            <HiMenuAlt3 />
          </button>
        </nav>
      </header>

      {/* Mobile Sidebar */}
      <div
        className={`fixed inset-0 z-[60] bg-black/50 transition-opacity duration-300 ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setOpen(false)}
      />

      <aside
        className={`fixed top-0 left-0 h-full w-[280px] bg-dark text-white z-[70] p-6 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Close Button */}
        <button
          className="text-3xl text-white mb-6"
          onClick={() => setOpen(false)}
        >
          <IoCloseOutline />
        </button>

        {/* Menu */}
        <ul className="flex flex-col gap-6 text-sm font-medium">
          <li className="cursor-pointer hover:text-gray-400">How it works</li>
          <li className="cursor-pointer hover:text-gray-400">All apps</li>
          <li className="cursor-pointer hover:text-gray-400">Pricing</li>
          <li className="cursor-pointer hover:text-gray-400">For Teams</li>
          <li className="cursor-pointer hover:text-gray-400">Blog</li>
          <li className="cursor-pointer hover:text-gray-400">Podcast</li>
        </ul>

        <div className="h-[1px] bg-gray-600 my-6"></div>

        {/* Right Controls */}
        <div className="flex items-center gap-4">
          <img src={Language} alt="Language" className="object-cover w-6 h-4" />
          <span className="text-sm font-medium cursor-pointer hover:text-gray-400">
            Sign In
          </span>
        </div>

        <button className="mt-6 w-full border border-white rounded-[0.375rem] px-4 py-2 text-sm text-white font-normal cursor-pointer hover:bg-white hover:text-black transition">
          Try free
        </button>
      </aside>
    </>
  );
};

export default Navbar;
