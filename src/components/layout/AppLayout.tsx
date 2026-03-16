import { ReactNode, useState } from 'react';
import { AppSidebar } from './AppSidebar';
import { AppHeader } from './AppHeader';
import { PenaltyOverlay } from '@/components/game/PenaltyOverlay';
import { cn } from '@/lib/utils';

export function AppLayout({ children }: { children: ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <div className={cn(
        "lg:block fixed inset-0 z-50 bg-background/80 backdrop-blur-sm lg:hidden",
        mobileMenuOpen ? "block" : "hidden"
      )} onClick={() => setMobileMenuOpen(false)} />

      <div className={cn(
        "lg:translate-x-0 transition-transform duration-300 z-50",
        mobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        <AppSidebar />
      </div>

      <div className="lg:ml-64 flex flex-col min-h-screen">
        <AppHeader onMobileMenuToggle={() => setMobileMenuOpen(!mobileMenuOpen)} />
        <main className="flex-1 p-4 lg:p-8 overflow-auto">
          {children}
        </main>
      </div>

      <PenaltyOverlay />
    </div>
  );
}
