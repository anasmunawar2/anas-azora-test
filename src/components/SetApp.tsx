import MacSettings from "../assets/images/mac-settings.svg";
import Monitor from "../assets/images/monitior.svg";
import CodeEditor from "../assets/images/code-editor.svg";
import CodeRunner from "../assets/icons/icon-coderunner.svg";
import Meter from "../assets/icons/icon-meeter.svg";
import MeterDetail from "../assets/images/meeter-detail.svg";
import RightArrow from "../assets/icons/Arrow";

const SetApp = () => {
  return (
    <section className="w-full bg-dark flex items-center justify-center px-4 md:px-6">
      <div className="max-w-7xl w-full space-y-8">
        {/* Top text */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-0 mb-10 md:mb-16">
          <p className="text-3xl md:text-4xl font-semibold text-white">
            What you get on Setapp.
          </p>
          <p className="text-base md:text-lg font-normal text-white">
            With a single monthly subscription at $9.99, you get 240+ apps for
            <br className="hidden md:block" />
            your Mac.
          </p>
        </div>

        {/* TOP PINK CARD */}
        <div className="bg-charm-pink rounded-[1.25rem] p-6 md:p-8 relative overflow-hidden md:h-[37.8125rem]">
          <div className="flex items-center justify-center gap-10">
            {/* Left Text */}
            <div>
              <div className="flex items-start md:items-center justify-start gap-4">
                <img src={Monitor} alt="Monitor" className="w-12 md:w-auto" />
                <div>
                  <h2 className="text-dark text-2xl md:text-[26px] font-semibold">
                    Keep your Mac clean
                  </h2>
                  <p className="text-dark font-normal mt-2 text-base md:text-lg">
                    Remove junk, scan for malware, wipe email attachments
                  </p>
                </div>
              </div>

              {/* Center Pink Screen Image */}
              <div className="mt-6 md:mt-8 w-full">
                <img
                  src={MacSettings}
                  alt="Pink App Preview"
                  className="w-full rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:h-[39.5625rem]">
          {/* LEFT CARD */}
          <div className="bg-cream rounded-[1.25rem] overflow-hidden">
            <img
              src={CodeEditor}
              alt="Code Screenshot"
              className="w-full rounded-2xl"
            />

            <div className="px-6 md:px-16">
              <img src={CodeRunner} alt="CodeRunner" className="mt-4 md:mt-0" />

              <h3 className="text-dark text-2xl md:text-[26px] font-semibold mt-6">
                Write code
              </h3>

              <p className="text-dark text-base md:text-lg font-normal mb-8">
                Create applications in more than 25 languages
              </p>
            </div>
          </div>

          {/* RIGHT CARD */}
          <div className="bg-blue rounded-[1.25rem] flex flex-col h-full overflow-hidden">
            <div className="p-6 md:p-8">
              <img
                src={Meter}
                alt="Meter"
                className="mb-3 w-[3.5rem] h-[3.5rem] md:w-[4.25rem] md:h-[4.25rem]"
              />

              <h3 className="text-white text-2xl md:text-[26px] font-semibold">
                Join meetings in a click
              </h3>

              <p className="text-white text-base md:text-lg font-normal mt-2">
                Quickly access links to your meetings from menu bar
              </p>
            </div>

            <img
              src={MeterDetail}
              alt="Meetings UI"
              className="w-full rounded-2xl mt-auto"
            />
          </div>
        </div>

        {/* CTA */}
        <div className="flex items-center justify-center">
          <button className="flex items-center justify-center gap-2 cursor-pointer text-white text-lg md:text-xl font-medium py-6 md:py-8">
            <RightArrow />
            View all superpowers
          </button>
        </div>

        {/* Bottom text */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-0 my-10 md:my-16">
          <p className="text-3xl md:text-4xl font-semibold text-white">
            Your Setapp journey.
          </p>
          <p className="text-base md:text-lg font-normal text-white">
            Type in your task into Setapp search and get instant app
            <br className="hidden md:block" />
            recommendations.
          </p>
        </div>

        <div className="mx-auto border-b border-white mb-12 md:mb-16"></div>
      </div>
    </section>
  );
};

export default SetApp;
