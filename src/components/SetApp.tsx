import MacSettings from "../assets/images/mac-settings.svg";
import Monitor from "../assets/images/monitior.svg";
import CodeEditor from "../assets/images/code-editor.svg";
import CodeRunner from "../assets/icons/icon-coderunner.svg";
import Meter from "../assets/icons/icon-meeter.svg";
import MeterDetail from "../assets/images/meeter-detail.svg";
import RightArrow from "../assets/icons/Arrow";

const SetApp = () => {
  return (
    <section className="w-full bg-dark min-h-screen flex items-center justify-center px-6">
      <div className="max-w-7xl w-full space-y-8">
        {/* Top text */}
        <div className="flex items-center justify-between mb-16">
          <p className="text-4xl font-semibold text-white">
            What you get on Setapp.
          </p>
          <p className="text-lg font-normal text-white">
            With a single monthly subscription at $9.99, you get 240+ apps for{" "}
            <br />
            your Mac.
          </p>
        </div>

        {/* TOP PINK CARD */}
        <div className="bg-charm-pink rounded-[1.25rem] p-8 h-[37.8125rem] relative overflow-hidden">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
            {/* Left Text */}
            <div>
              <div className="flex items-center justify-start gap-4">
                <img src={Monitor} alt="Monitor" />
                <div>
                  <h2 className="text-dark text-[26px] font-semibold">
                    Keep your Mac clean
                  </h2>
                  <p className="text-dark font-normal mt-2 text-lg">
                    Remove junk, scan for malware, wipe email attachments
                  </p>
                </div>
              </div>

              {/* Center Pink Screen Image */}
              <div className="mt-8 w-full">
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-[39.5625rem]">
          {/* LEFT CARD */}
          <div className="bg-cream rounded-[1.25rem] ">
            <img
              src={CodeEditor}
              alt="Code Screenshot"
              className="w-full rounded-2xl"
            />

            <div className="px-8">
              <img src={CodeRunner} alt="CodeRunner" />
              <h3 className="text-dark text-[26px] font-semibold mt-6">
                Write code
              </h3>

              <p className="text-dark text-lg font-normal mb-8">
                Create applications in more than 25 languages
              </p>
            </div>
          </div>

          {/* RIGHT CARD */}
          <div className="bg-blue rounded-[1.25rem] flex flex-col h-full">
            <div className="p-8">
              <img
                src={Meter}
                alt="Meter"
                className="mb-3 w-[4.25rem] h-[4.25rem]"
              />

              <h3 className="text-white text-[26px] font-semibold">
                Join meetings in a click
              </h3>

              <p className="text-white text-lg font-normal mt-2">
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
        <div className="flex items-center justify-center ">
          <button className="flex items-center justify-center gap-2 cursor-pointer text-white text-xl font-medium py-8">
            <RightArrow />
            View all superpowers
          </button>
        </div>

        {/* Bottom text */}
        <div className="flex items-center justify-between my-16">
          <p className="text-4xl font-semibold text-white">
            Your Setapp journey.
          </p>
          <p className="text-lg font-normal text-white">
            Type in your task into Setapp search and get instant app
            <br />
            recommendations.
          </p>
        </div>

        <div className="w-[73.75rem] mx-auto border-b border-white mb-16"></div>
      </div>
    </section>
  );
};

export default SetApp;
