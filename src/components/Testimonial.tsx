import Jason from "../assets/images/Jason.webp";
import WatchNow from "../assets/icons/watch-now.svg";
import ChevronLeft from "../assets/icons/ChevronLeft";
import ChevronRight from "../assets/icons/ChevronRight";
import FacebookLogo from "../assets/icons/FacebookLogo";
import TwitterLogo from "../assets/icons/TwitterLogo";
import InstagramLogo from "../assets/icons/InstagramLogo";
import YoutubeLogo from "../assets/icons/YoutubeLogo";
import Twitter from "../assets/icons/Twitter";
import Instagram from "../assets/icons/Instagram";
import Facebook from "../assets/icons/Facebook";
import BannerLogo from "../assets/icons/BannerLogo";

const testimonials = [
  {
    text: `Have been using Setapp
for almost two years, and I
have to say it's the best
and the most cost-effective
way of having apps on
Mac.`,
    name: "Arash Pourhabibi",
    handle: "@ArashPourhabibi",
    bgColor: "bg-[#71719A]",
    icon: <Twitter />,
  },
  {
    text: `My favorites ❤️ from @Setapp Ulysses, CleanMyMac X, Paste, MindNode, Swift Publisher.`,
    name: "Mauricio Sanchez",
    handle: "@m741s",
    bgColor: "bg-[#D9AE89]",
    icon: <Instagram />,
  },
  {
    text: `For those of you that wonder where I discover/get all the awesome apps for my Mac that I use, a lot of them are from Setapp!`,
    name: "Meredith Sweet",
    handle: "@meredith.sweet.silberstein",
    bgColor: "bg-[#765070]",
    icon: <Facebook />,
  },
];

const Testimonial = () => {
  return (
    <>
      {/* Musician - with split background effect */}
      <section className="relative bg-dark">
        <div className="absolute inset-0 bg-white" style={{ top: "50%" }}></div>

        <div className="relative px-6 py-16">
          <div className="relative flex flex-col md:flex-row justify-between bg-plum text-white rounded-[1.25rem] px-16 max-w-[84.6875rem] mx-auto overflow-hidden h-[45rem]">
            {/* Navigation Arrows */}
            <div className="absolute top-8 right-6 flex gap-8">
              <button>
                <ChevronLeft />
              </button>
              <button>
                <ChevronRight />
              </button>
            </div>

            {/* Left Section: Quote (vertically centered) */}
            <div className="flex items-center flex-[1_1_auto] md:min-w-[34.125rem]">
              <div className="space-y-4">
                <p className="text-[26px] leading-relaxed font-medium">
                  Musicians like Jason use Setapp to push the limits of their
                  creativity, dancing through tasks for more time to play.
                </p>
                <p className="text-base text-white font-normal">
                  Jason Staczek
                </p>
                {/* Play Button */}
                <img src={WatchNow} alt="WatchNow" className="mt-24" />
              </div>
            </div>
            {/* Right Section: Person Image (bottom aligned) */}
            <div className="flex justify-end items-end flex-shrink-0 h-full mt-8 md:mt-0">
              <img
                src={Jason}
                alt="Jason Staczek"
                className="object-cover w-[41.875rem] h-[43.125rem]"
              />
            </div>
          </div>

          {/* slider dots */}
          <div className="flex items-center justify-center gap-[1.5625rem] py-8">
            <span className="w-[0.75rem] h-[0.75rem] bg-black rounded-full"></span>
            <span className="w-[0.75rem] h-[0.75rem] bg-gray rounded-full"></span>
            <span className="w-[0.75rem] h-[0.75rem] bg-gray rounded-full"></span>
            <span className="w-[0.75rem] h-[0.75rem] bg-gray rounded-full"></span>
          </div>
        </div>
      </section>

      {/* Testimonials section */}
      <section className="px-6 bg-white border-b border-dark">
        {/* Testimonials */}
        <div className="pt-18 bg-white">
          {/* Header */}
          <div className="max-w-7xl mx-auto text-center md:text-left flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-start justify-between w-full">
              <h2 className="text-4xl font-semibold text-dark">
                Setapp in your words.
              </h2>
              <p className="text-dark text-lg font-normal px-12">
                What you say about how Setapp <br /> powers you up.
              </p>
            </div>
            <div className="flex space-x-3 mt-6 md:mt-0">
              <FacebookLogo />
              <TwitterLogo />
              <InstagramLogo />
              <YoutubeLogo />
            </div>
          </div>
          {/* Testimonial cards */}
          <div className="mt-12 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
            {testimonials.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl min-w-[23.75rem] min-h-[26.4025rem] overflow-hidden flex flex-col"
              >
                <div
                  className={`${item.bgColor} text-white text-[26px] font-medium leading-relaxed p-8 rounded-t-2xl flex-1 border-t-[5px] border-l-[5px] border-r-[5px] border-offwhite`}
                >
                  {item.text}
                </div>

                <div className="bg-offwhite px-8 py-8 rounded-b-2xl">
                  <div>
                    <span className="font-semibold text-lg text-dark">
                      {item.name}
                    </span>
                    <div className="mt-2 flex items-center justify-between w-full">
                      <p className="text-dark-gray font-semibold text-sm">
                        {item.handle}
                      </p>
                      <div>{item.icon}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-[1.5625rem] py-8">
            <span className="w-[0.75rem] h-[0.75rem] bg-black rounded-full"></span>
            <span className="w-[0.75rem] h-[0.75rem] bg-gray rounded-full"></span>
            <span className="w-[0.75rem] h-[0.75rem] bg-gray rounded-full"></span>
            <span className="w-[0.75rem] h-[0.75rem] bg-gray rounded-full"></span>
            <span className="w-[0.75rem] h-[0.75rem] bg-gray rounded-full"></span>
            <span className="w-[0.75rem] h-[0.75rem] bg-gray rounded-full"></span>
          </div>
        </div>
        {/* border */}
      </section>

      {/* Get Started Banner Section - with split background */}
      <section className="relative bg-white px-6">
        <div
          className="absolute inset-0 bg-gray-extra"
          style={{ top: "50%" }}
        ></div>

        <div className="relative ">
          {/* Get Started Banner */}
          <div className="bg-offwhite max-w-7xl mx-auto rounded-[1.25rem] p-16 mt-16 overflow-hidden ">
            {/* Logo */}
            <div className="mb-12">
              <BannerLogo />
            </div>
            {/* Heading */}
            <h1 className="text-[46px] font-semibold text-dark mb-2 leading-tight">
              Superpowers starting $9.99/month.
            </h1>
            <h2 className="text-[46px] font-semibold text-dark mb-12 leading-tight">
              Free for 7 days.
            </h2>
            {/* Buttons */}
            <div className="flex gap-4">
              <button className="bg-dark text-white px-8 py-4 rounded-[0.375rem] text-base font-normal hover:bg-gray-800 transition-colors cursor-pointer">
                Get started now
              </button>
              <button className="bg-transparent text-dark px-8 py-4 rounded-[0.375rem] font-normal text-base border border-dark hover:bg-gray-200 transition-colors cursor-pointer">
                More about Setapp
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Testimonial;
