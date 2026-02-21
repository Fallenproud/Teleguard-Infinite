import React from 'react';
import { NavLink } from 'react-router-dom';
import { MdSecurity, MdFolder, MdDescription, MdPermMedia, MdKey, MdMoveToInbox, MdVpnLock } from 'react-icons/md';

const Sidebar = () => {
  const navItems = [
    { name: 'All Files', icon: MdFolder, path: '/vault' },
    { name: 'Documents', icon: MdDescription, path: '/documents' },
    { name: 'Media', icon: MdPermMedia, path: '/media' },
    { name: 'Keys', icon: MdKey, path: '/keys' },
    { name: 'Received', icon: MdMoveToInbox, path: '/received' },
  ];

  return (
    <aside className="w-64 border-r border-vault-border bg-background-light dark:bg-background-dark/50 flex flex-col z-20 h-full">
      <div className="p-6 flex items-center space-x-3">
        <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
          <MdSecurity className="text-background-dark text-xl" />
        </div>
        <h1 className="text-xl font-bold tracking-tight text-white">
          TeleGuard
          <span className="text-primary tracking-widest text-xs ml-1 align-top">∞</span>
        </h1>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-4 py-3 rounded-lg font-medium transition-all group ${
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-slate-400 hover:bg-primary/5 hover:text-primary'
              }`
            }
          >
            <item.icon className="text-xl" />
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-6 border-t border-vault-border">
        <div className="flex justify-between text-xs mb-2 text-slate-400">
          <span>Vault Capacity</span>
          <span className="text-primary">1.2 GB / ∞</span>
        </div>
        <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-primary w-[15%] shimmer-glow"></div>
        </div>
        <div className="mt-6 flex items-center space-x-3 text-xs opacity-50 text-slate-400">
          <MdVpnLock className="text-sm" />
          <span>Encrypted Connection Active</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
