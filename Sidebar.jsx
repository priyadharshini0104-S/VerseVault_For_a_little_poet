import { NavLink } from 'react-router-dom';
import { BookOpenText, Feather, LayoutDashboard, UserCircle2 } from 'lucide-react';

const items = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/write', label: 'Write Poem', icon: Feather },
  { to: '/library', label: 'Library', icon: BookOpenText },
  { to: '/profile', label: 'Profile', icon: UserCircle2 }
];

export default function Sidebar() {
  return (
    <aside className="hidden w-72 rounded-[2rem] border border-white/40 bg-white/50 p-5 backdrop-blur-xl lg:block">
      <div className="space-y-2">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-2xl px-4 py-3 font-medium transition ${
                isActive ? 'bg-plum text-white' : 'text-slate-700 hover:bg-white/70'
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </div>
    </aside>
  );
}