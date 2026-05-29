import AppShell from '../components/layout/AppShell';
import Sidebar from '../components/layout/Sidebar';
import PoemEditor from '../components/poems/PoemEditor';

export default function WritePoem() {
  return (
    <AppShell>
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <Sidebar />
        <PoemEditor />
      </div>
    </AppShell>
  );
}