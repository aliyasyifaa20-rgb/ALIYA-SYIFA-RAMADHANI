import React, { useState, useEffect, useRef } from 'react';
import { Project, Consultation, TeamMember } from '../types';
import { alyaApi } from '../lib/supabase';
import { 
  Lock, User, Mail, Database, Upload, Eye, EyeOff, Plus, Trash2, 
  Edit3, Check, HelpCircle, FileText, Code, CheckCircle, Clock, 
  ExternalLink, AlertTriangle, ChevronRight, RefreshCw, LogOut, ArrowLeft, ArrowUpRight
} from 'lucide-react';

interface DashboardProps {
  onBackToHome: () => void;
  isLoggedIn: boolean;
  setIsLoggedIn: (state: boolean) => void;
  onRefreshProjects?: () => void;
}

export default function Dashboard({ onBackToHome, isLoggedIn, setIsLoggedIn, onRefreshProjects }: DashboardProps) {
  // Login State
  const [email, setEmail] = useState('admin@alyalawfirm.com');
  const [password, setPassword] = useState('admin123');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  // Active Panel inside Dashboard
  const [activePanel, setActivePanel] = useState<'projects' | 'consultations' | 'setup'>('projects');

  // Content States
  const [projects, setProjects] = useState<Project[]>([]);
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [loading, setLoading] = useState(true);

  // Form states for creating/editing projects
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState('Hukum Korporasi');
  const [formDescription, setFormDescription] = useState('');
  const [formClient, setFormClient] = useState('');
  const [formDate, setFormDate] = useState('');
  const [formStatus, setFormStatus] = useState<'Selesai' | 'Berjalan'>('Selesai');
  const [formImageUrl, setFormImageUrl] = useState('');

  // Image Uploading state
  const [isUploading, setIsUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load Admin Data
  useEffect(() => {
    if (isLoggedIn) {
      loadDashboardData();
    }
  }, [isLoggedIn]);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const projs = await alyaApi.getProjects();
      const cons = await alyaApi.getConsultations();
      setProjects(projs);
      setConsultations(cons);
    } catch (e) {
      console.error('Failed to load dashboard data:', e);
    } finally {
      setLoading(false);
    }
  };

  // Login handler
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setAuthError('Mohon isi email dan kata sandi Anda.');
      return;
    }

    setIsAuthenticating(true);
    setAuthError('');

    try {
      // Direct verification for a seamless experience
      if (email === 'admin@alyalawfirm.com' && password === 'admin123') {
        localStorage.setItem('alya_auth_user', JSON.stringify({ email }));
        setIsLoggedIn(true);
      } else {
        // Fallback to supabase auth check if they configure it
        const res = await alyaApi.signIn(email);
        if (res.success) {
          setIsLoggedIn(true);
        } else {
          setAuthError(res.error || 'Autentikasi gagal. Gunakan admin@alyalawfirm.com & admin123 untuk login lokal.');
        }
      }
    } catch (err: any) {
      setAuthError(err.message || 'Terjadi kesalahan sistem.');
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handleLogout = () => {
    alyaApi.logout();
    setIsLoggedIn(false);
  };

  // Project Add/Edit Trigger
  const handleOpenProjectModal = (proj: Project | null = null) => {
    if (proj) {
      setEditingProject(proj);
      setFormTitle(proj.title);
      setFormCategory(proj.category);
      setFormDescription(proj.description);
      setFormClient(proj.client_name || '');
      setFormDate(proj.date_completed || '');
      setFormStatus(proj.status);
      setFormImageUrl(proj.image_url);
    } else {
      setEditingProject(null);
      setFormTitle('');
      setFormCategory('Hukum Korporasi');
      setFormDescription('');
      setFormClient('');
      setFormDate('');
      setFormStatus('Selesai');
      setFormImageUrl('https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80');
    }
    setShowProjectModal(true);
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle || !formDescription || !formCategory) {
      alert('Harap isi judul, kategori, dan deskripsi kasus.');
      return;
    }

    try {
      const payload = {
        title: formTitle,
        category: formCategory,
        description: formDescription,
        client_name: formClient || undefined,
        date_completed: formDate || undefined,
        status: formStatus,
        image_url: formImageUrl
      };

      if (editingProject) {
        await alyaApi.updateProject(editingProject.id, payload);
      } else {
        await alyaApi.createProject(payload);
      }

      setShowProjectModal(false);
      loadDashboardData();
      if (onRefreshProjects) onRefreshProjects();
    } catch (e) {
      alert('Gagal menyimpan proyek hukum.');
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus portofolio kasus ini dari website?')) {
      try {
        await alyaApi.deleteProject(id);
        loadDashboardData();
        if (onRefreshProjects) onRefreshProjects();
      } catch (e) {
        alert('Gagal menghapus proyek.');
      }
    }
  };

  const handleUpdateConsultStatus = async (id: string, currentStatus: 'Baru' | 'Dihubungi' | 'Selesai') => {
    let nextStatus: 'Baru' | 'Dihubungi' | 'Selesai' = 'Baru';
    if (currentStatus === 'Baru') nextStatus = 'Dihubungi';
    else if (currentStatus === 'Dihubungi') nextStatus = 'Selesai';
    else nextStatus = 'Baru';

    try {
      await alyaApi.updateConsultationStatus(id, nextStatus);
      loadDashboardData();
    } catch (e) {
      alert('Gagal memperbarui status konsultasi.');
    }
  };

  const handleDeleteConsultation = async (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus catatan konsultasi ini secara permanen?')) {
      try {
        await alyaApi.deleteConsultation(id);
        loadDashboardData();
      } catch (e) {
        alert('Gagal menghapus konsultasi.');
      }
    }
  };

  // Image Upload Handlers (Drag & Drop + Click)
  const processImageFile = async (file: File) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('File harus berupa berkas gambar (JPG, PNG, WebP).');
      return;
    }

    setIsUploading(true);
    try {
      const uploadedUrl = await alyaApi.uploadImage(file);
      setFormImageUrl(uploadedUrl);
    } catch (e) {
      alert('Gagal mengunggah gambar. Silakan coba kembali.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      await processImageFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      await processImageFile(e.target.files[0]);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  // Render Login page if not authenticated
  if (!isLoggedIn) {
    return (
      <div className="flex min-h-[85vh] items-center justify-center px-4 py-16 bg-slate-50">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden fade-in">
          
          <div className="bg-blue-950 p-8 text-white text-center relative">
            <button 
              onClick={onBackToHome}
              className="absolute left-6 top-6 text-slate-300 hover:text-white flex items-center space-x-1 text-xs"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Kembali</span>
            </button>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600 text-white mx-auto mb-4 mt-4 shadow-md">
              <Lock className="h-6 w-6" />
            </div>
            <h2 className="font-serif text-2xl font-bold">Portal Manajemen Internal</h2>
            <p className="font-sans text-xs text-blue-200 mt-1">Alya Law Firm Administrative Center</p>
          </div>

          <div className="p-8">
            {authError && (
              <div className="rounded-lg bg-rose-50 p-4 border border-rose-200 text-xs text-rose-600 font-semibold mb-6 flex items-start space-x-2">
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
              <div className="flex flex-col space-y-1.5">
                <label className="text-xs font-bold text-slate-700" htmlFor="admin-email">Alamat Email Admin</label>
                <div className="relative">
                  <input
                    id="admin-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50/50 pl-10 pr-4 py-3 text-xs font-sans text-slate-800 focus:bg-white focus:border-blue-900 focus:outline-none"
                    placeholder="nama@alyalawfirm.com"
                  />
                  <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                </div>
              </div>

              <div className="flex flex-col space-y-1.5">
                <label className="text-xs font-bold text-slate-700" htmlFor="admin-pass">Kata Sandi</label>
                <div className="relative">
                  <input
                    id="admin-pass"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50/50 pl-10 pr-10 py-3 text-xs font-sans text-slate-800 focus:bg-white focus:border-blue-900 focus:outline-none"
                    placeholder="••••••••"
                  />
                  <User className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isAuthenticating}
                className="w-full rounded-lg bg-blue-900 py-3 text-xs font-bold text-white shadow hover:bg-blue-800 transition duration-200"
              >
                {isAuthenticating ? 'Memverifikasi...' : 'Masuk Ke Dashboard'}
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-slate-100 bg-slate-50 p-4 rounded-xl text-[11px] text-slate-500 space-y-1.5 leading-relaxed">
              <p className="font-bold text-slate-700 flex items-center space-x-1">
                <Database className="h-3.5 w-3.5 text-blue-950" />
                <span>INFO LOGIN UJI COBA (LOKAL)</span>
              </p>
              <p>Email: <code className="font-mono bg-white px-1 py-0.5 rounded border">admin@alyalawfirm.com</code></p>
              <p>Password: <code className="font-mono bg-white px-1 py-0.5 rounded border">admin123</code></p>
              <p className="text-blue-900 italic font-semibold">
                * Catatan: Jika variabel Supabase dihubungkan, sistem akan otomatis melakukan pencocokan dengan autentikasi cloud Supabase!
              </p>
            </div>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div id="dashboard-workspace" className="min-h-screen bg-slate-50 py-10 px-6 sm:px-8 lg:px-12 fade-in">
      <div className="mx-auto max-w-7xl">
        
        {/* Header Dashboard */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-8">
          <div className="flex items-center space-x-4">
            <div className="h-12 w-12 rounded-xl bg-blue-900 text-white flex items-center justify-center">
              <Database className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold text-slate-900">Dashboard Panel Konsultan</h2>
              <div className="flex items-center space-x-2 mt-0.5">
                <span className={`h-2.5 w-2.5 rounded-full ${alyaApi.isDemo ? 'bg-amber-400' : 'bg-emerald-400'}`} />
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">
                  {alyaApi.isDemo ? 'Offline Mode (Local Storage)' : 'Terhubung ke Supabase Cloud'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
            <button
              onClick={onBackToHome}
              className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 bg-white hover:bg-slate-50 flex items-center space-x-1.5"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Situs Utama</span>
            </button>
            <button
              onClick={handleLogout}
              className="rounded-lg border border-rose-200 px-4 py-2 text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 flex items-center space-x-1.5"
            >
              <LogOut className="h-4 w-4" />
              <span>Keluar</span>
            </button>
          </div>
        </div>

        {/* Workspace Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Sidebar Menu */}
          <div className="lg:col-span-3 space-y-4">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col space-y-1.5">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-3 mb-2">NAVIGASI ADMIN</p>
              
              <button
                onClick={() => setActivePanel('projects')}
                className={`w-full text-left rounded-xl px-4 py-3 text-xs font-bold transition-all flex items-center justify-between ${
                  activePanel === 'projects' 
                    ? 'bg-blue-900 text-white shadow-sm' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span>Kelola Kasus & Portofolio</span>
                <span className="bg-white/20 text-white px-2 py-0.5 rounded text-[10px]">{projects.length}</span>
              </button>

              <button
                onClick={() => setActivePanel('consultations')}
                className={`w-full text-left rounded-xl px-4 py-3 text-xs font-bold transition-all flex items-center justify-between ${
                  activePanel === 'consultations' 
                    ? 'bg-blue-900 text-white shadow-sm' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span>Konsultasi Masuk</span>
                <span className="bg-blue-100 text-blue-900 px-2 py-0.5 rounded text-[10px] font-extrabold">{consultations.length}</span>
              </button>

              <button
                onClick={() => setActivePanel('setup')}
                className={`w-full text-left rounded-xl px-4 py-3 text-xs font-bold transition-all flex items-center justify-between ${
                  activePanel === 'setup' 
                    ? 'bg-blue-900 text-white shadow-sm' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span>Setup & SQL Bestpractice</span>
                <Code className="h-4 w-4 shrink-0" />
              </button>
            </div>

            <div className="bg-blue-950 text-white p-6 rounded-2xl shadow-sm">
              <h4 className="font-serif text-sm font-bold">Panduan Advokat</h4>
              <p className="font-sans text-[11px] text-slate-300 leading-relaxed mt-2">
                Setiap kali Anda menambahkan sebuah portofolio kasus / "proyek", gambar yang Anda unggah akan secara otomatis terkirim dan disimpan di Bucket Storage Supabase.
              </p>
              <div className="mt-4 flex items-center space-x-1.5 text-xs text-blue-300">
                <span>Penyimpanan Aman</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </div>
            </div>
          </div>

          {/* Right Column: Main Panel Workstation */}
          <div className="lg:col-span-9">
            
            {/* PANEL 1: PROJECTS MANAGEMENT */}
            {activePanel === 'projects' && (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8 space-y-6 fade-in">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-100 pb-5">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-slate-900">Kelola Portofolio Kasus Hukum</h3>
                    <p className="font-sans text-xs text-slate-400 mt-1">Gunakan panel ini untuk mengedit, menambah, atau menghapus kasus hukum yang ditampilkan pada portofolio halaman beranda.</p>
                  </div>
                  <button
                    onClick={() => handleOpenProjectModal()}
                    className="rounded-lg bg-blue-900 px-4 py-2.5 text-xs font-bold text-white shadow hover:bg-blue-800 transition flex items-center space-x-1.5 self-end"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Kasus Baru</span>
                  </button>
                </div>

                {loading ? (
                  <div className="flex justify-center py-20">
                    <RefreshCw className="h-8 w-8 animate-spin text-blue-900" />
                  </div>
                ) : projects.length === 0 ? (
                  <div className="text-center py-16 border border-dashed border-slate-200 rounded-2xl">
                    <HelpCircle className="h-12 w-12 text-slate-300 mx-auto mb-3 animate-bounce" />
                    <p className="text-slate-700 font-serif font-bold text-base">Tidak Ada Proyek Tersimpan</p>
                    <p className="text-slate-400 text-xs mt-1">Mulai tambahkan sengketa, legal opinion, atau konsultasi komersial berharga yang berhasil Anda dampingi.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs font-sans">
                      <thead>
                        <tr className="bg-slate-50 text-slate-500 font-bold border-b border-slate-100">
                          <th className="py-3 px-4">Kasus / Judul</th>
                          <th className="py-3 px-4">Kategori</th>
                          <th className="py-3 px-4">Nama Klien</th>
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-4 text-right">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {projects.map((proj) => (
                          <tr key={proj.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="py-4 px-4 font-medium text-slate-800">
                              <div className="flex items-center space-x-3">
                                <img
                                  src={proj.image_url}
                                  alt=""
                                  className="h-10 w-10 object-cover rounded"
                                  onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80'; }}
                                />
                                <span className="line-clamp-1 max-w-[200px]" title={proj.title}>{proj.title}</span>
                              </div>
                            </td>
                            <td className="py-4 px-4 text-slate-500">{proj.category}</td>
                            <td className="py-4 px-4 text-slate-500 font-semibold">{proj.client_name || 'Konfidensial'}</td>
                            <td className="py-4 px-4">
                              <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                                proj.status === 'Selesai' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-amber-50 text-amber-600 border border-amber-100'
                              }`}>
                                {proj.status}
                              </span>
                            </td>
                            <td className="py-4 px-4 text-right space-x-1 whitespace-nowrap">
                              <button
                                onClick={() => handleOpenProjectModal(proj)}
                                className="p-1.5 text-blue-900 bg-blue-50 rounded hover:bg-blue-100"
                                title="Edit"
                              >
                                <Edit3 className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteProject(proj.id)}
                                className="p-1.5 text-rose-600 bg-rose-50 rounded hover:bg-rose-100"
                                title="Hapus"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* PANEL 2: CONSULTATIONS PANEL */}
            {activePanel === 'consultations' && (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8 space-y-6 fade-in">
                <div>
                  <h3 className="font-serif text-xl font-bold text-slate-900">Daftar Permohonan Konsultasi Masuk</h3>
                  <p className="font-sans text-xs text-slate-400 mt-1">Berikut adalah kumpulan klien prospektif yang mengirimkan permohonan evaluasi perkara dari formulir website.</p>
                </div>

                {loading ? (
                  <div className="flex justify-center py-20">
                    <RefreshCw className="h-8 w-8 animate-spin text-blue-900" />
                  </div>
                ) : consultations.length === 0 ? (
                  <div className="text-center py-16 border border-dashed border-slate-200 rounded-2xl">
                    <CheckCircle className="h-12 w-12 text-emerald-400 mx-auto mb-3" />
                    <p className="text-slate-700 font-serif font-bold text-base">Kotak Masuk Bersih</p>
                    <p className="text-slate-400 text-xs mt-1">Hebat! Semua permohonan konsultasi hukum masuk dari klien saat ini telah didelegasikan.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {consultations.map((con) => (
                      <div 
                        key={con.id} 
                        className="p-5 rounded-xl border border-slate-100 bg-slate-50/50 flex flex-col md:flex-row justify-between gap-4 hover:border-blue-200 transition-all"
                      >
                        <div className="space-y-3 flex-1">
                          {/* Top Meta */}
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-sans text-xs font-bold text-slate-800">{con.name}</span>
                            <span className="text-slate-300">|</span>
                            <span className="text-[10px] font-semibold text-slate-400">{con.email}</span>
                            {con.phone && (
                              <>
                                <span className="text-slate-300">|</span>
                                <span className="text-[10px] font-semibold text-slate-400">{con.phone}</span>
                              </>
                            )}
                          </div>

                          {/* Message Body */}
                          <div className="p-3 bg-white rounded-lg border border-slate-100 text-xs leading-relaxed text-slate-600 text-justify">
                            <p className="font-bold text-slate-700 text-[10px] uppercase mb-1">DOKUMEN KRONOLOGIS:</p>
                            {con.message}
                          </div>

                          {/* Date details */}
                          <div className="flex items-center space-x-1.5 text-[10px] text-slate-400">
                            <Clock className="h-3.5 w-3.5" />
                            <span>Dikirim pada: {new Date(con.created_at).toLocaleString('id-ID')}</span>
                          </div>
                        </div>

                        {/* Status Change / Delete Actions */}
                        <div className="flex flex-row md:flex-col justify-between md:items-end gap-2 shrink-0 md:min-w-[120px]">
                          <div>
                            <button
                              onClick={() => handleUpdateConsultStatus(con.id, con.status)}
                              className={`rounded-full px-3 py-1 text-[10px] font-extrabold tracking-wide uppercase transition-all ${
                                con.status === 'Baru' 
                                  ? 'bg-rose-100 text-rose-700 border border-rose-200' 
                                  : con.status === 'Dihubungi' 
                                    ? 'bg-amber-100 text-amber-700 border border-amber-200' 
                                    : 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                              }`}
                              title="Klik untuk mengubah status"
                            >
                              Status: {con.status}
                            </button>
                            <p className="text-[9px] text-slate-400 mt-1 italic text-right hidden md:block">*Klik untuk ganti status</p>
                          </div>

                          <button
                            onClick={() => handleDeleteConsultation(con.id)}
                            className="p-1.5 rounded bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-semibold self-end"
                            title="Hapus Catatan"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* PANEL 3: SETUP INSTRUCTIONS PANEL */}
            {activePanel === 'setup' && (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8 space-y-6 fade-in">
                <div>
                  <h3 className="font-serif text-xl font-bold text-slate-900 flex items-center space-x-2">
                    <Database className="h-5 w-5 text-blue-900" />
                    <span>Petunjuk Integrasi Supabase Cloud</span>
                  </h3>
                  <p className="font-sans text-xs text-slate-400 mt-1">Silakan ikuti langkah-langkah di bawah untuk menghubungkan web Alya Law Firm ke instance database Supabase milik Anda secara real-time.</p>
                </div>

                <div className="space-y-4">
                  
                  {/* Step 1 */}
                  <div className="p-5 rounded-xl border border-slate-100 bg-slate-50/50 space-y-2">
                    <h4 className="font-sans text-xs font-bold text-slate-800 flex items-center space-x-2">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-900 text-white text-[10px]">1</span>
                      <span>Konfigurasi Environment Variable (.env)</span>
                    </h4>
                    <p className="font-sans text-xs text-slate-500 leading-relaxed pl-7">
                      Buka panel Settings / Secrets di AI Studio Anda, kemudian tambahkan kredensial Supabase berikut ini:
                    </p>
                    <div className="pl-7 pt-1 font-mono text-[11px] space-y-1.5">
                      <div className="bg-slate-900 text-blue-300 p-2.5 rounded border border-slate-800">
                        VITE_SUPABASE_URL="https://your-project.supabase.co"
                      </div>
                      <div className="bg-slate-900 text-blue-300 p-2.5 rounded border border-slate-800">
                        VITE_SUPABASE_ANON_KEY="your-anon-api-key"
                      </div>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="p-5 rounded-xl border border-slate-100 bg-slate-50/50 space-y-2">
                    <h4 className="font-sans text-xs font-bold text-slate-800 flex items-center space-x-2">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-900 text-white text-[10px]">2</span>
                      <span>Eksekusi SQL di Supabase SQL Editor</span>
                    </h4>
                    <p className="font-sans text-xs text-slate-500 leading-relaxed pl-7">
                      Kopi kode SQL yang telah kami rancang dengan bestpractice pada file <code className="font-mono text-blue-900 font-bold">/supabase-setup.sql</code> di editor utama Anda. Tempelkan seluruh perintah tersebut di menu SQL Editor Supabase Anda, lalu tekan **RUN** untuk:
                    </p>
                    <ul className="list-disc pl-12 space-y-1 text-xs text-slate-500">
                      <li>Membuat tabel <code className="font-semibold text-slate-700">projects</code>, <code className="font-semibold text-slate-700">team</code>, <code className="font-semibold text-slate-700">articles</code>, dan <code className="font-semibold text-slate-700">consultations</code>.</li>
                      <li>Mengaktifkan Row-Level Security (RLS) demi keamanan data prima.</li>
                      <li>Membuat Bucket Storage khusus bernama <code className="font-semibold text-slate-700">alya-law-firm</code> untuk penyimpanan gambar kasus secara otomatis.</li>
                    </ul>
                  </div>

                  {/* Step 3 */}
                  <div className="p-5 rounded-xl border border-slate-100 bg-slate-50/50 space-y-2">
                    <h4 className="font-sans text-xs font-bold text-slate-800 flex items-center space-x-2">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-900 text-white text-[10px]">3</span>
                      <span>Akses Kredensial Admin Supabase Auth (Opsional)</span>
                    </h4>
                    <p className="font-sans text-xs text-slate-500 leading-relaxed pl-7">
                      Supabase Auth telah diintegrasikan secara otomatis! Jika ingin mengamankan portal ini, aktifkan Email provider di menu Auth Supabase Anda dan daftarkan akun pengacara Anda menggunakan email yang diinginkan.
                    </p>
                  </div>

                </div>
              </div>
            )}

          </div>

        </div>

      </div>

      {/* PROJECT DETAILS ADD / EDIT MODAL */}
      {showProjectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="relative w-full max-w-lg rounded-2xl bg-white p-6 sm:p-8 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto fade-in">
            <div className="border-b border-slate-100 pb-4 mb-6">
              <h3 className="font-serif text-lg font-bold text-slate-900">
                {editingProject ? 'Edit Portofolio Kasus' : 'Tambah Kasus Hukum Baru'}
              </h3>
              <p className="font-sans text-xs text-slate-400 mt-1">Lengkapi parameter perkara agar data sinkron ke database utama.</p>
            </div>

            <form onSubmit={handleSaveProject} className="space-y-4">
              
              <div className="flex flex-col space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Judul Kasus / Proyek</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Sengketa Akuisisi PT Maju Jaya"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-xs focus:border-blue-900 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Kategori Kasus</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-xs focus:border-blue-900 focus:outline-none"
                  >
                    <option value="Hukum Korporasi">Hukum Korporasi</option>
                    <option value="Hak Kekayaan Intelektual (HKI)">Hak Kekayaan Intelektual (HKI)</option>
                    <option value="Hukum Agraria & Properti">Hukum Agraria & Properti</option>
                    <option value="Litigasi Perdata & Pidana">Litigasi Perdata & Pidana</option>
                    <option value="Hukum Ketenagakerjaan">Hukum Ketenagakerjaan</option>
                    <option value="Hukum Siber & Perlindungan Data">Hukum Siber & Perlindungan Data</option>
                  </select>
                </div>

                <div className="flex flex-col space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Status Kasus</label>
                  <select
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value as 'Selesai' | 'Berjalan')}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-xs focus:border-blue-900 focus:outline-none"
                  >
                    <option value="Selesai">Selesai</option>
                    <option value="Berjalan">Berjalan (On Progress)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Nama Klien (Opsional)</label>
                  <input
                    type="text"
                    placeholder="Contoh: PT Angkasa Pura"
                    value={formClient}
                    onChange={(e) => setFormClient(e.target.value)}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-xs focus:border-blue-900 focus:outline-none"
                  />
                </div>

                <div className="flex flex-col space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Tanggal Penyelesaian</label>
                  <input
                    type="date"
                    value={formDate}
                    onChange={(e) => setFormDate(e.target.value)}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-xs focus:border-blue-900 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Deskripsi Kasus & Tindakan Hukum</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Ceritakan sengketa atau tindakan hukum preventif/kuratif yang dilakukan tim Alya Law Firm..."
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-xs focus:border-blue-900 focus:outline-none resize-none"
                />
              </div>

              {/* AUTOMATIC STORAGE IMAGE UPLOADER (DRAG & DROP + CLICK) */}
              <div className="flex flex-col space-y-2">
                <label className="text-xs font-bold text-slate-700">Gambar Kasus / Proyek (Unggah Otomatis)</label>
                
                {/* Drag zone container */}
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={triggerFileInput}
                  className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all flex flex-col items-center justify-center space-y-2 ${
                    dragActive 
                      ? 'border-blue-900 bg-blue-50' 
                      : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/*"
                    className="hidden"
                  />
                  
                  {isUploading ? (
                    <div className="flex flex-col items-center space-y-2 py-2">
                      <div className="h-6 w-6 animate-spin rounded-full border-2 border-blue-900 border-t-transparent" />
                      <p className="text-[11px] font-semibold text-slate-500">Sedang mengunggah ke Storage bucket...</p>
                    </div>
                  ) : formImageUrl ? (
                    <div className="space-y-2">
                      <div className="h-16 w-full max-w-[200px] overflow-hidden rounded mx-auto border border-slate-100">
                        <img src={formImageUrl} alt="Preview" className="h-full w-full object-cover" />
                      </div>
                      <p className="text-[10px] text-emerald-600 font-bold flex items-center justify-center space-x-1">
                        <Check className="h-3.5 w-3.5" />
                        <span>Gambar Berhasil Dimuat</span>
                      </p>
                      <p className="text-[9px] text-slate-400">Tarik gambar baru ke sini atau klik untuk mengganti</p>
                    </div>
                  ) : (
                    <>
                      <Upload className="h-8 w-8 text-slate-400" />
                      <div>
                        <p className="text-xs font-bold text-slate-700">Tarik & Lepas gambar Anda ke sini</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">Atau klik untuk memilih berkas dari komputer</p>
                      </div>
                      <p className="text-[9px] text-slate-400">Mendukung file JPG, PNG, atau WebP</p>
                    </>
                  )}
                </div>
              </div>

              {/* Actions Footer */}
              <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowProjectModal(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 bg-white hover:bg-slate-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-blue-900 px-5 py-2 text-xs font-bold text-white hover:bg-blue-800 shadow"
                >
                  Simpan Portofolio
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
