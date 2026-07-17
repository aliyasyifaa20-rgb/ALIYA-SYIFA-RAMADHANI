import React, { useState, useEffect } from 'react';
import { Project } from '../types';
import { alyaApi } from '../lib/supabase';
import { FolderGit, Calendar, UserCheck, Search, Activity, BookOpen } from 'lucide-react';

interface ProjectsShowcaseProps {
  refreshTrigger?: number;
}

export default function ProjectsShowcase({ refreshTrigger = 0 }: ProjectsShowcaseProps) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    async function loadProjects() {
      setLoading(true);
      try {
        const fetched = await alyaApi.getProjects();
        setProjects(fetched);
      } catch (e) {
        console.error('Failed to load projects:', e);
      } finally {
        setLoading(false);
      }
    }
    loadProjects();
  }, [refreshTrigger]);

  // Extract unique categories for filtering
  const categories = ['Semua', ...Array.from(new Set(projects.map(p => p.category)))];

  // Filter projects by both category and search query
  const filteredProjects = projects.filter(proj => {
    const matchesCategory = selectedCategory === 'Semua' || proj.category === selectedCategory;
    const matchesSearch = proj.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          proj.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (proj.client_name && proj.client_name.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects-root" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl flex flex-col space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-900 bg-blue-100/50 px-3 py-1.5 rounded-full w-fit">
              REKAM JEJAK KASUS & PROYEK
            </span>
            <h2 className="font-serif text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Portofolio Solusi Hukum Unggulan
            </h2>
            <p className="font-sans text-sm text-slate-500 leading-relaxed">
              Daftar penanganan kasus hukum strategis, restrukturisasi korporat, pendaftaran HKI, dan pembelaan hak klien yang berhasil kami selesaikan secara paripurna.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full max-w-md md:w-80 shrink-0">
            <input
              type="text"
              placeholder="Cari kasus, klien, atau kata kunci..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-4 py-2.5 text-xs font-sans focus:border-blue-900 focus:bg-white focus:outline-none transition-all"
            />
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10 overflow-x-auto pb-2 border-b border-slate-100">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-5 py-2 text-xs font-semibold tracking-wide transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-blue-900 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects List Container */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-900 border-t-transparent" />
            <p className="text-slate-500 text-sm font-medium">Memuat rekam jejak kasus...</p>
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="text-center py-16 bg-slate-50 rounded-xl border border-dashed border-slate-200 max-w-lg mx-auto">
            <FolderGit className="h-12 w-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-800 font-serif text-lg font-bold">Tidak Ada Kasus Ditemukan</p>
            <p className="text-slate-500 text-xs mt-1 px-4">
              Kami tidak menemukan portofolio kasus yang cocok dengan kriteria "{selectedCategory}" atau kata kunci pencarian Anda.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((proj) => (
              <div 
                key={proj.id} 
                className="group flex flex-col justify-between overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:shadow-lg hover:border-blue-100 hover:scale-[1.01]"
              >
                {/* Project Image */}
                <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                  <img
                    src={proj.image_url || 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80'}
                    alt={proj.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      // Fallback if image fails to load
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80';
                    }}
                  />
                  <div className="absolute top-3 left-3">
                    <span className="rounded-full bg-slate-900/80 backdrop-blur-sm px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                      {proj.category}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className={`rounded-full px-3 py-1 text-[10px] font-bold tracking-wide flex items-center space-x-1 ${
                      proj.status === 'Selesai' 
                        ? 'bg-emerald-500/90 text-white' 
                        : 'bg-amber-500/90 text-white'
                    }`}>
                      <Activity className="h-2.5 w-2.5 mr-1 animate-pulse" />
                      {proj.status}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex-1 p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-serif text-lg font-extrabold text-slate-900 group-hover:text-blue-950 transition-colors line-clamp-2">
                      {proj.title}
                    </h3>
                    <p className="font-sans text-xs text-slate-500 leading-relaxed line-clamp-3">
                      {proj.description}
                    </p>
                  </div>

                  {/* Metadata Row */}
                  <div className="border-t border-slate-50 pt-4 grid grid-cols-2 gap-3 text-[11px] font-medium text-slate-500">
                    <div className="flex items-center space-x-1.5 truncate">
                      <UserCheck className="h-3.5 w-3.5 text-blue-900 shrink-0" />
                      <span className="truncate" title={proj.client_name || 'Klien Konfidensial'}>
                        {proj.client_name || 'Konfidensial'}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1.5 justify-end">
                      <Calendar className="h-3.5 w-3.5 text-blue-900 shrink-0" />
                      <span>{proj.date_completed ? new Date(proj.date_completed).toLocaleDateString('id-ID', { year: 'numeric', month: 'short' }) : 'Berjalan'}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
