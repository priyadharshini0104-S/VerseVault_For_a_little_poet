import { useMemo, useState } from 'react';
import AppShell from '../components/layout/AppShell';
import Sidebar from '../components/layout/Sidebar';
import Loader from '../components/common/Loader';
import PoemFilters from '../components/poems/PoemFilters';
import PoemGrid from '../components/poems/PoemGrid';
import usePoems from '../hooks/usePoems';

export default function Library() {
  const { poems, loading, error } = usePoems();
  const [search, setSearch] = useState('');

  const filteredPoems = useMemo(() => {
    return poems.filter((poem) => {
      const q = search.toLowerCase();
      return poem.title.toLowerCase().includes(q) || poem.mood.toLowerCase().includes(q);
    });
  }, [poems, search]);

  return (
    <AppShell>
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <Sidebar />

        <section className="space-y-6">
          <div className="rounded-[2rem] border border-white/50 bg-white/60 p-8 shadow-xl backdrop-blur-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-plum">Library</p>
            <h1 className="mt-3 text-4xl font-black text-slate-900">Your poems</h1>
            <p className="mt-3 text-slate-600">Every poem you save lives here like a kept constellation.</p>
          </div>

          <PoemFilters search={search} setSearch={setSearch} />

          {loading && <Loader />}
          {error && <p className="text-rose-600">{error}</p>}
          {!loading && !error && <PoemGrid poems={filteredPoems} />}
        </section>
      </div>
    </AppShell>
  );
}