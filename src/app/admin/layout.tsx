'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  FolderKanban,
  Image as ImageIcon,
  Inbox,
  FileText,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Lock,
  ShieldCheck,
  User,
  Plus,
} from 'lucide-react';
import { AuthService } from '@/services/AuthService';
import { RevaLogo } from '@/components/brand/RevaLogo';
import { useData } from '@/context/DataContext';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { enquiries } = useData();

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Login form state
  const [username, setUsername] = useState('admin@reva.com');
  const [password, setPassword] = useState('reva@2025');
  const [loginError, setLoginError] = useState('');

  const pendingEnquiriesCount = enquiries.filter((e) => e.status === 'pending').length;

  useEffect(() => {
    setIsAuthenticated(AuthService.isAuthenticated());
    setIsCheckingAuth(false);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const res = AuthService.login(username, password);
    if (res.success) {
      setIsAuthenticated(true);
    } else {
      setLoginError(res.message);
    }
  };

  const handleLogout = () => {
    AuthService.logout();
    setIsAuthenticated(false);
  };

  const menuItems = [
    { name: 'Overview', href: '/admin', icon: LayoutDashboard },
    { name: 'Products', href: '/admin/products', icon: Package },
    { name: 'Projects', href: '/admin/projects', icon: FolderKanban },
    {
      name: 'Enquiries',
      href: '/admin/enquiries',
      icon: Inbox,
      badge: pendingEnquiriesCount > 0 ? pendingEnquiriesCount : undefined,
    },
    { name: 'Media Library', href: '/admin/media', icon: ImageIcon },
    { name: 'Website Content', href: '/admin/content', icon: FileText },
    { name: 'Settings & Demo', href: '/admin/settings', icon: Settings },
  ];

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-[#2E6F5E] flex items-center justify-center text-[#E9D49B]">
        <div className="animate-pulse font-serif text-lg">Loading REVA Management Console...</div>
      </div>
    );
  }

  // If Not Authenticated, Show Elegant Presentation Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#235749] via-[#2E6F5E] to-[#4D947E] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-[#1E4B3E] border border-[#D5ECDF]/30 rounded-2xl shadow-2xl p-8 space-y-6 text-[#F5F0E4]">
          <div className="text-center space-y-3">
            <RevaLogo variant="full" theme="gold-on-dark" />
            <div className="pt-2">
              <span className="text-[11px] uppercase tracking-widest text-[#E9D49B] bg-[#E9D49B]/10 px-3 py-1 rounded-full border border-[#E9D49B]/20">
                Phase 1 Admin Portal
              </span>
            </div>
            <h2 className="text-xl font-serif text-white font-semibold pt-1">
              Management Console Login
            </h2>
            <p className="text-xs text-[#F5F0E4]/60">
              For presentation and client approval. Production database auth will be connected in Phase 2.
            </p>
          </div>

          {loginError && (
            <div className="p-3 rounded bg-red-900/60 border border-red-500/50 text-xs text-red-200">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#E9D49B] mb-1">
                Username / Email
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-[#1A4237] border border-[#E9D49B]/30 text-white text-sm focus:outline-none focus:border-[#E9D49B]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#E9D49B] mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-[#1A4237] border border-[#E9D49B]/30 text-white text-sm focus:outline-none focus:border-[#E9D49B]"
              />
            </div>

            <div className="bg-[#1A4237]/60 p-3 rounded border border-[#E9D49B]/15 text-[11px] text-[#E9D49B]/80 space-y-1">
              <p className="font-semibold text-[#E9D49B]">Default Client Presentation Credentials:</p>
              <p>Username: <code className="text-white">admin@reva.com</code></p>
              <p>Password: <code className="text-white">reva@2025</code></p>
              <p className="text-gray-400 italic">or username: <code className="text-white">kishor</code> / pass: <code className="text-white">reva2025</code></p>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#E9D49B] hover:bg-[#F4E7C5] text-[#2E6F5E] font-bold uppercase tracking-widest text-xs rounded-lg transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              <span>Enter Admin Dashboard</span>
            </button>
          </form>

          <div className="text-center pt-2">
            <Link
              href="/"
              className="text-xs text-[#E9D49B]/70 hover:text-white transition-colors flex items-center justify-center gap-1"
            >
              <span>← Back to Customer Website</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Authenticated Admin Dashboard Layout
  return (
    <div className="min-h-screen bg-[#F6FAF7] flex flex-col lg:flex-row text-gray-800">
      {/* Mobile Top Header */}
      <div className="lg:hidden bg-[#2E6F5E] text-white p-4 flex items-center justify-between border-b border-[#D5ECDF]/25">
        <RevaLogo variant="compact" theme="gold-on-dark" />
        <div className="flex items-center gap-2">
          <Link
            href="/"
            target="_blank"
            className="p-2 text-[#E9D49B] hover:text-white rounded"
            title="Preview Customer Site"
          >
            <ExternalLink className="w-5 h-5" />
          </Link>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 text-[#E9D49B] hover:text-white"
          >
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Desktop & Mobile Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-gradient-to-b from-[#2E6F5E] to-[#235749] text-[#F5F0E4] flex flex-col justify-between border-r border-[#D5ECDF]/25 transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          {/* Brand Logo Header */}
          <div className="p-6 border-b border-[#E9D49B]/15 text-center">
            <RevaLogo variant="full" theme="gold-on-dark" />
            <div className="mt-3 flex items-center justify-center gap-1.5 text-[10px] tracking-widest uppercase font-semibold text-[#E9D49B]/80 bg-[#2E6F5E] py-1 px-2.5 rounded-full border border-[#E9D49B]/20">
              <ShieldCheck className="w-3 h-3 text-[#E9D49B]" />
              <span>Admin Control Center</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1">
            {menuItems.map((item) => {
              const active = pathname === item.href;
              const IconComp = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all ${
                    active
                      ? 'bg-[#E9D49B] text-[#2E6F5E] shadow-md font-bold'
                      : 'text-[#F5F0E4]/75 hover:bg-[#2E6F5E] hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <IconComp className="w-4 h-4" />
                    <span>{item.name}</span>
                  </div>
                  {item.badge !== undefined && (
                    <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Profile & Actions */}
        <div className="p-4 border-t border-[#E9D49B]/15 space-y-3">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-center gap-2 w-full py-2 px-3 rounded bg-[#2E6F5E] hover:bg-[#4D947E] text-[#E9D49B] text-xs font-semibold tracking-wider uppercase transition-colors"
          >
            <span>View Live Website</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <div className="flex items-center justify-between pt-2 px-1 text-xs text-[#F5F0E4]/70">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-[#E9D49B] text-[#2E6F5E] flex items-center justify-center font-bold text-xs">
                KS
              </div>
              <div>
                <span className="text-white block font-medium leading-none">Mr. Kishor</span>
                <span className="text-[10px] text-[#E9D49B]">Founder</span>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="p-1.5 text-red-400 hover:text-red-300 rounded hover:bg-white/5 transition-colors"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Admin Content View */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto max-w-7xl">
        {children}
      </main>
    </div>
  );
}
