interface MusicCardProps {
  image: string;
  title: string;
  subtitle?: string;
  artist: string;
}

export function MusicCard({ image, title, subtitle, artist }: MusicCardProps) {
  return (
    <div className="group cursor-pointer">
      <div className="relative mb-3 overflow-hidden rounded-lg">
        <img
          src={image}
          alt={title}
          className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
      </div>

      <div>
        <h3 className="font-['Josefin_Sans'] text-white text-sm mb-1 line-clamp-2">
          {title} {subtitle && <span className="text-white">{subtitle}</span>}
        </h3>
        <p className="text-[#dedede] text-xs line-clamp-1">{artist}</p>
      </div>
    </div>
  );
}
