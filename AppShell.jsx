import Navbar from './Navbar';
import MobileMenu from './MobileMenu';
import FloralBackground from '../background/FloralBackground';
import StarField from '../background/StarField';
import FloatingPetals from '../background/FloatingPetals';

export default function AppShell({ children }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-cream text-slate-900">
      <FloralBackground />
      <StarField />
      <FloatingPetals />
      <div className="relative z-10">
        <Navbar />
        <main className="mx-auto max-w-7xl px-4 py-8 lg:px-8">{children}</main>
        <MobileMenu />
      </div>
    </div>
  );
}