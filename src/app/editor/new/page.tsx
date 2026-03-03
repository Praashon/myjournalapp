import { AppShell } from '@/components/layout/AppShell';
import { CosmicBackground } from '@/components/3d/CosmicBackground';
import { WritOnEditor } from '@/components/editor/WritOnEditor';

export default function NewEntryPage() {
  return (
    <>
      <CosmicBackground />
      <AppShell>
        <div className="max-w-3xl mx-auto w-full">
          <WritOnEditor />
        </div>
      </AppShell>
    </>
  );
}
