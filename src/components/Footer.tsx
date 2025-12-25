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
    <footer className="bg-gray-extra text-white overflow-hidden">
      <div className="border-b border-white py-4"></div>

      <div className="px-6 md:px-10 pt-16 pb-8 max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-12">
          {/* Logo + Newsletter */}
          <div className="lg:col-span-2">
            <FooterLogo />

            <p className="text-base text-white font-normal flex items-center gap-2 my-10 md:my-16">
              Updates from our team, written with love <Heart />
            </p>

            <div onSubmit={handleEmailSubmit} className="flex gap-2">
              <div className="relative w-full max-w-md">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full pr-12 pl-4 py-3 bg-[#404547] text-white placeholder-gray-400 rounded text-sm focus:outline-none"
                />

                <button
                  type="submit"
                  className="absolute right-0 top-1/2 -translate-y-1/2 bg-white text-[#3a3d41] p-3 rounded-r hover:bg-gray-100 transition-colors"
                >
                  <MdKeyboardArrowRight size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Column 1 */}
          <div>
            <ul className="space-y-3 text-base text-white font-normal">
              <li>
                <a href="#" className="hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  All Apps
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Setapp for Teams
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Podcast
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Download
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <ul className="space-y-3 text-base text-white font-normal">
              <li>
                <a href="#">About</a>
              </li>
              <li>
                <a href="#">Support</a>
              </li>
              <li>
                <a href="#">Education Discount</a>
              </li>
              <li>
                <a href="#">Family Plan</a>
              </li>
              <li>
                <a href="#">For Developers</a>
              </li>
              <li>
                <a href="#">Gift Cards</a>
              </li>
              <li>
                <a href="#">Redeem Card or Code</a>
              </li>
              <li>
                <a href="#">Setapp Reviews</a>
              </li>
              <li>
                <a href="#">Affiliate Program</a>
              </li>
              <li>
                <a href="#">Mac Developer Survey 2023</a>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <ul className="space-y-3 text-base text-white font-normal">
              <li>
                <a href="#">Getting started with Setapp</a>
              </li>
              <li>
                <a href="#">Remote access to other Mac</a>
              </li>
              <li>
                <a href="#">Fix macOS Ventura problems</a>
              </li>
              <li>
                <a href="#">Best productivity apps</a>
              </li>
              <li>
                <a href="#">Best YouTube downloaders</a>
              </li>
              <li>
                <a href="#">Uninstall apps</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 w-full">
          {/* Left */}
          <div className="flex items-center gap-4 md:gap-8">
            <div className="flex items-center gap-[2px]">
              <span className="bg-[#969799] text-white text-[11px] font-bold px-2 py-1">
                DMCA
              </span>
              <span className="bg-[#404547] text-white text-[11px] font-bold px-2 py-1">
                PROTECTED
              </span>
            </div>
          </div>

          {/* Language */}
          <button className="flex items-center gap-2 text-base">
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

        {/* Copyright + Social */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mt-6">
          <p className="text-xs text-white font-normal max-w-[46rem]">
            © 2023 Setapp Limited, 9 Tallow Street, Youghal, Co. Cork, P36YE14,
            Ireland. Reg. 584165. VAT ID: IE3425001BH
          </p>

          <div className="flex gap-4">
            <a href="#">
              <FacebookDark />
            </a>
            <a href="#">
              <TwitterDark />
            </a>
            <a href="#">
              <InstagramDark />
            </a>
            <a href="#">
              <YoutubeDark />
            </a>
          </div>
        </div>

        {/* Footer Links */}
        <div className="flex flex-wrap gap-6 mt-6 text-xs text-[#969799]">
          <a href="#" className="hover:text-gray-300">
            Terms of Use
          </a>
          <a href="#" className="hover:text-gray-300">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
}
