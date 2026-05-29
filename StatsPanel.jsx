export default function StatsPanel() {
  const items = [
    ['Poems', '24'],
    ['Followers', '132'],
    ['Collections', '6']
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map(([label, value]) => (
        <div key={label} className="rounded-[1.5rem] bg-slate-900 p-5 text-white">
          <p className="text-sm text-white/70">{label}</p>
          <p className="mt-2 text-3xl font-black">{value}</p>
        </div>
      ))}
    </div>
  );
}