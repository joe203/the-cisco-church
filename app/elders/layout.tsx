import type { Metadata } from "next";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { StayCurrent } from "@/components/sections/StayCurrent";
import { todayInCisco } from "@/lib/series";

// The title never names an item: it is sent to people who haven't signed in.
export const metadata: Metadata = {
  title: "Elders",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

export default function EldersLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-dvh flex-col print:block">
      <StayCurrent build={process.env.BUILD_STAMP ?? "dev"} day={todayInCisco()} />
      <SiteHeader />
      <main className="flex flex-1 flex-col print:block">{children}</main>
    </div>
  );
}
