export default function Input({ label, ...props }) {
  return (
    <label className="space-y-2 text-sm text-slate-700">
      <span className="font-medium">{label}</span>
      <input
        className="w-full rounded-2xl border border-white/50 bg-white/80 px-4 py-3 outline-none transition focus:border-plum focus:bg-white"
        {...props}
      />
    </label>
  );
}