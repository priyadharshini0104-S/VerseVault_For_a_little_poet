export default function PoemFilters({ search, setSearch }) {
  return (
    <div className="rounded-[1.5rem] border border-white/50 bg-white/60 p-4 shadow-lg backdrop-blur-xl">
      <input
        className="w-full rounded-2xl border border-white/50 bg-white/80 px-4 py-3 outline-none focus:border-plum"
        placeholder="Search poems by title or mood..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}