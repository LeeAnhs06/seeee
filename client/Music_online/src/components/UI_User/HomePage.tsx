import { HeroBanner } from "../common/HeroBanner";
import { FeaturedAlbums } from "../UI/FeaturedAlbums";
import { FeaturedArtists } from "../UI/FeaturedArtists";
import { NewReleases } from "../UI/NewReleases";
import { PremiumBanner } from "../UI/PremiumBanner";
import { RecentlyPlayed } from "../UI/RecentlyPlayed";
import { TopGenres } from "../UI/TopGenres";
import { WeeklyTop } from "../UI/WeeklyTop";

export function HomePage() {
  return (
    <>
      {/* Hero Banner */}
      <HeroBanner />

      {/* Recently Played */}
      <RecentlyPlayed />

      {/* Weekly Top */}
      <WeeklyTop />

      {/* Featured Artists */}
      <FeaturedArtists />

      {/* Premium Banner */}
      <PremiumBanner />

      {/* New Releases */}
      <NewReleases />

      {/* Featured Albums */}
      <FeaturedAlbums />

      {/* Top Genres */}
      <TopGenres />
    </>
  );
}
