import React, { useState, useEffect } from 'react';
import { Scale, Award, ShieldCheck, Briefcase, ChevronRight, Gavel, Camera, Loader2, RotateCcw } from 'lucide-react';
import { alyaApi } from '../lib/supabase';

interface HeroProps {
  onContactClick: () => void;
  onExploreClick: () => void;
}

export default function Hero({ onContactClick, onExploreClick }: HeroProps) {
  const DEFAULT_HERO_IMAGE = 'https://images.unsplash.com/photo-1505664194779-8bebcb95ae84?auto=format&fit=crop&w=800&q=80';
  
  const [heroImage, setHeroImage] = useState<string>(DEFAULT_HERO_IMAGE);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  useEffect(() => {
    const saved = localStorage.getItem('alya_hero_image');
    if (saved) {
      setHeroImage(saved);
    }
  }, []);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMsg('File harus berupa gambar (PNG, JPG, dll)');
      setTimeout(() => setErrorMsg(''), 5000);
      return;
    }

    try {
      setIsUploading(true);
      setErrorMsg('');
      const uploadedUrl = await alyaApi.uploadImage(file);
      setHeroImage(uploadedUrl);
      localStorage.setItem('alya_hero_image', uploadedUrl);
    } catch (err: any) {
      console.error('Gagal mengunggah foto:', err);
      setErrorMsg('Gagal mengunggah foto. Silakan coba lagi.');
      setTimeout(() => setErrorMsg(''), 5000);
    } finally {
      setIsUploading(false);
    }
  };

  const handleResetImage = () => {
    setHeroImage(DEFAULT_HERO_IMAGE);
    localStorage.removeItem('alya_hero_image');
    setErrorMsg('');
  };
  const stats = [
    { value: '98%', label: 'Tingkat Keberhasilan Kasus', icon: ShieldCheck },
    { value: '15+', label: 'Tahun Pengalaman Kolektif', icon: Award },
    { value: '650+', label: 'Klien Korporasi & Individu', icon: Briefcase },
    { value: 'Rp 2T+', label: 'Aset Klien Terselamatkan', icon: Gavel },
  ];

  return (
    <section id="hero-root" className="relative overflow-hidden bg-white py-20 lg:py-28">
      {/* Decorative ambient background elements */}
      <div className="absolute top-0 right-0 -z-10 h-96 w-96 rounded-full bg-blue-50/70 blur-3xl" />
      <div className="absolute bottom-0 left-0 -z-10 h-[500px] w-[500px] rounded-full bg-slate-50 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <div className="inline-flex w-fit items-center space-x-2 rounded-full bg-blue-50 px-3.5 py-1.5 border border-blue-100 text-xs font-semibold text-blue-900">
              <Scale className="h-4 w-4" />
              <span>KANTOR ADVOKAT & KONSULTAN HUKUM PREMIUM</span>
            </div>
            
            <h2 className="font-serif text-4xl font-extrabold leading-[1.1] text-slate-900 sm:text-5xl lg:text-6xl">
              Solusi Hukum Prima,<br />
              <span className="text-blue-900 italic font-semibold">Berdasarkan Integritas</span> & Profesionalisme
            </h2>
            
            <p className="max-w-xl font-sans text-base leading-relaxed text-slate-600 sm:text-lg">
              Alya Law Firm berkomitmen mendampingi setiap langkah strategis bisnis maupun perlindungan hukum Anda. Kami merancang strategi pembelaan terbaik guna mengamankan aset, kepatuhan bisnis, dan keadilan hakiki bagi setiap klien.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-3">
              <button
                onClick={onContactClick}
                className="inline-flex items-center justify-center rounded-lg bg-blue-900 px-6 py-3.5 font-sans text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-blue-800 hover:translate-y-[-1px]"
              >
                Jadwalkan Konsultasi Gratis
                <ChevronRight className="ml-2 h-4 w-4" />
              </button>
              <button
                onClick={onExploreClick}
                className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-6 py-3.5 font-sans text-sm font-semibold text-slate-700 transition-all duration-200 hover:bg-slate-50 hover:text-blue-950"
              >
                Lihat Rekam Jejak Kasus
              </button>
            </div>

            {/* Minor Trust Badge */}
            <p className="text-xs text-slate-400 font-sans">
              * Konsultasi awal bersifat rahasia dan dilindungi Undang-Undang Advokat No. 18 Tahun 2003.
            </p>
          </div>

          {/* Right Image/Graphic Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-[450px] lg:max-w-none">
              {/* Outer decorative box */}
              <div className="absolute -top-4 -left-4 h-full w-full rounded-2xl border-2 border-dashed border-blue-200/60" />
              
              {/* Main premium image with interactive Upload functionality */}
              <div className="relative overflow-hidden rounded-2xl bg-slate-100 shadow-2xl aspect-[4/3] sm:aspect-square group">
                <img
                  src={heroImage}
                  alt="Alya Law Firm Boardroom and Scales of Justice"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Uploading Spinner Overlay */}
                {isUploading && (
                  <div className="absolute inset-0 bg-blue-950/70 backdrop-blur-sm flex flex-col items-center justify-center text-white z-20">
                    <Loader2 className="h-8 w-8 animate-spin text-blue-300" />
                    <span className="text-xs font-sans font-medium mt-2 tracking-wide">Mengunggah Foto...</span>
                  </div>
                )}

                {/* Error Message Overlay */}
                {errorMsg && (
                  <div className="absolute bottom-16 left-4 right-4 bg-red-900/90 text-white text-[11px] py-1.5 px-3 rounded-lg border border-red-700/50 shadow-md text-center z-20 font-sans">
                    {errorMsg}
                  </div>
                )}

                {/* Hover / Direct Actions overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10">
                  <div className="flex items-center space-x-3">
                    <label 
                      htmlFor="hero-image-uploader" 
                      className="cursor-pointer flex items-center space-x-2 rounded-lg bg-blue-900 hover:bg-blue-800 px-3.5 py-2 text-xs font-semibold text-white shadow transition-all active:scale-95"
                    >
                      <Camera className="h-4 w-4" />
                      <span>Ganti Foto Kantor</span>
                    </label>
                    
                    {heroImage !== DEFAULT_HERO_IMAGE && (
                      <button
                        onClick={handleResetImage}
                        type="button"
                        className="flex items-center space-x-1 rounded-lg bg-white/10 hover:bg-white/20 px-3 py-2 text-xs font-semibold text-white backdrop-blur-sm border border-white/20 transition-all active:scale-95"
                        title="Reset ke gambar bawaan"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Reset</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Permanent subtle float label for touch/mobile devices or when not hovered */}
                <div className="absolute top-4 left-4 z-10 block group-hover:hidden transition-all">
                  <label 
                    htmlFor="hero-image-uploader" 
                    className="cursor-pointer flex items-center space-x-1.5 rounded-full bg-white/85 hover:bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-800 shadow-md backdrop-blur-sm border border-slate-100/50 transition-all"
                  >
                    <Camera className="h-3.5 w-3.5 text-blue-900" />
                    <span>Upload Foto</span>
                  </label>
                </div>
                
                <input 
                  type="file" 
                  id="hero-image-uploader" 
                  accept="image/*" 
                  className="hidden" 
                  onChange={handleFileChange} 
                />
              </div>

              {/* Float Badge 1 */}
              <div className="absolute -bottom-6 -right-6 hidden sm:flex items-center space-x-3 rounded-xl bg-white p-4 shadow-xl border border-slate-100">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-900">
                  <Scale className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-sans">Kantor Hukum Terdaftar</p>
                  <p className="text-xs font-bold text-slate-800 font-sans">Kemenkumham RI</p>
                </div>
              </div>

              {/* Float Badge 2 (Pro Bono) */}
              <div className="absolute -top-6 -right-6 hidden sm:flex items-center space-x-2 rounded-full bg-blue-900 px-4 py-2 shadow-lg text-white">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-semibold tracking-wide">Konsultasi Aktif 2026</span>
              </div>
            </div>
          </div>

        </div>

        {/* Executive Stats Banner */}
        <div className="mt-20 rounded-2xl border border-blue-50 bg-slate-50/50 p-8 shadow-sm backdrop-blur-sm">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, idx) => {
              const IconComp = stat.icon;
              return (
                <div key={idx} className="flex flex-col items-center text-center space-y-1">
                  <div className="mb-2 rounded-full bg-blue-100/60 p-2.5 text-blue-900">
                    <IconComp className="h-5 w-5" />
                  </div>
                  <span className="font-serif text-2xl font-bold text-blue-950 sm:text-3xl">{stat.value}</span>
                  <span className="font-sans text-xs font-medium text-slate-500 leading-tight">{stat.label}</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
