import { Link } from 'react-router-dom';
import AppShell from '../components/layout/AppShell';

export default function NotFound() {
  return (
    <AppShell>
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
        <h1 className="text-5xl font-black text-plum">404</h1>
        <p className="mt-4 text-slate-600">This page drifted away like an unfinished verse.</p>
        <Link to="/dashboard" className="mt-6 rounded-full bg-plum px-6 py-3 font-semibold text-white">
          Go back
        </Link>
      </div>
    </AppShell>
  );
}