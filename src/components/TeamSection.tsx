import React, { useState, useEffect } from 'react';
import { TeamMember } from '../types';
import { alyaApi } from '../lib/supabase';
import { Mail, GraduationCap, ArrowRight, ShieldCheck, Camera, Loader2 } from 'lucide-react';

export default function TeamSection() {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const [errorId, setErrorId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');

  useEffect(() => {
    async function loadTeam() {
      setLoading(true);
      try {
        const fetched = await alyaApi.getTeamMembers();
        setTeam(fetched);
      } catch (e) {
        console.error('Failed to load team:', e);
      } finally {
        setLoading(false);
      }
    }
    loadTeam();
  }, []);

  const handlePhotoUpload = async (memberId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorId(memberId);
      setErrorMsg('File harus berupa gambar (PNG, JPG, dll)');
      setTimeout(() => { setErrorId(null); setErrorMsg(''); }, 5000);
      return;
    }

    try {
      setUploadingId(memberId);
      setErrorId(null);
      setErrorMsg('');

      // Upload file via central API helper
      const uploadedUrl = await alyaApi.uploadImage(file);

      // Update the team member model in the backend/local DB
      await alyaApi.updateTeamMember(memberId, { image_url: uploadedUrl });

      // Refresh local component state
      const fetched = await alyaApi.getTeamMembers();
      setTeam(fetched);
    } catch (err: any) {
      console.error('Gagal mengunggah foto profil:', err);
      setErrorId(memberId);
      setErrorMsg('Gagal mengunggah foto.');
      setTimeout(() => { setErrorId(null); setErrorMsg(''); }, 5000);
    } finally {
      setUploadingId(null);
    }
  };

  return (
    <section id="team-root" className="bg-slate-50 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 flex flex-col space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-900 bg-blue-100/50 px-3 py-1.5 rounded-full w-fit mx-auto">
            TIM ADVOKAT KAMI
          </span>
          <h2 className="font-serif text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Didukung Oleh Praktisi Hukum Berpengalaman
          </h2>
          <p className="font-sans text-sm text-slate-500 leading-relaxed">
            Advokat dan konsultan hukum kami merupakan lulusan universitas terbaik dengan spesialisasi mendalam dan komitmen profesional yang tak tergoyahkan.
          </p>
        </div>

        {/* Team List Container */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-16 space-y-4">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-900 border-t-transparent" />
            <p className="text-slate-500 text-sm">Menghubungi kantor rekan...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member) => (
              <div 
                key={member.id}
                className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-lg transition-shadow duration-300"
              >
                {/* Photo & Role Header */}
                <div className="relative aspect-[4/5] bg-slate-100 overflow-hidden group">
                  <img
                    src={member.image_url}
                    alt={member.name}
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-102"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80';
                    }}
                  />

                  {/* Uploading Spinner Overlay */}
                  {uploadingId === member.id && (
                    <div className="absolute inset-0 bg-blue-950/70 backdrop-blur-sm flex flex-col items-center justify-center text-white z-20">
                      <Loader2 className="h-6 w-6 animate-spin text-blue-300" />
                      <span className="text-[10px] font-sans font-medium mt-2 tracking-wide text-center px-4">Mengunggah...</span>
                    </div>
                  )}

                  {/* Error Message Overlay */}
                  {errorId === member.id && errorMsg && (
                    <div className="absolute top-4 left-4 right-4 bg-red-900/95 text-white text-[10px] py-1.5 px-3 rounded-lg border border-red-700/50 shadow-md text-center z-20 font-sans">
                      {errorMsg}
                    </div>
                  )}

                  {/* Hover Upload Button Overlay */}
                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
                    <label 
                      htmlFor={`team-image-uploader-${member.id}`} 
                      className="cursor-pointer flex items-center space-x-1.5 rounded-lg bg-blue-900 hover:bg-blue-800 px-3 py-2 text-xs font-semibold text-white shadow-md transition-all active:scale-95"
                    >
                      <Camera className="h-3.5 w-3.5" />
                      <span>Ganti Foto Profil</span>
                    </label>
                  </div>

                  {/* Mobile-Friendly subtle Floating camera indicator when not hovered */}
                  <div className="absolute top-3 right-3 z-10 block group-hover:hidden transition-all">
                    <label 
                      htmlFor={`team-image-uploader-${member.id}`} 
                      className="cursor-pointer flex h-8 w-8 items-center justify-center rounded-full bg-white/90 hover:bg-white shadow-md border border-slate-100/50"
                      title="Ganti Foto Profil"
                    >
                      <Camera className="h-4 w-4 text-blue-900" />
                    </label>
                  </div>

                  <input 
                    type="file" 
                    id={`team-image-uploader-${member.id}`} 
                    accept="image/*" 
                    className="hidden" 
                    onChange={(e) => handlePhotoUpload(member.id, e)} 
                  />

                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent p-6 pt-12">
                    <p className="text-xs font-bold uppercase tracking-widest text-blue-400">
                      {member.role}
                    </p>
                    <h3 className="font-serif text-xl font-bold text-white mt-1">
                      {member.name}
                    </h3>
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <p className="font-sans text-xs text-slate-600 leading-relaxed">
                      {member.bio}
                    </p>
                    
                    <div className="flex items-center space-x-2 text-xs text-slate-500 font-medium">
                      <GraduationCap className="h-4 w-4 text-blue-900 shrink-0" />
                      <span>Berlisensi PERADI (Perhimpunan Advokat Indonesia)</span>
                    </div>
                  </div>

                  {/* Email CTA */}
                  <div className="border-t border-slate-50 pt-4 flex items-center justify-between">
                    <a
                      href={`mailto:${member.email}`}
                      className="flex items-center space-x-2 text-xs font-semibold text-blue-900 hover:text-blue-800 transition-colors"
                    >
                      <Mail className="h-4 w-4" />
                      <span>{member.email}</span>
                    </a>
                    
                    <div className="flex items-center space-x-1 text-emerald-600 font-bold text-[10px] uppercase bg-emerald-50 px-2 py-1 rounded">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>AKTIF</span>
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
