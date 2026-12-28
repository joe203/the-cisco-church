import Link from "next/link";
import { notFound } from "next/navigation";
import { isSignedIn } from "@/lib/private/access";
import { AREAS, type Area } from "@/lib/private/areas";
import { getPrivateItem } from "@/lib/private/items";
import { AreaGate } from "./AreaGate";
import { Document } from "./Document";
import { PrintDocument } from "./PrintDocument";

/** One document, or the sign-in screen. */
export async function AreaItem({ area, slug }: { area: Area; slug: string }) {
  // Checked first, so a signed-out visitor can't tell which items exist.
  if (!(await isSignedIn(area))) return <AreaGate area={area} />;
  const item = await getPrivateItem(area, slug);
  if (!item) notFound();

  return (
    <div className="mx-auto w-full max-w-3xl px-5 pt-6 pb-24 sm:px-8 lg:pt-10 print:max-w-none print:p-0">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 print:hidden">
        <Link
          href={AREAS[area].path}
          className="inline-flex min-h-11 items-center text-[1.1rem] font-bold text-teal underline decoration-2 underline-offset-[6px] transition-opacity duration-300 hover:text-deepsea active:opacity-60"
        >
          Back to all items
        </Link>
        <PrintDocument />
      </div>
      <Document title={item.title} body={item.body} />
    </div>
  );
}
