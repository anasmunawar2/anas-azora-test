import Logo from "../assets/icons/logo.svg";
import Language from "../assets/icons/english.svg";

const Navbar = () => {
  return (
    <>
      <header className="w-full bg-dark text-white">
        <nav className="max-w-7xl mx-auto flex items-center py-4 px-4">
          {/* Logo - Left */}
          <div className="flex items-center">
            <img
              src={Logo}
              alt="Logo"
              className="h-[1.9375rem] w-[1.25rem] cursor-pointer"
            />
          </div>

          {/* EVERYTHING ELSE — Right Side */}
          <div className="flex items-center gap-8 text-white ml-auto">
            {/* Menu */}
            <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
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
        </nav>
      </header>
    </>
  );
};

export default Navbar;
