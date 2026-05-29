import { NavLink } from 'react-router-dom';

export default function MobileMenu() {
  return (
    <div className="fixed bottom-4 left-1/2 z-40 flex w-[92%] -translate-x-1/2 justify-around rounded-full border border-white/40 bg-white/70 p-3 backdrop-blur-xl lg:hidden">
      {[
        ['Dashboard', '/dashboard'],
        ['Write', '/write'],
        ['Library', '/library'],
        ['Profile', '/profile']
      ].map(([label, path]) => (
        <NavLink
          key={path}
          to={path}
          className={({ isActive }) =>
            `rounded-full px-4 py-2 text-sm font-semibold ${isActive ? 'bg-plum text-white' : 'text-slate-700'}`
          }
        >
          {label}
        </NavLink>
      ))}
    </div>
  );
}