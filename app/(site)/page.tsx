import { GuestSpotlight } from "@/components/sections/GuestSpotlight";
import { HelpBand } from "@/components/sections/HelpBand";
import { Hero } from "@/components/sections/Hero";
import { SermonSpotlight } from "@/components/sections/SermonSpotlight";
import { ServiceBand } from "@/components/sections/ServiceBand";
import { Welcome } from "@/components/sections/Welcome";
import { getSeriesLessons, getSermonSpotlight } from "@/lib/data";
import { getSermonDownloads } from "@/lib/downloads";
import { guestSpotlight } from "@/lib/series";
import { guestSundays } from "@/lib/site";

export default async function HomePage() {
  // Once a lesson has been preached it leaves the homepage; the section returns
  // by itself when the next lesson is posted.
  const latest = await getSermonSpotlight();
  const spotlight = latest?.upcoming ? latest : null;
  // In a guest's week their lesson leads the spotlight until that Sunday afternoon.
  const guest = guestSpotlight(guestSundays);
  const guestLessons = guest?.series ? await getSeriesLessons(guest.series) : [];
  const guestSeries = guestLessons[0]?.series ?? null;
  const lessons = spotlight?.sermon.series ? await getSeriesLessons(spotlight.sermon.series.slug) : [];
  const downloads = spotlight
    ? (await getSermonDownloads()).find((d) => d.sermon.slug === spotlight.sermon.slug)
    : undefined;

  return (
    <>
      <Hero featured={spotlight?.sermon ?? null} weekHref={guest ? "#sermons" : undefined} />
      <ServiceBand />
      <HelpBand />
      {guest ? (
        <GuestSpotlight
          guest={guest}
          lessons={guestLessons}
          seriesTitle={guestSeries?.title ?? null}
          tagline={guestSeries?.tagline ?? null}
        />
      ) : (
        spotlight && <SermonSpotlight spotlight={spotlight} pieces={downloads?.pieces ?? []} lessons={lessons} />
      )}
      <Welcome />
    </>
  );
}
