import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Lock, User, AlertCircle, ArrowLeft, UserPlus, Sparkles } from 'lucide-react';
import GlassCard from '../components/GlassCard.jsx';
import { motion } from 'framer-motion';

const AdminLogin = () => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleAuth = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!username.trim() || !password.trim()) {
      setError('Please fill in all fields');
      return;
    }

    if (isRegistering) {
      if (password !== confirmPassword) {
        setError('Passwords do not match');
        return;
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters long');
        return;
      }
    }

    setLoading(true);

    try {
      if (isRegistering) {
        const result = await register(username, password);
        if (result) {
          setSuccess('🎉 Admin Account Created Successfully! Logging in...');
          setTimeout(() => {
            navigate('/admin/dashboard');
          }, 1500);
        }
      } else {
        const result = await login(username, password);
        if (result) {
          navigate('/admin/dashboard');
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Authorization failed');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleMode = (mode) => {
    setIsRegistering(mode);
    setUsername('');
    setPassword('');
    setConfirmPassword('');
    setError('');
    setSuccess('');
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col justify-center items-center p-4 relative">
      {/* Back button */}
      <div className="absolute top-10 left-10">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-white uppercase tracking-widest transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Café
        </button>
      </div>

      <div className="absolute w-72 h-72 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      {/* Main card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <img src="/logo.svg" alt="Logo" className="w-16 h-16 mx-auto mb-3 animate-float" />
          <h2 className="text-2xl md:text-3xl font-black font-serif text-white tracking-tight">
            {isRegistering ? 'Admin Registration' : 'Admin Login'}
          </h2>
          <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest font-semibold">
            The Hungry Spot Café Management
          </p>
        </div>

        <GlassCard hover={false} className="p-8 border border-white/5 bg-white/2 shadow-2xl">
          {error && (
            <div className="p-3 mb-4 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="p-3 mb-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-center gap-2">
              <Sparkles className="w-4 h-4 flex-shrink-0" />
              <span>{success}</span>
            </div>
          )}

          <form onSubmit={handleAuth} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Username</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                  <User className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  required
                  placeholder="Enter username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-black/40 border border-white/10 text-sm text-white focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Password</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type="password"
                  required
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-black/40 border border-white/10 text-sm text-white focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            {isRegistering && (
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Confirm Password</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                    <UserPlus className="w-4 h-4" />
                  </span>
                  <input
                    type="password"
                    required
                    placeholder="Confirm password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-black/40 border border-white/10 text-sm text-white focus:outline-none focus:border-primary"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-primary hover:bg-primary-dark text-black font-black text-xs uppercase tracking-widest transition-all duration-300 hover:scale-[1.01] active:scale-95 shadow-md shadow-primary/10 cursor-pointer"
            >
              {loading
                ? (isRegistering ? 'Creating Account...' : 'Authenticating...')
                : (isRegistering ? 'Create Admin Account' : 'Authorize Login')}
            </button>
          </form>

          {/* Seed account notification */}
          {!isRegistering && (
            <div className="mt-6 pt-5 border-t border-white/5 text-[11px] text-gray-500 text-center leading-relaxed">
              💡 **Default Credentials Alert**:<br />
              Username: <span className="text-gray-300 font-mono">admin</span> & Password: <span className="text-gray-300 font-mono">adminpassword</span>
            </div>
          )}

          {/* Switch Mode Link */}
          <div className="mt-6 text-center text-xs">
            {isRegistering ? (
              <p className="text-gray-400">
                Already have an admin account?{' '}
                <button
                  type="button"
                  onClick={() => handleToggleMode(false)}
                  className="text-primary hover:underline font-bold focus:outline-none cursor-pointer"
                >
                  Sign In
                </button>
              </p>
            ) : (
              <p className="text-gray-400">
                New administrator?{' '}
                <button
                  type="button"
                  onClick={() => handleToggleMode(true)}
                  className="text-primary hover:underline font-bold focus:outline-none cursor-pointer"
                >
                  Register here
                </button>
              </p>
            )}
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
