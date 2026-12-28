import type { Metadata } from "next";
import { AreaLayout } from "@/components/private/AreaLayout";
import { AREAS } from "@/lib/private/areas";

// The title never names an item: it is sent to people who haven't signed in.
export const metadata: Metadata = {
  title: AREAS.leadership.title,
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

export default function LeadershipLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <AreaLayout>{children}</AreaLayout>;
}
