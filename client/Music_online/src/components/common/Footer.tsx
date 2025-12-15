import { Facebook, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";
import footerBg from "../../assets/backgroud.png";

export function Footer() {
  return (
    <footer className="relative bg-linear-to-b from-[#0f1535] to-[#1a2847] text-white pt-16 pb-8 overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url(${footerBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Logo & Title */}
        <div className="flex flex-col items-center mb-12">
          <div className="relative mb-4">
            <div className="absolute inset-0 bg-[#3bc8e7] rounded-full blur-xl opacity-50"></div>
            <div className="relative w-16 h-16 bg-linear-to-br from-[#3bc8e7] to-[#2fb8d7] rounded-full flex items-center justify-center shadow-lg shadow-[#3bc8e7]/50">
              <span className="text-white text-2xl font-['Josefin_Sans']">
                M
              </span>
            </div>
          </div>
          <h3 className="text-[#3bc8e7] font-['Josefin_Sans']">
            The Miraculous
          </h3>
        </div>

        {/* Footer Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Column 1: About */}
          <div>
            <h4 className="text-[#3bc8e7] mb-4 border-b border-[#3bc8e7] pb-2 font-['Josefin_Sans']">
              Miraculous Music Station
            </h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat duis aute irure dolor.
            </p>
          </div>

          {/* Column 2: Download App */}
          <div>
            <h4 className="text-[#3bc8e7] mb-4 border-b border-[#3bc8e7] pb-2 font-['Josefin_Sans']">
              Download Our App
            </h4>
            <p className="text-gray-400 text-sm mb-4">
              Go Mobile with our app
              <br />
              Listen to your favourite songs at just one click. Download Now !
            </p>
            <div className="space-y-3">
              <a href="#" className="block">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                  alt="Get it on Google Play"
                  className="h-10 w-auto"
                />
              </a>
              <a href="#" className="block">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                  alt="Download on App Store"
                  className="h-10 w-auto"
                />
              </a>
              <a href="#" className="block bg-white rounded px-3 py-2 w-40">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5" viewBox="0 0 88 88" fill="none">
                    <path
                      d="M0 12.402c0-6.627 5.373-12 12-12h64c6.627 0 12 5.373 12 12v63.196c0 6.627-5.373 12-12 12H12c-6.627 0-12-5.373-12-12V12.402z"
                      fill="#00A4EF"
                    />
                    <path
                      d="M35.996 33.996h16.008v16.008H35.996V33.996zm0 18.492h16.008v16.008H35.996V52.488zM18.504 33.996h16.008v16.008H18.504V33.996zm0 18.492h16.008v16.008H18.504V52.488zm35.484-18.492H70.5v16.008H53.988V33.996zm0 18.492H70.5v16.008H53.988V52.488z"
                      fill="#FFF"
                    />
                  </svg>
                  <div className="text-left">
                    <div className="text-[8px] text-gray-600">
                      Download From
                    </div>
                    <div className="text-xs text-black">Windows Store</div>
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Column 3: Subscribe */}
          <div>
            <h4 className="text-[#3bc8e7] mb-4 border-b border-[#3bc8e7] pb-2 font-['Josefin_Sans']">
              Subscribe
            </h4>
            <p className="text-gray-400 text-sm mb-4">
              Subscribe to our newsletter and get latest updates and offer.
            </p>
            <form className="space-y-3">
              <input
                type="text"
                placeholder="Enter Your Name"
                className="w-full bg-white rounded px-4 py-2 text-sm text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#3bc8e7]"
              />
              <input
                type="email"
                placeholder="Enter Your Email"
                className="w-full bg-white rounded px-4 py-2 text-sm text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#3bc8e7]"
              />
              <button
                type="submit"
                className="bg-[#3bc8e7] hover:bg-[#2fb8d7] text-white px-8 py-2 rounded-full text-sm transition-colors shadow-lg shadow-[#3bc8e7]/30"
              >
                Sign Me Up
              </button>
            </form>
          </div>

          {/* Column 4: Contact Us */}
          <div>
            <h4 className="text-[#3bc8e7] mb-4 border-b border-[#3bc8e7] pb-2 font-['Josefin_Sans']">
              Contact Us
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="bg-[#3bc8e7] p-2 rounded shrink-0">
                  <Phone className="w-4 h-4 text-white" />
                </div>
                <div className="text-sm">
                  <div className="text-gray-400">Call Us :</div>
                  <div className="text-white">
                    (+1) 202-555-0176, (+1) 2025-5501
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-[#3bc8e7] p-2 rounded shrink-0">
                  <Mail className="w-4 h-4 text-white" />
                </div>
                <div className="text-sm">
                  <div className="text-gray-400">Email Us :</div>
                  <div className="text-white">demo@mail.com</div>
                  <div className="text-white">dummy@mail.com</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="bg-[#3bc8e7] p-2 rounded shrink-0">
                  <MapPin className="w-4 h-4 text-white" />
                </div>
                <div className="text-sm">
                  <div className="text-gray-400">Walk In :</div>
                  <div className="text-white">590 Old House Drive. London</div>
                </div>
              </div>

              <div className="pt-2">
                <div className="text-gray-400 text-sm mb-2">Follow Us :</div>
                <div className="flex gap-2">
                  <a
                    href="#"
                    className="bg-[#3b5998] hover:bg-[#2d4373] p-2 rounded transition-colors"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a
                    href="#"
                    className="bg-[#0077b5] hover:bg-[#006396] p-2 rounded transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href="#"
                    className="bg-[#1da1f2] hover:bg-[#1a8cd8] p-2 rounded transition-colors"
                  >
                    <Twitter className="w-4 h-4" />
                  </a>
                  <a
                    href="#"
                    className="bg-[#dd4b39] hover:bg-[#c23321] p-2 rounded transition-colors"
                  >
                    <svg
                      className="w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-[#1a2847] pt-6 text-center text-sm text-gray-400">
          Copyright © 2022{" "}
          <span className="text-[#3bc8e7]">The Miraculous Music Template</span>{" "}
          . All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
