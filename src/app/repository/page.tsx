import { AppShell } from "@/components/AppShell";
import { ContentLibraryView } from "@/components/ContentLibraryTable";
import { formatHashtagLabel } from "@/lib/calendar-format";
import { getLibraryRows } from "@/lib/library";

type SearchParams = Promise<{ post?: string; tag?: string }>;

export default async function RepositoryPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const sp = await searchParams;
  const highlightId = sp.post ?? null;
  const highlightTag = sp.tag ? formatHashtagLabel(sp.tag) : null;
  const rows = await getLibraryRows();

  return (
    <AppShell active="/repository" title="Content Library">
      <ContentLibraryView
        rows={rows}
        highlightId={highlightId}
        highlightTag={highlightTag}
      />
    </AppShell>
  );
}
