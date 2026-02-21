import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MdArrowBack, MdConstruction } from 'react-icons/md';

const ComingSoon = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-8 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="glass p-12 rounded-2xl border border-primary/20 flex flex-col items-center max-w-lg z-10 shadow-2xl">
        <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-6 animate-pulse">
          <MdConstruction className="text-5xl text-primary" />
        </div>

        <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">
          Module Unavailable
        </h1>
        <p className="text-slate-400 mb-8 leading-relaxed">
          The requested cryptographic module is currently under development.
          This section of the TeleGuard Infinite ecosystem will be available in the next protocol update.
        </p>

        <button
          onClick={() => navigate('/vault')}
          className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-background-dark font-bold py-3 px-8 rounded-xl transition-all shimmer-glow"
        >
          <MdArrowBack />
          <span>Return to Vault</span>
        </button>
      </div>
    </div>
  );
};

export default ComingSoon;
