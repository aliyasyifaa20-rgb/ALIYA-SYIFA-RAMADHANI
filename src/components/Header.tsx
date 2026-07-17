import React, { useState } from 'react';
import { Scale, Menu, X, Shield, Lock } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenDashboard: () => void;
  isLoggedIn: boolean;
  onLogout: () => void;
}

export default function Header({ activeTab, setActiveTab, onOpenDashboard, isLoggedIn, onLogout }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Beranda' },
    { id: 'practice', label: 'Bidang Keahlian' },
    { id: 'projects', label: 'Portofolio Kasus' },
    { id: 'team', label: 'Tim Advokat' },
    { id: 'blog', label: 'Edukasi Hukum' },
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setIsOpen(false);
  };

  return (
    <header id="header-root" className="sticky top-0 z-50 w-full border-b border-blue-100 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-12">
        {/* Brand Logo */}
        <div 
          id="brand-logo-container" 
          className="flex cursor-pointer items-center space-x-3 transition-opacity hover:opacity-90"
          onClick={() => handleNavClick('home')}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-900 text-white shadow-md">
            <Scale className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-serif text-xl font-bold tracking-tight text-blue-950 sm:text-2xl">
              ALYA <span className="font-sans font-light text-blue-600">LAW FIRM</span>
            </h1>
            <p className="font-sans text-[10px] uppercase tracking-widest text-slate-400">Integrity & Justice</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav id="desktop-nav" className="hidden lg:flex items-center space-x-8">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`relative font-sans text-sm font-medium tracking-wide transition-colors duration-200 py-2 ${
                activeTab === item.id 
                  ? 'text-blue-900' 
                  : 'text-slate-600 hover:text-blue-800'
              }`}
            >
              {item.label}
              {activeTab === item.id && (
                <span className="absolute bottom-0 left-0 h-[2px] w-full bg-blue-900 rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Desktop CTA / Admin Link */}
        <div className="hidden lg:flex items-center space-x-4">
          <button
            onClick={() => {
              setActiveTab('contact');
              setIsOpen(false);
            }}
            className="rounded-lg bg-blue-900 px-5 py-2.5 font-sans text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-blue-800 hover:shadow-md"
          >
            Konsultasi Gratis
          </button>

          {isLoggedIn ? (
            <div className="flex items-center space-x-2 border-l border-slate-200 pl-4">
              <button
                onClick={onOpenDashboard}
                className="flex items-center space-x-1.5 text-xs font-semibold text-blue-900 hover:text-blue-800"
              >
                <Shield className="h-4 w-4" />
                <span>Dashboard</span>
              </button>
              <button
                onClick={onLogout}
                className="text-xs text-rose-600 hover:text-rose-700 font-medium"
              >
                Keluar
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenDashboard}
              className="flex items-center space-x-1.5 border-l border-slate-200 pl-4 text-xs font-medium text-slate-500 hover:text-blue-900 transition-colors"
              title="Login Admin"
            >
              <Lock className="h-4 w-4" />
              <span>Admin Login</span>
            </button>
          )}
        </div>

        {/* Mobile Hamburguer Toggle */}
        <div className="flex items-center lg:hidden space-x-4">
          {isLoggedIn && (
            <button
              onClick={onOpenDashboard}
              className="flex items-center space-x-1 text-xs font-bold text-blue-900"
            >
              <Shield className="h-4 w-4" />
              <span>Dashboard</span>
            </button>
          )}
          
          <button
            id="mobile-menu-toggle"
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isOpen && (
        <div id="mobile-nav-drawer" className="lg:hidden border-t border-slate-100 bg-white px-6 py-6 shadow-lg fade-in">
          <div className="flex flex-col space-y-4">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-left font-sans text-base font-semibold py-2.5 border-b border-slate-50 transition-colors ${
                  activeTab === item.id ? 'text-blue-900 pl-2 border-l-2 border-blue-900' : 'text-slate-600 hover:text-blue-800'
                }`}
              >
                {item.label}
              </button>
            ))}
            
            <button
              onClick={() => handleNavClick('contact')}
              className={`text-left font-sans text-base font-semibold py-2.5 border-b border-slate-50 transition-colors ${
                activeTab === 'contact' ? 'text-blue-900 pl-2 border-l-2 border-blue-900' : 'text-slate-600 hover:text-blue-800'
              }`}
            >
              Hubungi Kami
            </button>

            <div className="pt-4 flex flex-col space-y-3">
              <button
                onClick={() => {
                  setIsOpen(false);
                  setActiveTab('contact');
                }}
                className="w-full text-center rounded-lg bg-blue-900 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-800"
              >
                Konsultasi Sekarang
              </button>
              
              {!isLoggedIn ? (
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onOpenDashboard();
                  }}
                  className="w-full text-center rounded-lg border border-slate-200 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50 flex items-center justify-center space-x-1.5"
                >
                  <Lock className="h-4 w-4" />
                  <span>Portal Admin</span>
                </button>
              ) : (
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onLogout();
                  }}
                  className="w-full text-center rounded-lg border border-rose-200 text-rose-600 py-3 text-sm font-medium hover:bg-rose-50"
                >
                  Keluar dari Admin
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
