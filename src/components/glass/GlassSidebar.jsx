import { NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LayoutDashboard,
  ScanSearch,
  History,
  FileText,
  BookOpenCheck,
  Settings,
  X,
  Cpu,
} from 'lucide-react';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Overview', Icon: LayoutDashboard },
  { to: '/analyze', label: 'New Analysis', Icon: ScanSearch },
  { to: '/history', label: 'Analysis History', Icon: History },
  { to: '/reports', label: 'Reports', Icon: FileText },
  { to: '/methodology', label: 'Methodology', Icon: BookOpenCheck },
  { to: '/settings', label: 'Settings', Icon: Settings },
];

function SidebarContent({ onClose }) {
  return (
    <div className="flex flex-col h-full justify-between p-4">
      <div>
        <div className="flex items-center justify-between px-2 mb-4 lg:hidden">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#AAB5CC]">
            Investigation Suite
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation drawer"
            className="p-1.5 rounded-xl bg-white/[0.06] text-[#AAB5CC] hover:text-[#F5F7FF]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="hidden lg:block px-3 mb-3 text-[11px] font-semibold uppercase tracking-widest text-[#77849E]">
          Workspace
        </p>

        <nav aria-label="Dashboard sidebar" className="space-y-1.5">
          {NAV_ITEMS.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#4DA3FF]/20 to-[#9B7BFF]/15 text-[#F5F7FF] border border-[#4DA3FF]/40 shadow-[0_0_20px_-6px_rgba(77,163,255,0.5)]'
                    : 'text-[#AAB5CC] hover:text-[#F5F7FF] hover:bg-white/[0.07] border border-transparent'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0 text-[#38DDF5]" aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="mt-6 p-4 rounded-2xl bg-white/[0.04] border border-white/[0.1]">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#38DDF5]">
          <Cpu className="w-4 h-4" aria-hidden="true" />
          <span>Multimodal Engine Active</span>
        </div>
        <p className="text-[11px] text-[#77849E] mt-1.5 leading-relaxed">
          EXIF forensics, ELA screening, NLP claim extraction & OSINT retrieval connected.
        </p>
      </div>
    </div>
  );
}

export default function GlassSidebar({ mobileOpen, onClose }) {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0">
        <div className="sticky top-20 glass-surface rounded-[22px] min-h-[calc(100vh-6.5rem)]">
          <SidebarContent onClose={() => {}} />
        </div>
      </aside>

      {/* Mobile Collapsible Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-[#050814]/75 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="relative z-10 w-72 max-w-[85vw] h-full glass-surface rounded-r-[24px] border-r border-white/[0.16]"
            >
              <SidebarContent onClose={onClose} />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
