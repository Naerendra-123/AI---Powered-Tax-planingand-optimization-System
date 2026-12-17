import { Link, useLocation } from 'react-router-dom';
import { ShieldCheck, Menu, Sparkles, ArrowRight } from 'lucide-react';
import GlassButton from './GlassButton';

export default function GlassNavbar({ onToggleSidebar, showSidebarToggle = false }) {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  return (
    <header className="sticky top-0 z-40 glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {showSidebarToggle && (
            <button
              type="button"
              onClick={onToggleSidebar}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] text-[#F5F7FF] transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#4DA3FF] to-[#9B7BFF] flex items-center justify-center text-[#080D1B] shadow-[0_0_20px_-4px_rgba(77,163,255,0.65)] group-hover:scale-105 transition-transform">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <span className="font-display font-bold text-base tracking-tight text-[#F5F7FF] block leading-none">
                VeriSight AI
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#38DDF5] font-medium">
                Fact Verification
              </span>
            </div>
          </Link>
        </div>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          <Link
            to="/"
            className={`px-3.5 py-2 rounded-xl text-sm transition-colors ${
              isLanding ? 'text-[#F5F7FF] bg-white/[0.08]' : 'text-[#AAB5CC] hover:text-[#F5F7FF] hover:bg-white/[0.05]'
            }`}
          >
            Home
          </Link>
          <Link
            to="/dashboard"
            className={`px-3.5 py-2 rounded-xl text-sm transition-colors ${
              location.pathname === '/dashboard'
                ? 'text-[#F5F7FF] bg-white/[0.08]'
                : 'text-[#AAB5CC] hover:text-[#F5F7FF] hover:bg-white/[0.05]'
            }`}
          >
            Dashboard
          </Link>
          <Link
            to="/analyze"
            className={`px-3.5 py-2 rounded-xl text-sm transition-colors ${
              location.pathname === '/analyze'
                ? 'text-[#F5F7FF] bg-white/[0.08]'
                : 'text-[#AAB5CC] hover:text-[#F5F7FF] hover:bg-white/[0.05]'
            }`}
          >
            Verify Image
          </Link>
          <Link
            to="/history"
            className={`px-3.5 py-2 rounded-xl text-sm transition-colors ${
              location.pathname === '/history'
                ? 'text-[#F5F7FF] bg-white/[0.08]'
                : 'text-[#AAB5CC] hover:text-[#F5F7FF] hover:bg-white/[0.05]'
            }`}
          >
            History
          </Link>
          <Link
            to="/methodology"
            className={`px-3.5 py-2 rounded-xl text-sm transition-colors ${
              location.pathname === '/methodology'
                ? 'text-[#F5F7FF] bg-white/[0.08]'
                : 'text-[#AAB5CC] hover:text-[#F5F7FF] hover:bg-white/[0.05]'
            }`}
          >
            Methodology
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          {isLanding ? (
            <Link to="/analyze">
              <GlassButton size="sm">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Start Fact Checking</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </GlassButton>
            </Link>
          ) : (
            <Link to="/analyze">
              <GlassButton size="sm">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">New Verification</span>
                <span className="sm:hidden">Verify</span>
              </GlassButton>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
