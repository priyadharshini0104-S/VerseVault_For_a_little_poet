import { useEffect, useState } from 'react';
import AppShell from '../components/layout/AppShell';
import Sidebar from '../components/layout/Sidebar';
import AuthorCard from '../components/profile/AuthorCard';
import ProfileHeader from '../components/profile/ProfileHeader';
import { getProfile } from '../services/profileService';

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getProfile();
        setProfile(data.profile);
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load profile.');
      }
    };

    fetchProfile();
  }, []);

  return (
    <AppShell>
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <Sidebar />

        <section className="space-y-6">
          <ProfileHeader />

          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
            <AuthorCard profile={profile} />

            <div className="rounded-[2rem] border border-white/50 bg-white/60 p-8 shadow-2xl backdrop-blur-xl">
              <h2 className="text-2xl font-black text-plum">Author profile</h2>
              {error && <p className="mt-4 text-rose-600">{error}</p>}
              <div className="mt-5 space-y-4 text-slate-700">
                <p><span className="font-semibold">Bio:</span> {profile?.bio || 'Write a few beautiful lines about yourself.'}</p>
                <p><span className="font-semibold">Favorite themes:</span> {profile?.favoriteThemes?.join(', ') || 'Moonlight, memory, rain'}</p>
                <p><span className="font-semibold">Location:</span> {profile?.location || 'Tamil Nadu'}</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}