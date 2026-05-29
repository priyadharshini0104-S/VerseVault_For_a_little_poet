export default function FloatingPetals() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      {Array.from({ length: 10 }).map((_, index) => (
        <span
          key={index}
          className="absolute text-2xl text-rose-300/60 animate-float"
          style={{
            left: `${index * 10}%`,
            top: `${(index * 9) % 80}%`,
            animationDelay: `${index * 0.6}s`
          }}
        >
          ❋
        </span>
      ))}
    </div>
  );
}