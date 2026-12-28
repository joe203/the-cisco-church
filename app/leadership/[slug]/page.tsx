import { AreaItem } from "@/components/private/AreaItem";

export default async function LeadershipItemPage({ params }: { params: Promise<{ slug: string }> }) {
  return <AreaItem area="leadership" slug={(await params).slug} />;
}
