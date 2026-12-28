import { AreaItem } from "@/components/private/AreaItem";

export default async function EldersItemPage({ params }: { params: Promise<{ slug: string }> }) {
  return <AreaItem area="elders" slug={(await params).slug} />;
}
