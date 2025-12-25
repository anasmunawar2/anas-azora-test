import type React from "react";
import FooterLogo from "../assets/icons/FooterLogo";
import Heart from "../assets/icons/Heart";

import { MdKeyboardArrowRight } from "react-icons/md";
import Language from "../assets/icons/english.svg";
import { IoIosArrowDown } from "react-icons/io";
import TwitterDark from "../assets/icons/TwitterDark";
import FacebookDark from "../assets/icons/FacebookDark";
import InstagramDark from "../assets/icons/InstagramDark";
import YoutubeDark from "../assets/icons/YoutubeDark";

export default function Footer() {
  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle email submission
  };

  return (
    <footer className="bg-gray-extra text-white">
      <div className="border-b border-white py-4"></div>
      {/* Main Footer Content */}
      <div className="px-10 pt-16 pb-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-5 gap-8 mb-12">
          {/* Logo and Newsletter Section */}
          <div className="col-span-2">
            <FooterLogo />
            <p className="text-base text-white font-normal flex items-center gap-2 my-16">
              Updates from our team, written with love <Heart />
            </p>

            <div onSubmit={handleEmailSubmit} className="flex gap-2">
              <div className="relative w-full max-w-md">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full pr-12 pl-4 py-3 bg-[#404547] text-white placeholder-gray-400 rounded text-sm focus:outline-none "
                />

                <button
                  type="submit"
                  className="absolute right-0 cursor-pointer top-1/2 -translate-y-1/2 bg-white text-[#3a3d41] p-3 rounded-r hover:bg-gray-100 transition-colors"
                >
                  <MdKeyboardArrowRight size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Column 1 - Product Links */}
          <div className="col-span-1">
            <ul className="space-y-3 text-base text-white font-normal">
              <li>
                <a href="#" className="hover:text-white transition">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  All Apps
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Setapp for Teams
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Podcast
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Download
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2 - About & Support */}
          <div className="col-span-1">
            <ul className="space-y-3 text-base text-white font-normal">
              <li>
                <a href="#" className="hover:text-white transition">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Support
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Education Discount
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Family Plan
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  For Developers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Gift Cards
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Redeem Card or Code
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Setapp Reviews
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Affiliate Program
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Mac Developer Survey 2023
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 - Resources */}
          <div className="col-span-1">
            <ul className="space-y-3 text-base text-white font-normal">
              <li>
                <a href="#" className="hover:text-white transition">
                  Getting started with Setapp
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Remote access to other Mac
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Fix macOS Ventura problems
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Best productivity apps
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Best YouTube downloaders
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Uninstall apps
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex items-center justify-between w-full">
          {/* Left - Copyright and DMCA */}
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-[2px]">
              <span className="bg-[#969799] text-white text-[11px] font-bold px-2 py-1 ">
                DMCA
              </span>
              <span className="bg-[#404547] text-white text-[11px] font-bold px-2 py-1 ">
                PROTECTED
              </span>
            </div>
          </div>

          {/* Language Selector */}
          <button className="flex items-center gap-2 text-base text-white hover:text-white transition">
            <img
              src={Language}
              alt="Language"
              className="object-cover w-6 h-4"
            />
            <span>English</span>
            <IoIosArrowDown />
          </button>
        </div>

        <div className="border-b border-white py-4"></div>
        {/* Right - Social and Language */}
        <div className="flex items-center justify-between gap-6 mt-6">
          <p className="text-xs text-white font-normal">
            © 2023 Setapp Limited, 9 Tallow Street, Youghal, Co. Cork, P36YE14,
            Ireland. Reg. 584165. VAT ID: IE3425001BH
          </p>
          {/* Social Icons */}
          <div className="flex gap-4">
            <a href="#" className="flex items-center justify-center">
              <FacebookDark />
            </a>
            <a href="#" className="flex items-center justify-center">
              <TwitterDark />
            </a>
            <a href="#" className="flex items-center justify-center">
              <InstagramDark />
            </a>
            <a href="#" className="flex items-center justify-center">
              <YoutubeDark />
            </a>
          </div>
        </div>

        {/* Footer Links */}
        <div className="flex gap-6 mt-6 text-xs text-[#969799] ">
          <a href="#" className="hover:text-gray-300 transition">
            Terms of Use
          </a>
          <a href="#" className="hover:text-gray-300 transition">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
}
