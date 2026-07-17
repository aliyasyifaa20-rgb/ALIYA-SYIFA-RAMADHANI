import React, { useState, useEffect } from 'react';
import { Article } from '../types';
import { alyaApi } from '../lib/supabase';
import { BookOpen, Calendar, User, ArrowRight, X, Clock } from 'lucide-react';

export default function BlogSection() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);

  useEffect(() => {
    async function loadArticles() {
      setLoading(true);
      try {
        const data = await alyaApi.getArticles();
        setArticles(data);
      } catch (e) {
        console.error('Failed to load articles:', e);
      } finally {
        setLoading(false);
      }
    }
    loadArticles();
  }, []);

  return (
    <section id="blog-root" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-900 bg-blue-100/50 px-3 py-1.5 rounded-full w-fit mx-auto">
            EDUKASI HUKUM & WACANA
          </span>
          <h2 className="font-serif text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Wawasan Hukum Terpercaya
          </h2>
          <p className="font-sans text-sm text-slate-500 leading-relaxed">
            Kumpulan tulisan dan analisis hukum terbaru dari tim pengacara kami untuk membimbing Anda menghadapi dinamika regulasi di Indonesia.
          </p>
        </div>

        {/* Articles List */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-16 space-y-4">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-900 border-t-transparent" />
            <p className="text-slate-500 text-sm">Menyelaraskan indeks wacana...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {articles.map((article) => (
              <div 
                key={article.id}
                onClick={() => setActiveArticle(article)}
                className="group cursor-pointer bg-slate-50 rounded-xl p-6 border border-slate-100/60 shadow-sm flex flex-col md:flex-row gap-6 transition-all duration-300 hover:shadow-md hover:border-blue-100 hover:bg-white"
              >
                {/* Image */}
                <div className="md:w-1/3 aspect-[4/3] md:aspect-square rounded-lg overflow-hidden bg-slate-200 shrink-0">
                  <img
                    src={article.image_url}
                    alt={article.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-102"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80';
                    }}
                  />
                </div>

                {/* Text Summary */}
                <div className="flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-3 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                      <span className="text-blue-900 bg-blue-50 px-2 py-0.5 rounded">
                        {article.category}
                      </span>
                      <span>5 min read</span>
                    </div>

                    <h3 className="font-serif text-lg font-bold text-slate-900 group-hover:text-blue-900 transition-colors line-clamp-2 leading-snug">
                      {article.title}
                    </h3>

                    <p className="font-sans text-xs text-slate-500 leading-relaxed line-clamp-2">
                      {article.excerpt}
                    </p>
                  </div>

                  {/* Footer Row */}
                  <div className="border-t border-slate-200/50 pt-3 flex items-center justify-between text-[11px] text-slate-400">
                    <span className="truncate max-w-[120px] font-medium text-slate-600">
                      Oleh: {article.author}
                    </span>
                    <span className="flex items-center text-blue-900 font-semibold group-hover:underline">
                      Baca Selengkapnya
                      <ArrowRight className="h-3 w-3 ml-1" />
                    </span>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

        {/* Modal: Full Article Reader */}
        {activeArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <div className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-2xl bg-white p-6 sm:p-10 shadow-2xl border border-slate-100 fade-in">
              
              {/* Close Button */}
              <button
                onClick={() => setActiveArticle(null)}
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-slate-100 bg-slate-50 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800"
                aria-label="Tutup Artikel"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Reader Content */}
              <div className="space-y-6">
                
                {/* Meta */}
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">
                  <span className="rounded bg-blue-900 px-2.5 py-1 text-[10px] text-white">
                    {activeArticle.category}
                  </span>
                  <span className="flex items-center space-x-1">
                    <Clock className="h-3.5 w-3.5 text-blue-900" />
                    <span>Edisi 2026</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <User className="h-3.5 w-3.5 text-blue-900" />
                    <span className="text-slate-600">Penulis: {activeArticle.author}</span>
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-serif text-2xl sm:text-3.5xl font-extrabold text-slate-900 leading-tight">
                  {activeArticle.title}
                </h3>

                {/* Image */}
                <div className="aspect-[21/9] w-full overflow-hidden rounded-xl bg-slate-100 shadow-inner">
                  <img
                    src={activeArticle.image_url}
                    alt={activeArticle.title}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80';
                    }}
                  />
                </div>

                {/* Body Content (Render paragraph by paragraph or parse basic markdown headings/bullets) */}
                <div className="font-sans text-sm sm:text-base text-slate-700 leading-relaxed space-y-4 border-t border-slate-100 pt-6">
                  {activeArticle.content.split('\n\n').map((paragraph, index) => {
                    if (paragraph.startsWith('### ')) {
                      return (
                        <h4 key={index} className="font-serif text-lg sm:text-xl font-bold text-slate-900 pt-4 pb-1">
                          {paragraph.replace('### ', '')}
                        </h4>
                      );
                    }
                    if (paragraph.startsWith('1. ') || paragraph.startsWith('- ')) {
                      return (
                        <ul key={index} className="list-disc pl-5 space-y-2.5 text-slate-600 text-sm sm:text-base my-3">
                          {paragraph.split('\n').map((li, idx) => (
                            <li key={idx} className="leading-relaxed">
                              {li.replace(/^\d+\.\s+|^-\s+/, '')}
                            </li>
                          ))}
                        </ul>
                      );
                    }
                    return (
                      <p key={index} className="text-justify">
                        {paragraph}
                      </p>
                    );
                  })}
                </div>

                {/* Author footer card */}
                <div className="mt-10 rounded-xl bg-slate-50 p-6 border border-slate-100 flex items-center space-x-4">
                  <div className="h-12 w-12 rounded-full bg-blue-900 text-white flex items-center justify-center font-serif text-xl font-bold">
                    {activeArticle.author.charAt(0)}
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-sans">Didata oleh Tim Advokasi</p>
                    <p className="text-sm font-bold text-slate-900 font-serif">{activeArticle.author}</p>
                    <p className="text-xs text-slate-500 font-sans">Konsultan Senior Alya Law Firm</p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
