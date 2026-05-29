import { Link, NavLink } from 'react-router-dom';
import { BookOpenText, Feather, LayoutDashboard, LogOut, UserCircle2 } from 'lucide-react';
import useAuth from '../../hooks/useAuth';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/write', label: 'Write', icon: Feather },
  { to: '/library', label: 'Library', icon: BookOpenText },
  { to: '/profile', label: 'Profile', icon: UserCircle2 }
];

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 border-b border-white/30 bg-white/40 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
        <Link to={isAuthenticated ? '/dashboard' : '/login'} className="text-2xl font-black tracking-wide text-plum">
          VerseVault
        </Link>

        {isAuthenticated ? (
          <nav className="hidden items-center gap-2 md:flex">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                    isActive ? 'bg-plum text-white shadow-glow' : 'text-slate-700 hover:bg-white/70'
                  }`
                }
              >
                <Icon size={16} />
                {label}
              </NavLink>
            ))}
          </nav>
        ) : (
          <div className="flex items-center gap-3 text-sm font-semibold">
            <Link to="/login" className="rounded-full px-4 py-2 text-slate-700 hover:bg-white/70">
              Login
            </Link>
            <Link to="/signup" className="rounded-full bg-plum px-4 py-2 text-white shadow-glow">
              Create account
            </Link>
          </div>
        )}

        {isAuthenticated && (
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
          >
            <LogOut size={16} />
            Logout
          </button>
        )}
      </div>
    </header>
  );
}