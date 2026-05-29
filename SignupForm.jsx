import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Input from '../common/Input';
import Button from '../common/Button';
import useAuth from '../../hooks/useAuth';

export default function SignupForm() {
  const navigate = useNavigate();
  const { signup, loading } = useAuth();
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    const result = await signup(formData);

    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.message);
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <Input label="Name" type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
      <Input label="Email" type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
      <Input label="Password" type="password" minLength={6} required value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} />
      {error && <p className="text-sm text-rose-600">{error}</p>}
      <Button type="submit" className="w-full bg-plum text-white shadow-glow">
        {loading ? 'Creating...' : 'Create account'}
      </Button>
      <p className="text-center text-sm text-slate-600">
        Already have an account? <Link to="/login" className="font-semibold text-plum">Login</Link>
      </p>
    </form>
  );
}