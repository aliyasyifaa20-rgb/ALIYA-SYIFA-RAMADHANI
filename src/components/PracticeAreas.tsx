import React, { useState } from 'react';
import { Briefcase, ShieldAlert, Award, Home, Users, Landmark, ChevronDown, CheckCircle2 } from 'lucide-react';

interface PracticeArea {
  id: string;
  icon: React.ComponentType<any>;
  title: string;
  description: string;
  scope: string[];
}

export default function PracticeAreas() {
  const [expandedId, setExpandedId] = useState<string | null>('corp');

  const areas: PracticeArea[] = [
    {
      id: 'corp',
      icon: Briefcase,
      title: 'Hukum Bisnis & Korporasi',
      description: 'Pendampingan hukum komprehensif untuk pendirian usaha, merger & akuisisi, restrukturisasi perusahaan, hingga audit kepatuhan regulasi.',
      scope: [
        'Pendirian PT, CV, dan PMA (Penanaman Modal Asing)',
        'Legal Due Diligence (Uji Tuntas Hukum) & Audit Bisnis',
        'Penyusunan Kontrak Bisnis Domestik & Internasional',
        'Kepatuhan Korporasi & Tata Kelola Perusahaan yang Baik (GCG)'
      ]
    },
    {
      id: 'ip',
      icon: Award,
      title: 'Hak Kekayaan Intelektual (HKI)',
      description: 'Perlindungan menyeluruh untuk aset non-materiil bisnis Anda, meliputi pendaftaran, lisensi, hingga penindakan hukum pelanggar hak.',
      scope: [
        'Pendaftaran Merek Dagang, Logo, dan Hak Cipta',
        'Penyusunan Perjanjian Lisensi & Waralaba (Franchise)',
        'Pendaftaran Paten Teknologi & Desain Industri',
        'Pemberantasan Produk Tiruan & Litigasi HKI di Pengadilan Niaga'
      ]
    },
    {
      id: 'lit',
      icon: Landmark,
      title: 'Litigasi Perdata & Pidana',
      description: 'Pertahanan dan pembelaan hak hukum Anda di pengadilan dalam berbagai sengketa bisnis, wanprestasi, gugatan, hingga dakwaan pidana.',
      scope: [
        'Sengketa Kontrak & Wanprestasi Bisnis',
        'Pertahanan Kasus Pidana Khusus & Korupsi',
        'Mediasi, Arbitrase, dan Konsiliasi Alternatif Sengketa',
        'Eksekusi Jaminan, Jaminan Fidusia, dan Kepailitan (PKPU)'
      ]
    },
    {
      id: 'prop',
      icon: Home,
      title: 'Hukum Agraria & Properti',
      description: 'Mitigasi sengketa pertanahan, perizinan properti, sengketa sewa-menyewa, dan kepatuhan transaksi real estate bernilai tinggi.',
      scope: [
        'Pengecekan Sertifikat Tanah & Hak Guna Usaha/Bangunan',
        'Penyusunan Perjanjian Jual Beli Tanah & Bangunan (PPJB)',
        'Sengketa Tumpang Tindih Lahan di Badan Pertanahan Nasional (BPN)',
        'Struktur Hukum untuk Pembiayaan Proyek Real Estate'
      ]
    },
    {
      id: 'labor',
      icon: Users,
      title: 'Hukum Ketenagakerjaan',
      description: 'Perancangan hubungan industrial yang harmonis melalui penyusunan peraturan perusahaan yang sesuai regulasi ketenagakerjaan Indonesia.',
      scope: [
        'Pembuatan Peraturan Perusahaan (PP) & Perjanjian Kerja Bersama (PKB)',
        'Penyelesaian Perselisihan Hubungan Industrial (PHI)',
        'Skema Kompensasi PHK, Pesangon, dan Restrukturisasi Pekerja',
        'Legalitas Tenaga Kerja Asing (TKA) & Kepatuhan BPJS'
      ]
    },
    {
      id: 'cyber',
      icon: ShieldAlert,
      title: 'Hukum Siber & Perlindungan Data',
      description: 'Layanan terdepan untuk adaptasi regulasi digital, kepatuhan UU PDP (Perlindungan Data Pribadi), serta sengketa siber dan e-commerce.',
      scope: [
        'Audit Kepatuhan UU Perlindungan Data Pribadi (PDP)',
        'Penyusunan Syarat & Ketentuan (T&C) serta Kebijakan Privasi Web/App',
        'Mitigasi Sengketa Transaksi Elektronik & Kejahatan Keuangan Digital',
        'Legalitas Sertifikat Elektronik & Tanda Tangan Digital'
      ]
    }
  ];

  return (
    <section id="practice-root" className="bg-slate-50 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-900 bg-blue-100/50 px-3 py-1.5 rounded-full w-fit mx-auto">
            BIDANG KEAHLIAN
          </span>
          <h2 className="font-serif text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Layanan Hukum Berstandar Internasional
          </h2>
          <p className="font-sans text-sm text-slate-500 leading-relaxed">
            Advokat kami menguasai berbagai disiplin hukum untuk memberikan solusi preventif maupun resolutif yang presisi bagi bisnis Anda.
          </p>
        </div>

        {/* Bento/Accordion Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Practice Areas List */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {areas.map((area) => {
              const IconComp = area.icon;
              const isExpanded = expandedId === area.id;
              return (
                <div
                  key={area.id}
                  onClick={() => setExpandedId(area.id)}
                  className={`cursor-pointer rounded-xl p-6 transition-all duration-300 border text-left flex flex-col justify-between ${
                    isExpanded 
                      ? 'bg-blue-900 text-white shadow-lg border-blue-900 scale-[1.02]' 
                      : 'bg-white text-slate-800 shadow-sm border-slate-100 hover:border-blue-200 hover:shadow-md'
                  }`}
                >
                  <div className="space-y-4">
                    <div className={`p-3 rounded-lg w-fit ${
                      isExpanded ? 'bg-blue-800 text-white' : 'bg-blue-50 text-blue-900'
                    }`}>
                      <IconComp className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-bold leading-tight">{area.title}</h3>
                      <p className={`font-sans text-xs mt-2 leading-relaxed ${
                        isExpanded ? 'text-blue-100' : 'text-slate-500'
                      }`}>
                        {area.description}
                      </p>
                    </div>
                  </div>

                  <button 
                    className={`mt-4 flex items-center space-x-1 text-xs font-semibold ${
                      isExpanded ? 'text-white/95 hover:text-white' : 'text-blue-900 hover:text-blue-950'
                    }`}
                  >
                    <span>{isExpanded ? 'Dipilih' : 'Pelajari Detail'}</span>
                    <ChevronDown className={`h-3 w-3 transform transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Expanded Detail Box */}
          <div className="lg:col-span-1 bg-white rounded-xl p-8 shadow-md border border-slate-100 flex flex-col justify-between">
            {expandedId ? (() => {
              const selectedArea = areas.find(x => x.id === expandedId);
              if (!selectedArea) return null;
              const IconComp = selectedArea.icon;
              return (
                <div className="space-y-6 fade-in h-full flex flex-col justify-between">
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="p-3 bg-blue-900 text-white rounded-lg">
                        <IconComp className="h-6 w-6" />
                      </div>
                      <h3 className="font-serif text-xl font-bold text-slate-900">{selectedArea.title}</h3>
                    </div>

                    <p className="font-sans text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                      {selectedArea.description}
                    </p>

                    <div className="space-y-3 pt-2">
                      <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-blue-900">
                        Cakupan Layanan Kami:
                      </h4>
                      <ul className="space-y-2.5">
                        {selectedArea.scope.map((item, idx) => (
                          <li key={idx} className="flex items-start space-x-2 text-xs text-slate-600">
                            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-100 mt-6">
                    <p className="text-xs text-slate-400 font-sans italic leading-relaxed">
                      Butuh jasa konsultan spesifik terkait bidang di atas? Hubungi sekretariat hukum kami untuk penjelasan penawaran proposal legalitas formal.
                    </p>
                  </div>
                </div>
              );
            })() : (
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 space-y-2">
                <Landmark className="h-10 w-10 text-slate-300 animate-pulse" />
                <p className="font-sans text-sm">Pilih bidang keahlian di samping untuk melihat cakupan layanan hukum yang terperinci.</p>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
