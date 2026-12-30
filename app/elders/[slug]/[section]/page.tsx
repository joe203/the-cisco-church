import { AreaItem } from "@/components/private/AreaItem";

export default async function EldersSectionPage({ params }: { params: Promise<{ slug: string; section: string }> }) {
  const { slug, section } = await params;
  return <AreaItem area="elders" slug={slug} section={section} />;
}
