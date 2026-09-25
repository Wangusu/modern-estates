import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Logo from '../../components/Logo';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const from = location.state?.from?.pathname || '/admin';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream p-6">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <Link to="/">
            <Logo />
          </Link>
        </div>

        {/* Card */}
        <div className="bg-white p-10 rounded-lg shadow-xl">
          <h1 className="font-serif text-3xl text-charcoal text-center mb-2">
            Admin Login
          </h1>
          <div className="divider-gold mx-auto mb-8" />

          {error && (
            <div className="bg-red-100 text-red-700 p-4 rounded mb-6 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                className="w-full border border-gray-300 px-4 py-3 text-sm focus:border-gold focus:outline-none rounded-sm"
                placeholder="admin@modernestates.co.tz"
              />
            </div>

            <div>
              <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                className="w-full border border-gray-300 px-4 py-3 text-sm focus:border-gold focus:outline-none rounded-sm"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gold hover:bg-gold-dark text-white py-3.5 text-sm font-medium tracking-widest uppercase transition-colors rounded-sm disabled:opacity-50"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-200 text-center">
            <Link to="/" className="text-xs text-gray-500 hover:text-gold tracking-widest uppercase">
              ← Back to Site
            </Link>
          </div>
        </div>

        {/* Dev hint */}
        <p className="text-center text-xs text-gray-400 mt-6">
          Default: admin@modernestates.co.tz / ChangeMe123!
        </p>
      </div>
    </div>
  );
}