import { Link, useRouterState } from '@tanstack/react-router';
import { Activity, ClipboardList, PlusCircle, Home } from 'lucide-react';

export default function Layout({ children }: { children: React.ReactNode }) {
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const navLinks = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/new-prescription', label: 'New Prescription', icon: PlusCircle },
    { to: '/history', label: 'History', icon: ClipboardList },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="bg-clinic-primary text-white shadow-md print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo & Clinic Name */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="flex items-center justify-center w-10 h-10 bg-white/20 rounded-lg group-hover:bg-white/30 transition-colors">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <p className="font-bold text-base leading-tight tracking-tight">Pammit Healthcare</p>
                <p className="text-xs text-clinic-light/80 leading-tight">Physiotherapy Clinic, Paprola</p>
              </div>
            </Link>

            {/* Navigation */}
            <nav className="flex items-center gap-1">
              {navLinks.map(({ to, label, icon: Icon }) => {
                const isActive = currentPath === to;
                return (
                  <Link
                    key={to}
                    to={to}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'text-white/80 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden md:inline">{label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-clinic-dark text-white/70 py-6 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-clinic-accent" />
              <span className="text-sm font-medium text-white">Pammit Healthcare Physiotherapy Clinic</span>
              <span className="text-sm">— Paprola, Himachal Pradesh</span>
            </div>
            <div className="text-xs text-white/50">
              © {new Date().getFullYear()} Pammit Healthcare. All rights reserved.
            </div>
            <div className="text-xs text-white/50">
              Built with{' '}
              <span className="text-clinic-accent">♥</span>{' '}
              using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'pammit-healthcare')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-clinic-accent hover:underline"
              >
                caffeine.ai
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
