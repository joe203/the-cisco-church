import type { Metadata } from "next";
import { Assistant } from "@/components/assistant/Assistant";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Church assistant",
  description: "Ask about Sundays at the Cisco Church, our sermons, or something Preacher Joe has taught.",
};

export default function AskPage() {
  return (
    <div className="bg-cloud">
      <div className="mx-auto max-w-3xl px-5 pt-14 pb-20 sm:px-8 lg:pt-20">
        <h1 className="font-display text-display font-extrabold tracking-[-0.03em] text-ink">Church assistant</h1>
        <p className="mt-4 max-w-[52ch] text-[1.08rem] leading-[1.7] text-ink/80">
          Ask about Sundays, our sermons, or something Preacher Joe has taught. It answers from the sermons and church
          details on this site.
        </p>

        <Assistant
          visit={{
            times: site.services.map((s) => ({ day: s.day, time: s.time, label: s.label })),
            address: site.address ?? site.addressFallback,
            mapUrl: site.mapUrl,
          }}
          contact={{ phone: site.phone, email: site.email }}
        />
      </div>
    </div>
  );
}
