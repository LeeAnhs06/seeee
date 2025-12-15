export function PremiumBanner() {
  return (
    <section className="px-4 md:px-8 lg:px-20 py-8 md:py-12">
      <div className="relative overflow-hidden rounded-lg bg-linear-to-r from-[#a855f7] via-[#8b5cf6] to-[#3b82f6] py-6 px-8 md:py-8 md:px-12">
        {/* Decorative dots pattern - left side */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 grid grid-cols-8 gap-1 opacity-40">
          {[...Array(40)].map((_, i) => (
            <div key={i} className="w-1 h-1 rounded-full bg-white"></div>
          ))}
        </div>

        {/* Decorative lines - right side */}
        <div className="absolute right-0 top-0 bottom-0 w-40 opacity-30">
          <div className="absolute top-0 right-10 w-32 h-0.5 bg-[#3b82f6] transform rotate-45 origin-left"></div>
          <div className="absolute top-8 right-0 w-40 h-0.5 bg-[#3b82f6] transform rotate-45 origin-left"></div>
          <div className="absolute bottom-0 right-10 w-32 h-0.5 bg-[#3b82f6] transform rotate-45 origin-left"></div>
        </div>

        <div className="relative z-10 text-center">
          <h2 className="font-['Josefin_Sans'] text-white text-lg md:text-2xl mb-1 uppercase tracking-wide">
            LISTEN TO UNLIMITED SONGS FOR FREE
          </h2>
          <p className="text-white text-sm md:text-base">
            Upgrade To Pro Version Now !
          </p>
        </div>
      </div>
    </section>
  );
}
