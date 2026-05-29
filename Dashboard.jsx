import AppShell from '../components/layout/AppShell';
import Sidebar from '../components/layout/Sidebar';
import useAuth from '../hooks/useAuth';
import StatsPanel from '../components/profile/StatsPanel';

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <AppShell>
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <Sidebar />

        <section className="space-y-6">
          <div className="rounded-[2rem] border border-white/50 bg-white/60 p-8 shadow-2xl backdrop-blur-xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-plum">Dashboard</p>
            <h1 className="text-4xl font-black text-slate-900">Hello, {user?.name}</h1>
            <p className="mt-4 max-w-2xl text-slate-600">
              Welcome to your poetic sanctuary. Track your latest drafts, return to unfinished verses, and keep your inspiration glowing beneath flowers and stars.
            </p>
          </div>

          <StatsPanel />

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-[2rem] border border-white/50 bg-white/60 p-6 shadow-xl backdrop-blur-xl">
              <h2 className="text-xl font-bold text-plum">Today&apos;s spark</h2>
              <p className="mt-3 leading-7 text-slate-600">
                “Write the line you are afraid to say aloud. That is where the poem begins.”
              </p>
            </div>

            <div className="rounded-[2rem] border border-white/50 bg-gradient-to-br from-plum to-slate-900 p-6 text-white shadow-xl">
              <h2 className="text-xl font-bold">Quick actions</h2>
              <ul className="mt-4 space-y-3 text-sm text-white/80">
                <li>Start a new poem</li>
                <li>Open your library</li>
                <li>Refresh your author profile</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}