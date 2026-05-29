export default function FloralBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-verse-gradient" />
      <div className="absolute -left-14 top-20 text-[180px] text-rose-300/40">✿</div>
      <div className="absolute right-6 top-40 text-[140px] text-plum/15">❀</div>
      <div className="absolute left-1/3 bottom-10 text-[160px] text-rose-200/30">✾</div>
      <div className="absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-plum/20 blur-3xl" />
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-rose/50 blur-3xl" />
    </div>
  );
}