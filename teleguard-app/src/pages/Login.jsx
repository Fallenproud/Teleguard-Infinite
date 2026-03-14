import React from 'react';
import { MdShield, MdVpnKey, MdArrowForward, MdLock } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = () => {
    // Mock login - set auth state and redirect to vault
    login();
    navigate('/vault');
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen flex flex-col items-center justify-center overflow-hidden relative">
      <div className="absolute inset-0 z-0 bg-background-dark">
         {/* Mesh Gradient Background simulated with CSS or utility classes */}
         <div className="absolute inset-0 bg-[radial-gradient(at_0%_0%,rgba(19,109,236,0.15)_0,transparent_50%),radial-gradient(at_100%_100%,rgba(19,109,236,0.1)_0,transparent_50%)]"></div>
      </div>

      {/* Decorative background elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

      <main className="relative z-10 w-full max-w-md px-6 flex flex-col items-center">
        {/* Branding Header */}
        <div className="mb-12 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 mb-6 rounded-xl bg-primary/20 border border-primary/30 text-primary">
            <MdShield className="text-4xl" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2">
            TeleGuard <span className="text-primary">Infinite</span>
          </h1>
          <p className="text-slate-400 text-sm font-medium tracking-widest uppercase">
            Secure • Anonymous • Infinite
          </p>
        </div>

        {/* Central Login Card */}
        <div className="w-full glass-panel rounded-xl p-8 shadow-2xl border border-white/10 bg-white/5 backdrop-blur-2xl">
          <div className="flex flex-col space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-lg font-medium text-white">Welcome to the Network</h2>
              <p className="text-slate-400 text-xs">No email, no phone, just encryption.</p>
            </div>
            <div className="pt-4">
              <button
                onClick={handleLogin}
                className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-300 shadow-[0_0_20px_rgba(19,109,236,0.4)] flex items-center justify-center gap-3 group"
              >
                <MdVpnKey className="text-xl group-hover:scale-110 transition-transform" />
                <span>Generate Secure ID</span>
              </button>
            </div>
            <div className="relative flex items-center py-2">
              <div className="flex-grow border-t border-white/10"></div>
              <span className="flex-shrink mx-4 text-xs text-slate-500 uppercase tracking-widest">or</span>
              <div className="flex-grow border-t border-white/10"></div>
            </div>
            <div className="text-center">
              <a href="#" className="text-sm text-slate-400 hover:text-primary transition-colors duration-200 inline-flex items-center gap-2">
                <span>Restore from Private Key</span>
                <MdArrowForward className="text-sm" />
              </a>
            </div>
          </div>
        </div>

        {/* Secondary Info */}
        <div className="mt-12 flex flex-col items-center space-y-8">
          <div className="flex items-center space-x-2 px-4 py-2 rounded-full bg-white/5 border border-white/5">
            <MdLock className="text-primary text-xs" />
            <span className="text-[10px] text-slate-400 uppercase tracking-[0.2em] font-semibold">End-to-End Encrypted</span>
          </div>
          <div className="flex space-x-6">
            <a href="#" className="text-[11px] text-slate-500 hover:text-slate-300 transition-colors uppercase tracking-wider">Privacy Protocol</a>
            <a href="#" className="text-[11px] text-slate-500 hover:text-slate-300 transition-colors uppercase tracking-wider">Infrastructure</a>
            <a href="#" className="text-[11px] text-slate-500 hover:text-slate-300 transition-colors uppercase tracking-wider">Open Source</a>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Login;
