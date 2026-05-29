export default function Button({ children, className = '', ...props }) {
  return (
    <button
      className={`inline-flex items-center justify-center rounded-full px-5 py-3 font-semibold transition hover:-translate-y-0.5 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}