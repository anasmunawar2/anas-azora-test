import LeftSide from "../assets/images/left-section.svg";
import RightSide from "../assets/images/right-section.svg";

import HeroLogo from "../assets/icons/hero-logo.svg";

import AppleIcon from "../assets/icons/apple-icon.svg";
import GoogleIcon from "../assets/icons/google-icon.svg";

const Hero = () => {
  return (
    <section className="relative bg-dark text-white overflow-hidden py-24">
      <div className="max-w-7xl mx-auto relative">
        {/* LEFT GROUP IMAGE */}
        <img
          src={LeftSide}
          alt="Left Graphic"
          className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2"
        />

        {/* RIGHT GROUP IMAGE */}
        <img
          src={RightSide}
          alt="Right Graphic"
          className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2"
        />

        {/* CENTER CONTENT */}
        <div className="max-w-4xl mx-auto text-center px-4">
          {/* Center Logo */}
          <img
            src={HeroLogo}
            alt="Logo"
            className="mx-auto mb-8 h-[7.9883rem] w-[7.9883rem]"
          />

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Dozens of apps.
            <br />
            One subscription.
            <br />
            <span className="text-6xl mt-2 block">$9.99</span>
          </h1>

          {/* CTA Buttons */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button className="bg-white text-dark px-6 py-3 rounded-[0.375rem] text-base font-normal cursor-pointer hover:bg-gray-200 transition">
              Try free for 7 days
            </button>

            <button className="bg-white px-[0.9375rem] py-[0.625rem] rounded-[0.375rem] cursor-pointer">
              <img src={AppleIcon} alt="Apple" className="h-6 w-6" />
            </button>

            <button className="bg-white px-[0.9375rem] py-[0.625rem] rounded-[0.375rem] cursor-pointer">
              <img src={GoogleIcon} alt="Google" className="h-6 w-6" />
            </button>
          </div>

          {/* Subtitle */}
          <p className="text-white text-lg mt-6">
            Power up your workflow with Setapp, a
            <br />
            smart way to get apps.
          </p>
        </div>

        {/* Divider */}
        <div className="mx-auto border-b border-white py-16 "></div>
      </div>
    </section>
  );
};

export default Hero;
