import { FeaturedArtists } from "../UI/FeaturedArtists";
const allArtists = [
  {
    id: 1,
    name: "Close Horizon",
    image:
      "https://images.unsplash.com/photo-1701163802894-99fa45f1c83e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBhcnRpc3QlMjBoZWFkc2hvdHxlbnwxfHx8fDE3NjU0MjUxNjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 2,
    name: "Carl Brown",
    genre: "R&B/Soul",
    image:
      "https://images.unsplash.com/photo-1615748562188-07be820cff5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2NrJTIwbXVzaWNpYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjU0MjUxNjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 3,
    name: "Virginia Morris",
    image:
      "https://images.unsplash.com/photo-1704357669391-47adbf425ff4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3AlMjBzaW5nZXIlMjB3b21hbnxlbnwxfHx8fDE3NjU0MjUxNjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 4,
    name: "Max Glover",
    image:
      "https://images.unsplash.com/photo-1559655099-8a838575f6b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaXBzdGVyJTIwbXVzaWNpYW4lMjBtYW58ZW58MXx8fHwxNzY1NDI1MTY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 5,
    name: "Jennifer Kelly",
    image:
      "https://images.unsplash.com/photo-1685703206731-0bcd26546754?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHlsaXNoJTIwcG9ydHJhaXQlMjB3b21hbnxlbnwxfHx8fDE3NjU0MjUxNjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 6,
    name: "Harry Jackson",
    image:
      "https://images.unsplash.com/photo-1655975374396-47ee6d702633?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFyZGVkJTIwbXVzaWNpYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjU0MjUxNjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 7,
    name: "Kevin Buckland",
    image:
      "https://images.unsplash.com/photo-1696489283182-0446be970e40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwcG9ydHJhaXQlMjB3b21hbnxlbnwxfHx8fDE3NjU0MjUxNjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 8,
    name: "Anna Ellison",
    image:
      "https://images.unsplash.com/photo-1698681940124-699e53abcac2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMHBvcnRyYWl0JTIwbWFufGVufDF8fHx8MTc2NTQyNTE2Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 9,
    name: "Kyle Greene",
    image:
      "https://images.unsplash.com/photo-1619379042173-c36e920b8c38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpZSUyMG11c2ljaWFuJTIwd29tYW58ZW58MXx8fHwxNzY1NDI1MTY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 10,
    name: "Sarah Wilson",
    image:
      "https://images.unsplash.com/photo-1695485121912-25c7ea05119c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXN1YWwlMjBwb3J0cmFpdCUyMG1hbnxlbnwxfHx8fDE3NjUzNDIzNTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 11,
    name: "Olivia Paige",
    image:
      "https://images.unsplash.com/photo-1748202621870-2bb836ea620a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc3RpYyUyMHBvcnRyYWl0JTIwd29tYW58ZW58MXx8fHwxNjU0MjUxNjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 12,
    name: "Nicole Miller",
    image:
      "https://images.unsplash.com/photo-1762160773119-adb4c011e4d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaW5nZXIlMjBoZWFkc2hvdCUyMG1hbnxlbnwxfHx8fDE3NjU0MjUxNjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 13,
    name: "Edward Clark",
    image:
      "https://images.unsplash.com/photo-1635631414456-6a9dc5051a3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2RlbCUyMHBvcnRyYWl0JTIwd29tYW4lMjBzdW5nbGFzc2VzfGVufDF8fHx8MTc2NTQyNTE2OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 14,
    name: "Adam Glover",
    image:
      "https://images.unsplash.com/photo-1562851023-86feb2aed173?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwcG9ydHJhaXQlMjBtYW58ZW58MXx8fHwxNzY1NDI1MTY4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 15,
    name: "Leah Koss",
    image:
      "https://images.unsplash.com/photo-1549209486-09dafa74f944?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMG11c2ljaWFuJTIwd29tYW58ZW58MXx8fHwxNzY1NDI1MTYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 16,
    name: "Charlie Davidson",
    image:
      "https://images.unsplash.com/photo-1741603580861-59567abe8422?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMG11c2ljaWFuJTIwbWFufGVufDF8fHx8MTc2NTQyNTE2MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 17,
    name: "Emma Roberts",
    image:
      "https://images.unsplash.com/photo-1757409975427-9d1a2fc0e01b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaW5nZXIlMjBwb3J0cmFpdCUyMHdvbWFufGVufDF8fHx8MTc2NTQyNTE2Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 18,
    name: "Michael Stevens",
    image:
      "https://images.unsplash.com/photo-1762160766669-1e7bd4625ae1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpY2lhbiUyMGhlYWRzaG90JTIwbWFufGVufDF8fHx8MTc2NTQyNTE2Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];
export function ArtistsPage() {
  return (
    <div>
      {/* Featured Artists */}
      <FeaturedArtists />
      {/* All Artists Section */}
      <section className="px-4 md:px-8 lg:px-20 py-8 md:py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-['Josefin_Sans'] text-[#3bc8e7] text-lg md:text-xl capitalize">
              All Artists
            </h2>
            <div className="w-10 h-0.5 bg-[#3bc8e7] mt-1" />
          </div>

          <button className="text-white text-sm hover:text-[#3bc8e7] hidden sm:block">
            view more
          </button>
        </div>

        {/* Grid Artists */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
          {allArtists.map((artist) => (
            <div key={artist.id} className="group cursor-pointer">
              <div className="relative aspect-square rounded-lg overflow-hidden bg-[#14182b] mb-3">
                <img
                  src={artist.image}
                  alt={artist.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <h3 className="text-white text-sm truncate text-center">
                {artist.name}
              </h3>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
