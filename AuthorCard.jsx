export default function AuthorCard({ profile }) {
  return (
    <div className="rounded-[2rem] border border-white/50 bg-gradient-to-br from-slate-950 to-plum p-8 text-white shadow-2xl">
      <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white/20 text-4xl font-black">
        {profile?.displayName?.slice(0, 1) || 'V'}
      </div>
      <h1 className="mt-6 text-3xl font-black">{profile?.displayName || 'Verse Author'}</h1>
      <p className="mt-2 text-white/75">{profile?.title || 'Keeper of poems'}</p>
    </div>
  );
}