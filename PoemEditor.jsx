import { useState } from 'react';
import Button from '../common/Button';
import { createPoem } from '../../services/poemService';
import { MOODS } from '../../utils/constants';

export default function PoemEditor() {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    mood: 'Dreamy',
    tags: ''
  });
  const [status, setStatus] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      await createPoem({
        title: formData.title,
        content: formData.content,
        mood: formData.mood,
        tags: formData.tags.split(',').map((tag) => tag.trim()).filter(Boolean)
      });

      setStatus('Poem saved successfully.');
      setFormData({ title: '', content: '', mood: 'Dreamy', tags: '' });
    } catch (error) {
      setStatus(error.response?.data?.message || 'Unable to save poem.');
    }
  };

  return (
    <section className="mx-auto max-w-4xl rounded-[2rem] border border-white/50 bg-white/60 p-8 shadow-2xl backdrop-blur-xl">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-plum">Writing room</p>
      <h1 className="mt-3 text-4xl font-black text-slate-900">Write a new poem</h1>

      <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
        <input
          className="w-full rounded-2xl border border-white/50 bg-white/80 px-5 py-4 text-lg outline-none focus:border-plum"
          placeholder="Poem title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
        />

        <div className="grid gap-4 md:grid-cols-2">
          <select
            className="rounded-2xl border border-white/50 bg-white/80 px-4 py-3 outline-none focus:border-plum"
            value={formData.mood}
            onChange={(e) => setFormData({ ...formData, mood: e.target.value })}
          >
            {MOODS.map((mood) => (
              <option key={mood}>{mood}</option>
            ))}
          </select>

          <input
            className="rounded-2xl border border-white/50 bg-white/80 px-4 py-3 outline-none focus:border-plum"
            placeholder="Tags: love, moon, rain"
            value={formData.tags}
            onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
          />
        </div>

        <textarea
          className="min-h-[320px] w-full rounded-[1.75rem] border border-white/50 bg-white/85 px-5 py-4 leading-8 outline-none focus:border-plum"
          placeholder="Let your words bloom here..."
          value={formData.content}
          onChange={(e) => setFormData({ ...formData, content: e.target.value })}
          required
        />

        {status && <p className="text-sm text-slate-700">{status}</p>}

        <Button type="submit" className="bg-plum text-white shadow-glow">
          Save poem
        </Button>
      </form>
    </section>
  );
}