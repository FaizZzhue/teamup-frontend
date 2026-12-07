import { motion } from 'framer-motion';
import { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { MobileBottomNav, MobileHeader } from '@/components/layout/MobileNav';
import { SidebarNav } from '@/components/layout/SidebarNav';
import { TopBar } from '@/components/layout/TopBar';
import { CommandPalette } from '@/components/reactbits/CommandPalette';
import { useAuth } from '@/hooks/useAuth';
import { useSidebarState } from '@/hooks/dashboard/useSidebarState';

export function AppLayout() {
  const { pengguna, logout } = useAuth();
  const { collapsed, toggle } = useSidebarState();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [commandOpen, setCommandOpen] = useState(false);

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div className="min-h-screen bg-canvas text-foreground lg:h-screen lg:overflow-hidden lg:p-5">
      <div className="mx-auto flex min-h-screen max-w-[1440px] gap-5 lg:h-full lg:min-h-0">
        <SidebarNav pengguna={pengguna} collapsed={collapsed} onLogout={handleLogout} />

        <div className="flex min-w-0 flex-1 flex-col overflow-hidden bg-background shadow-sm lg:h-full lg:rounded-[28px] lg:border lg:border-border/80">
          <TopBar pengguna={pengguna} sidebarCollapsed={collapsed} onToggleSidebar={toggle} onOpenCommand={() => setCommandOpen(true)} />
          <MobileHeader pengguna={pengguna} onOpenCommand={() => setCommandOpen(true)} onLogout={handleLogout} />
          <main className="flex-1 px-4 py-6 pb-24 sm:px-6 lg:overflow-y-auto lg:px-7 lg:py-6 lg:pb-8">
            <motion.div key={pathname} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2, ease: 'easeOut' }}>
              <Outlet />
            </motion.div>
          </main>
        </div>
      </div>

      <MobileBottomNav />
      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
    </div>
  );
}
