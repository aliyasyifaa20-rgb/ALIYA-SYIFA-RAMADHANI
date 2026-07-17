import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import PracticeAreas from './components/PracticeAreas';
import ProjectsShowcase from './components/ProjectsShowcase';
import TeamSection from './components/TeamSection';
import BlogSection from './components/BlogSection';
import ConsultationForm from './components/ConsultationForm';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';
import { alyaApi } from './lib/supabase';
import { ArrowUp, Scale, Sparkles, MessageCircle } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [refreshTrigger, setRefreshTrigger] = useState<number>(0);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  // Check auth on load
  useEffect(() => {
    const user = alyaApi.getCurrentUser();
    if (user) {
      setIsLoggedIn(true);
    }

    // Scroll listener for "Back to top" button
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    alyaApi.logout();
    setIsLoggedIn(false);
    setActiveTab('home');
  };

  const handleRefreshProjects = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAFBCF]/10 flex flex-col justify-between selection:bg-blue-900 selection:text-white">
      
      {/* Dynamic Navigation Header */}
      {activeTab !== 'dashboard' && (
        <Header 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          onOpenDashboard={() => setActiveTab('dashboard')}
          isLoggedIn={isLoggedIn}
          onLogout={handleLogout}
        />
      )}

      {/* Main Workstation Router */}
      <main className="flex-grow">
        {activeTab === 'home' && (
          <div className="fade-in">
            {/* 1. Hero Welcome Suite */}
            <Hero 
              onContactClick={() => {
                setActiveTab('contact');
                const element = document.getElementById('contact-root');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              onExploreClick={() => {
                setActiveTab('projects');
                const element = document.getElementById('projects-root');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
            />

            {/* 2. Values and Credentials */}
            <About />

            {/* 3. Specialized Practice Sectors */}
            <PracticeAreas />

            {/* 4. Project Showcase */}
            <ProjectsShowcase refreshTrigger={refreshTrigger} />

            {/* 5. Team Advocates */}
            <TeamSection />

            {/* 6. Legal Education Articles */}
            <BlogSection />

            {/* 7. Consultation Submission */}
            <ConsultationForm />
          </div>
        )}

        {activeTab === 'practice' && (
          <div className="fade-in pt-6">
            <PracticeAreas />
            <ConsultationForm />
          </div>
        )}

        {activeTab === 'projects' && (
          <div className="fade-in pt-6">
            <ProjectsShowcase refreshTrigger={refreshTrigger} />
            <ConsultationForm />
          </div>
        )}

        {activeTab === 'team' && (
          <div className="fade-in pt-6">
            <TeamSection />
            <ConsultationForm />
          </div>
        )}

        {activeTab === 'blog' && (
          <div className="fade-in pt-6">
            <BlogSection />
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="fade-in pt-6">
            <ConsultationForm />
          </div>
        )}

        {activeTab === 'dashboard' && (
          <Dashboard 
            onBackToHome={() => setActiveTab('home')}
            isLoggedIn={isLoggedIn}
            setIsLoggedIn={setIsLoggedIn}
            onRefreshProjects={handleRefreshProjects}
          />
        )}
      </main>

      {/* Dynamic Footer */}
      {activeTab !== 'dashboard' && (
        <Footer setActiveTab={setActiveTab} />
      )}

      {/* Floating Call-to-action buttons for mobile optimization */}
      {activeTab !== 'dashboard' && (
        <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3">
          
          {/* Quick Chat/Consultation Shortcut */}
          <button
            onClick={() => {
              setActiveTab('contact');
              const el = document.getElementById('contact-root');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-900 text-white shadow-xl hover:bg-blue-800 hover:scale-105 active:scale-95 transition-all"
            title="Hubungi Kami"
            aria-label="Hubungi Kami"
          >
            <MessageCircle className="h-6 w-6 animate-pulse" />
          </button>

          {/* Smooth Scroll To Top */}
          {showScrollTop && (
            <button
              onClick={scrollToTop}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-700 shadow-lg border border-slate-100 hover:bg-slate-50 transition-all fade-in"
              title="Kembali ke atas"
              aria-label="Kembali ke atas"
            >
              <ArrowUp className="h-5 w-5" />
            </button>
          )}

        </div>
      )}

    </div>
  );
}
