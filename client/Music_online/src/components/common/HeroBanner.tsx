import imgBannerPng from "../../assets/banner.png.png";

export function HeroBanner() {
  return (
    <section className="relative bg-linear-to-r from-[#1a1f38] to-[#0a0e27] overflow-hidden">
      <div className="px-4 md:px-8 lg:px-10 lg:pl-24 py-12 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-7xl">
          {/* Left: Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative w-full max-w-md mx-auto lg:mx-0">
              {/* Glow effect behind image */}
              <div className="absolute inset-0 bg-[#3bc8e7] blur-3xl opacity-20 rounded-full"></div>

              <img
                src={imgBannerPng}
                alt="Featured Artist"
                className="relative w-full h-auto z-10"
              />
            </div>
          </div>

          {/* Right: Content */}
          <div className="order-1 lg:order-2 text-center lg:text-left">
            <h1 className="font-['Josefin_Sans'] mb-6">
              <div className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-white mb-2 leading-tight">
                This Month&apos;s
              </div>
              <div className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-[#3bc8e7] leading-tight">
                Record Breaking Albums !
              </div>
            </h1>

            <p className="text-gray-400 text-sm md:text-base mb-8 max-w-xl leading-relaxed mx-auto lg:mx-0">
              Dream your moments, Until I Met You, Gimme Some Courage, Dark
              Alley, One More Of A Stranger, Endless Things, The Heartbeat
              Stops, Walking Promises, Desired Games and many more...
            </p>

            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <button className="bg-[#3bc8e7] hover:bg-[#2fb8d7] text-white px-8 py-3 rounded-full shadow-lg shadow-[#3bc8e7]/50 transition-all hover:shadow-[#3bc8e7]/70 hover:scale-105">
                Listen Now
              </button>
              <button className="bg-[#3bc8e7] hover:bg-[#2fb8d7] text-white px-8 py-3 rounded-full transition-all hover:scale-105">
                Add To Queue
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-linear-to-t from-[#0a0e27] to-transparent"></div>
    </section>
  );
}
