import AppShell from '../components/layout/AppShell';
import LoginForm from '../components/auth/LoginForm';

export default function Login() {
  return (
    <AppShell>
      <div className="flex min-h-[calc(100vh-120px)] items-center justify-center">
        <div className="w-full max-w-md rounded-[2rem] border border-white/50 bg-white/60 p-8 shadow-2xl backdrop-blur-xl">
          <div className="mb-6 space-y-2 text-center">
            <h1 className="text-3xl font-black text-plum">Welcome back</h1>
            <p className="text-sm text-slate-600">Enter your VerseVault world of flowers, stars, and poems.</p>
          </div>
          <LoginForm />
        </div>
      </div>
    </AppShell>
  );
}