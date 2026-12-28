import { SiteHeader } from "@/components/sections/SiteHeader";
import { StayCurrent } from "@/components/sections/StayCurrent";
import { todayInCisco } from "@/lib/series";

export function AreaLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-dvh flex-col print:block">
      <StayCurrent build={process.env.BUILD_STAMP ?? "dev"} day={todayInCisco()} />
      <SiteHeader />
      <main className="flex flex-1 flex-col print:block">{children}</main>
    </div>
  );
}
