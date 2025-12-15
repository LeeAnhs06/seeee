import imgRMusic1Jpg from "../../assets/Recently Played/r_music1.jpg.png";
import imgRMusic2Jpg from "../../assets/Recently Played/r_music2.jpg.png";
import imgRMusic3Jpg from "../../assets/Recently Played/r_music3.jpg.png";
import imgRMusic4Jpg from "../../assets/Recently Played/r_music4.jpg.png";

const songs = [
  {
    id: 1,
    image: imgRMusic1Jpg,
    title: "Dark Alley Acoustic",
    artist: "Ava Cornish",
    duration: "5:10",
  },
  {
    id: 2,
    image: imgRMusic2Jpg,
    title: "Dark Alley Acoustic",
    artist: "Ava Cornish",
    duration: "5:10",
  },
  {
    id: 3,
    image: imgRMusic3Jpg,
    title: "Dark Alley Acoustic",
    artist: "Ava Cornish",
    duration: "5:10",
  },
  {
    id: 4,
    image: imgRMusic4Jpg,
    title: "Dark Alley Acoustic",
    artist: "Ava Cornish",
    duration: "5:10",
  },
];

export function NewReleases() {
  return (
    <section className="px-4 md:px-8 lg:px-20 py-8 md:py-12">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-['Josefin_Sans'] text-[#3bc8e7] text-lg md:text-xl capitalize">
            NewReleases
          </h2>
          <div className="w-10 h-0.5 bg-[#3bc8e7] mt-1" />
        </div>

        <div className="flex items-center gap-4">
          <button className="text-white text-sm hover:text-[#3bc8e7] hidden sm:block">
            view more
          </button>
        </div>
      </div>

      {/* Progress/Divider Line */}
      <div className="relative h-0.5 bg-[#1a1f3a] rounded-full mb-6">
        {/* Dots aligned with each song card */}
        {songs.map((song, index) => (
          <div
            key={song.id}
            className="absolute top-1/2 -translate-y-1/2"
            style={{ left: `calc(${index * 25}% + 12.5%)` }}
          >
            <div
              className={`w-2.5 h-2.5 rounded-full ${
                index === 0
                  ? "bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                  : "bg-[#3bc8e7] shadow-[0_0_8px_rgba(59,200,231,0.8)]"
              }`}
            />
          </div>
        ))}
      </div>

      {/* Horizontal Scrollable Songs List */}
      <div className="relative">
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {songs.map((song, index) => (
            <div key={song.id} className="flex-none w-60 relative">
              <div className="flex items-center gap-3 bg-[#14182b]/40 rounded-lg p-3">
                {/* Waveform animation - only for first item */}
                {index === 0 ? (
                  <div className="w-[50px] h-[50px] bg-black rounded-md flex items-center justify-center gap-[3px] px-2 shrink-0">
                    <div
                      className="w-1 bg-white rounded-full animate-pulse"
                      style={{
                        height: "50%",
                        animationDelay: "0ms",
                        animationDuration: "800ms",
                      }}
                    />
                    <div
                      className="w-1 bg-white rounded-full animate-pulse"
                      style={{
                        height: "80%",
                        animationDelay: "100ms",
                        animationDuration: "800ms",
                      }}
                    />
                    <div
                      className="w-1 bg-white rounded-full animate-pulse"
                      style={{
                        height: "35%",
                        animationDelay: "200ms",
                        animationDuration: "800ms",
                      }}
                    />
                    <div
                      className="w-1 bg-white rounded-full animate-pulse"
                      style={{
                        height: "65%",
                        animationDelay: "300ms",
                        animationDuration: "800ms",
                      }}
                    />
                    <div
                      className="w-1 bg-white rounded-full animate-pulse"
                      style={{
                        height: "45%",
                        animationDelay: "400ms",
                        animationDuration: "800ms",
                      }}
                    />
                  </div>
                ) : (
                  <div className="relative w-[50px] h-[50px] shrink-0">
                    <img
                      src={song.image}
                      alt={song.title}
                      className="w-full h-full rounded-md object-cover"
                    />
                  </div>
                )}

                {/* Song Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <p className="font-['Josefin_Sans'] text-white text-sm truncate">
                      {song.title}
                    </p>
                    <span className="text-white/90 text-sm font-['Josefin_Sans'] shrink-0">
                      {song.duration}
                    </span>
                  </div>
                  <p className="font-['Josefin_Sans'] text-[#dedede] text-xs truncate">
                    {song.artist}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
