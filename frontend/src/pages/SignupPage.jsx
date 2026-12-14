import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const SignupPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('tenant');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const user = await register(name, email, password, role, phone);
      if (user.role === 'owner') {
        navigate('/owner');
      } else {
        navigate('/');
      }
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-10">
      <div className="bg-surface-container-lowest p-6 sm:p-8 rounded-3xl shadow-xl border border-surface-container-highest/20 space-y-5">
        
        <div className="text-center space-y-1.5">
          <h1 className="font-headline font-black text-2xl text-on-surface">Create Your Stayza Account</h1>
          <p className="text-xs text-on-surface-variant">Join thousands of students & hosts finding zero-brokerage stays.</p>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-error-container/40 border border-error/20 text-error text-xs font-semibold text-center">
            {error}
          </div>
        )}

        {/* Account Role Selector */}
        <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-surface-container-low">
          <button
            type="button"
            onClick={() => setRole('tenant')}
            className={`py-2 text-xs font-bold rounded-lg transition-all ${
              role === 'tenant'
                ? 'bg-primary text-on-primary shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            I am a Student / Tenant
          </button>
          <button
            type="button"
            onClick={() => setRole('owner')}
            className={`py-2 text-xs font-bold rounded-lg transition-all ${
              role === 'owner'
                ? 'bg-secondary text-on-secondary shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            I am a Host / Owner
          </button>
        </div>

        <form onSubmit={handleSignup} className="space-y-3.5">
          <div>
            <label className="block text-xs font-bold text-on-surface mb-1">Full Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Arjun Sharma"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-11 px-3.5 bg-surface-container-low rounded-xl text-sm text-on-surface border border-outline-variant/30 focus:ring-2 focus:ring-secondary/40 focus:outline-none"
            />
          </div>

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
            <label className="block text-xs font-bold text-on-surface mb-1">Phone Number</label>
            <input
              type="text"
              required
              placeholder="+91 98765 43210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full h-11 px-3.5 bg-surface-container-low rounded-xl text-sm text-on-surface border border-outline-variant/30 focus:ring-2 focus:ring-secondary/40 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-on-surface mb-1">Password</label>
            <input
              type="password"
              required
              minlength={6}
              placeholder="At least 6 characters"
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
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <div className="text-center text-xs text-on-surface-variant">
          Already have an account?{' '}
          <Link to="/login" className="text-secondary font-bold hover:underline">
            Log In
          </Link>
        </div>

      </div>
    </div>
  );
};

export default SignupPage;
