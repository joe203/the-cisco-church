import { AreaItem } from "@/components/private/AreaItem";

export default async function LeadershipSectionPage({ params }: { params: Promise<{ slug: string; section: string }> }) {
  const { slug, section } = await params;
  return <AreaItem area="leadership" slug={slug} section={section} />;
}
