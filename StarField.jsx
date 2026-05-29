export default function StarField() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      {Array.from({ length: 24 }).map((_, index) => (
        <span
          key={index}
          className="absolute rounded-full bg-white/70 shadow-[0_0_12px_rgba(255,255,255,0.8)]"
          style={{
            width: index % 3 === 0 ? '8px' : '4px',
            height: index % 3 === 0 ? '8px' : '4px',
            left: `${(index * 13) % 100}%`,
            top: `${(index * 17) % 100}%`
          }}
        />
      ))}
      <div className="absolute left-1/2 top-1/4 text-5xl text-gold/70">✦</div>
      <div className="absolute right-1/4 top-1/2 text-4xl text-yellow-200/80">✧</div>
    </div>
  );
}