import { FeaturedAlbums } from "../UI/FeaturedAlbums";
import { NewReleases } from "../UI/NewReleases";
import { TrendingAlbums } from "../UI/TrendingAlbums";
import { WeeklyTop } from "../UI/WeeklyTop";

export function AlbumsPage() {
  return (
    <div>
      {/* Featured Albums */}
      <FeaturedAlbums />
      {/* TrendingAlbums */}
      <TrendingAlbums />
      {/* Weekly Top */}
      <WeeklyTop />
      {/* New Releases */}
      <NewReleases />
    </div>
  );
}
