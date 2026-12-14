import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const user = await login(email, password);
      if (user.role === 'owner') {
        navigate('/owner');
      } else {
        navigate('/');
      }
    } catch (err) {
      setError(err.message || 'Invalid login credentials');
    } finally {
      setLoading(false);
    }
  };

  const fillQuickTenant = () => {
    setEmail('arjun@gmail.com');
    setPassword('password123');
  };

  const fillQuickOwner = () => {
    setEmail('rajesh.owner@gmail.com');
    setPassword('password123');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="bg-surface-container-lowest p-6 sm:p-8 rounded-3xl shadow-xl border border-surface-container-highest/20 space-y-6">
        
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-secondary text-on-secondary flex items-center justify-center font-headline font-black text-2xl mx-auto shadow-md">
            S
          </div>
          <h1 className="font-headline font-black text-2xl text-on-surface">Welcome Back to Stayza</h1>
          <p className="text-xs text-on-surface-variant">Log in to manage your saved stays, visit appointments & account.</p>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-error-container/40 border border-error/20 text-error text-xs font-semibold text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-on-surface mb-1">Email Address</label>
            <input
              type="email"
              required
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-11 px-3.5 bg-surface-container-low rounded-xl text-sm text-on-surface border border-outline-variant/30 focus:ring-2 focus:ring-secondary/40 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-on-surface mb-1">Password</label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-11 px-3.5 bg-surface-container-low rounded-xl text-sm text-on-surface border border-outline-variant/30 focus:ring-2 focus:ring-secondary/40 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 rounded-xl bg-primary text-on-primary font-headline font-bold text-sm shadow-md hover:opacity-95 active:scale-[0.99] transition-all"
          >
            {loading ? 'Logging in...' : 'Log In'}
          </button>
        </form>

        {/* Quick Test Login Fill Helper */}
        <div className="pt-2 border-t border-surface-container-highest/15 space-y-2">
          <p className="text-[11px] font-bold text-on-surface-variant text-center uppercase tracking-wider">Quick Demo Login</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={fillQuickTenant}
              className="py-1.5 px-2 rounded-lg bg-surface-container text-on-surface text-[11px] font-semibold hover:bg-surface-container-high transition-colors"
            >
              Demo Tenant
            </button>
            <button
              type="button"
              onClick={fillQuickOwner}
              className="py-1.5 px-2 rounded-lg bg-secondary-container/40 text-on-secondary-container text-[11px] font-bold hover:bg-secondary-container/70 transition-colors"
            >
              Demo Host Owner
            </button>
          </div>
        </div>

        <div className="text-center text-xs text-on-surface-variant">
          Don't have an account yet?{' '}
          <Link to="/signup" className="text-secondary font-bold hover:underline">
            Sign Up
          </Link>
        </div>

      </div>
    </div>
  );
};

export default LoginPage;
