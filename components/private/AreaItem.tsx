import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { isSignedIn } from "@/lib/private/access";
import { AREAS, type Area } from "@/lib/private/areas";
import { getPrivateItem } from "@/lib/private/items";
import { AreaGate } from "./AreaGate";
import { Document } from "./Document";
import { GuideSection, GuideSummary } from "./Guide";
import { PrintDocument } from "./PrintDocument";

/** One document (or one section of a longer one), or the sign-in screen. */
export async function AreaItem({ area, slug, section }: { area: Area; slug: string; section?: string }) {
  // Checked first, so a signed-out visitor can't tell which items exist.
  if (!(await isSignedIn(area))) return <AreaGate area={area} />;
  const item = await getPrivateItem(area, slug);
  if (!item) notFound();
  const base = `${AREAS[area].path}/${item.slug}`;
  const page = item.sections?.find((s) => s.slug === section);
  // A section that was moved or renamed still lands the reader on its document.
  if (section && !page) redirect(base);

  return (
    <div className="pt-4 pb-16 lg:pt-6 print:p-0">
      <div className={`${page || item.overview ? "guide-column is-wide" : "guide-column"} flex flex-wrap items-center justify-between gap-x-6 gap-y-3 print:hidden`}>
        <Link
          href={page ? base : AREAS[area].path}
          className="inline-flex min-h-11 items-center text-[1.1rem] font-bold text-teal underline decoration-2 underline-offset-[6px] transition-opacity duration-300 hover:text-deepsea active:opacity-60"
        >
          {page ? `Back to “${item.title}”` : "Back to all items"}
        </Link>
        <PrintDocument />
      </div>
      {page ? (
        <GuideSection item={item} base={base} section={page} />
      ) : item.sections ? (
        <GuideSummary item={item} base={base} />
      ) : (
        <div className="guide-column">
          <Document title={item.title} body={item.body} />
        </div>
      )}
    </div>
  );
}
