import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Input from '../common/Input';
import Button from '../common/Button';
import useAuth from '../../hooks/useAuth';

export default function LoginForm() {
  const navigate = useNavigate();
  const { login, loading } = useAuth();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    const result = await login(formData);

    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.message);
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <Input label="Email" type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
      <Input label="Password" type="password" required value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} />
      {error && <p className="text-sm text-rose-600">{error}</p>}
      <Button type="submit" className="w-full bg-plum text-white shadow-glow">
        {loading ? 'Signing in...' : 'Login'}
      </Button>
      <p className="text-center text-sm text-slate-600">
        New here? <Link to="/signup" className="font-semibold text-plum">Create an account</Link>
      </p>
    </form>
  );
}