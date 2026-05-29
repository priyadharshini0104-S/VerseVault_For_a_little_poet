import formatDate from '../../utils/formatDate';
import truncateText from '../../utils/truncateText';

export default function PoemCard({ poem }) {
  return (
    <article className="rounded-[1.75rem] border border-white/50 bg-white/70 p-5 shadow-lg backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-glow">
      <div className="mb-3 flex items-center justify-between">
        <span className="rounded-full bg-rose/60 px-3 py-1 text-xs font-semibold text-slate-700">{poem.mood}</span>
        <span className="text-xs text-slate-500">{formatDate(poem.createdAt)}</span>
      </div>
      <h3 className="text-xl font-bold text-slate-900">{poem.title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">{truncateText(poem.content, 180)}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {poem.tags?.map((tag) => (
          <span key={tag} className="rounded-full bg-plum/10 px-3 py-1 text-xs font-medium text-plum">
            #{tag}
          </span>
        ))}
      </div>
    </article>
  );
}