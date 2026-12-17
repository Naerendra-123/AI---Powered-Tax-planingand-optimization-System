import { useState } from 'react';
import GlassNavbar from './glass/GlassNavbar';
import GlassSidebar from './glass/GlassSidebar';

export default function DashboardLayout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen relative flex flex-col">
      {/* Subtle decorative orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <div className="absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-[#4DA3FF]/10 blur-[120px]" />
        <div className="absolute bottom-0 right-1/5 w-[28rem] h-[28rem] rounded-full bg-[#9B7BFF]/10 blur-[130px]" />
      </div>

      <GlassNavbar showSidebarToggle onToggleSidebar={() => setMobileOpen(true)} />

      <div className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 flex gap-6">
        <GlassSidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
}
