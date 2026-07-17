import React from 'react';
import { Scale, Shield, Award, Users, CheckCircle, GraduationCap } from 'lucide-react';

export default function About() {
  const values = [
    {
      title: 'Integritas Tanpa Kompromi',
      description: 'Menjunjung tinggi standar etika profesi advokat dan kode etik hukum tertinggi dalam setiap sengketa maupun konsultasi bisnis.',
      icon: Shield
    },
    {
      title: 'Keahlian Spesialis Sektoral',
      description: 'Didukung oleh pengacara lulusan terbaik dengan spesialisasi mendalam di bidang korporasi, properti, HKI, hingga hukum siber.',
      icon: GraduationCap
    },
    {
      title: 'Klien Adalah Prioritas Utama',
      description: 'Merancang solusi hukum yang disesuaikan secara khusus dengan kepentingan strategis, efisiensi waktu, dan efektivitas biaya klien.',
      icon: Users
    }
  ];

  return (
    <section id="about-root" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        
        {/* Intro Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Left Column: Visual Accents */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-[400px] lg:max-w-none">
              <div className="absolute -bottom-4 -left-4 h-full w-full rounded-2xl border-2 border-dashed border-blue-200/50" />
              <div className="overflow-hidden rounded-2xl bg-slate-100 shadow-xl aspect-[4/3] sm:aspect-square">
                <img
                  src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80"
                  alt="Alya Law Firm Legal Integrity and Strategy Meeting"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Overlay Stat Card */}
              <div className="absolute -bottom-6 -right-6 bg-blue-900 text-white rounded-xl p-5 shadow-lg border border-blue-800 flex flex-col justify-center text-center">
                <span className="font-serif text-3xl font-extrabold text-blue-100">12+</span>
                <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-blue-200 mt-1">Tahun Pengabdian Hukum</span>
              </div>
            </div>
          </div>

          {/* Right Column: Text & Values */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <div className="inline-flex w-fit items-center space-x-2 rounded-full bg-blue-50 px-3.5 py-1.5 border border-blue-100 text-xs font-semibold text-blue-900">
              <Scale className="h-4 w-4" />
              <span>TENTANG ALYA LAW FIRM</span>
            </div>
            
            <h2 className="font-serif text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Dedikasi Penuh Mengamankan Hak & Kepatuhan Hukum Anda
            </h2>
            
            <p className="font-sans text-sm leading-relaxed text-slate-500 text-justify">
              Berdiri di pusat bisnis Jakarta, Alya Law Firm telah tumbuh menjadi salah satu kantor hukum butik terkemuka yang dipercaya oleh berbagai perusahaan multinasional, badan usaha milik negara, start-up, hingga individu dalam penyelesaian kasus-kasus kompleks.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start space-x-3 text-xs text-slate-600">
                <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0" />
                <span className="leading-relaxed"><strong>Keterwakilan Pengadilan Penuh:</strong> Memiliki izin beracara resmi dari PERADI di seluruh tingkatan pengadilan Republik Indonesia.</span>
              </div>
              <div className="flex items-start space-x-3 text-xs text-slate-600">
                <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0" />
                <span className="leading-relaxed"><strong>Pencegahan Risiko Preventif:</strong> Fokus kami tidak hanya menyelesaikan sengketa, melainkan merancang tata kelola bisnis guna mencegah terjadinya gugatan hukum sejak awal.</span>
              </div>
            </div>
          </div>

        </div>

        {/* Values Highlight Section */}
        <div className="mt-24 border-t border-slate-100 pt-16">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h3 className="font-serif text-2xl font-bold text-slate-900">Prinsip Fundamental Kami</h3>
            <p className="font-sans text-xs text-slate-400 mt-1">Tiga pilar dasar yang mendefinisikan standar pelayanan hukum di Alya Law Firm.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((val, idx) => {
              const IconComp = val.icon;
              return (
                <div 
                  key={idx}
                  className="bg-slate-50 border border-slate-100/60 p-6 rounded-2xl flex flex-col items-center text-center space-y-4 shadow-sm hover:bg-white hover:shadow-md transition-all duration-300"
                >
                  <div className="p-3 bg-blue-900 text-white rounded-xl">
                    <IconComp className="h-6 w-6" />
                  </div>
                  <h4 className="font-serif text-lg font-bold text-slate-900">{val.title}</h4>
                  <p className="font-sans text-xs text-slate-500 leading-relaxed">{val.description}</p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
