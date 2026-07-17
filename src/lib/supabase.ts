import { createClient } from '@supabase/supabase-js';
import { Project, TeamMember, Consultation, Article } from '../types';

// Read Supabase environment variables
const supabaseUrl = (import.meta as any).env?.VITE_SUPABASE_URL;
const supabaseAnonKey = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY;

// Check if Supabase keys are provided and are not placeholders
const isSupabaseConfigured = 
  supabaseUrl && 
  supabaseAnonKey && 
  supabaseUrl !== 'https://your-supabase-project.supabase.co' && 
  supabaseAnonKey !== 'your-supabase-anon-key';

export const supabase = isSupabaseConfigured 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

console.log('Supabase Status:', isSupabaseConfigured ? 'Connected' : 'Running in Offline/Demo Mode with LocalStorage');

// Default Seed Data
const defaultProjects: Project[] = [
  {
    id: 'p1',
    title: 'Akuisisi dan Restrukturisasi PT Maju Bersama',
    category: 'Hukum Korporasi',
    description: 'Alya Law Firm berhasil mendampingi PT Maju Bersama dalam proses merger dan akuisisi senilai 150 Miliar Rupiah, termasuk restrukturisasi tenaga kerja dan audit kepatuhan regulasi.',
    image_url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    client_name: 'PT Maju Bersama',
    date_completed: '2026-03-15',
    status: 'Selesai',
    created_at: new Date().toISOString()
  },
  {
    id: 'p2',
    title: 'Pertahanan Hak Kekayaan Intelektual Brand Lokal',
    category: 'Hak Kekayaan Intelektual (HKI)',
    description: 'Mewakili produsen fashion terkemuka Indonesia dalam sengketa pelanggaran merek dagang di Pengadilan Niaga, mengamankan hak eksklusif klien dan ganti rugi materiil.',
    image_url: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80',
    client_name: 'CV Nusantara Indah',
    date_completed: '2026-05-10',
    status: 'Selesai',
    created_at: new Date().toISOString()
  },
  {
    id: 'p3',
    title: 'Penyelesaian Sengketa Lahan Kawasan Industri',
    category: 'Hukum Agraria & Properti',
    description: 'Menyelesaikan sengketa tumpang tindih kepemilikan lahan seluas 25 hektar di Jawa Barat melalui jalur mediasi di luar pengadilan, meminimalkan kerugian operasional klien.',
    image_url: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80',
    client_name: 'PT Land Development',
    date_completed: '2026-06-01',
    status: 'Selesai',
    created_at: new Date().toISOString()
  }
];

const defaultTeam: TeamMember[] = [
  {
    id: 't1',
    name: 'Alya Syifa, S.H., M.H.',
    role: 'Founder & Managing Partner',
    bio: 'Lulusan terbaik Hukum Bisnis Universitas Indonesia dengan pengalaman lebih dari 12 tahun dalam hukum korporasi, merger & akuisisi, serta hukum perbankan nasional.',
    image_url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    email: 'alya@alyalawfirm.com',
    created_at: new Date().toISOString()
  },
  {
    id: 't2',
    name: 'Farhan Ramadhan, S.H.',
    role: 'Senior Associate (Litigasi)',
    bio: 'Spesialis hukum acara perdata dan pidana dengan rekam jejak sukses mendampingi klien korporasi maupun individu di pengadilan negeri dan pengadilan tinggi.',
    image_url: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
    email: 'farhan@alyalawfirm.com',
    created_at: new Date().toISOString()
  },
  {
    id: 't3',
    name: 'Lia Amalia, S.H., LL.M.',
    role: 'Associate (HKI & Hukum Siber)',
    bio: 'Menyelesaikan gelar master hukum internasional di Belanda, berfokus pada perlindungan data pribadi konsumen, sengketa siber, dan paten komersial.',
    image_url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
    email: 'lia@alyalawfirm.com',
    created_at: new Date().toISOString()
  }
];

const defaultArticles: Article[] = [
  {
    id: 'a1',
    title: 'Panduan Praktis Kepatuhan Hukum Perusahaan Start-up di Indonesia',
    excerpt: 'Langkah mendasar yang harus dipersiapkan bagi para pendiri perusahaan rintisan agar memiliki legalitas hukum yang kuat sejak awal berdiri.',
    content: `Memulai perusahaan rintisan (start-up) di Indonesia membutuhkan perencanaan matang, tidak hanya dari segi model bisnis dan teknologi, tetapi juga dari segi kepatuhan hukum. Banyak pendiri start-up yang mengabaikan legalitas hukum di awal perjalanan mereka, yang akhirnya berujung pada sengketa kepemilikan saham, denda regulasi, atau bahkan kegagalan operasional.

Berikut adalah aspek hukum esensial yang harus dipahami oleh setiap pendiri start-up di Indonesia:

### 1. Struktur Badan Hukum yang Tepat
Pilihan terbaik untuk bisnis yang berniat mencari pendanaan eksternal (venture capital) adalah Perseroan Terbatas (PT). Melalui PT, tanggung jawab pemegang saham terbatas hanya sebesar modal yang disetorkan. Selain itu, PT memberikan kejelasan pembagian kepemilikan yang terdaftar resmi di Kementerian Hukum dan HAM.

### 2. Perjanjian Pemegang Saham (Shareholders Agreement)
Jangan hanya mengandalkan Akta Pendirian. Buatlah Shareholders Agreement tertulis yang mengatur hak veto, pembagian dividen, prosedur transfer saham, skema vesting untuk founder, dan bagaimana cara menyelesaikan sengketa antar pendiri jika terjadi perbedaan pendapat yang mendalam (deadlock).

### 3. Perlindungan Hak Kekayaan Intelektual (HKI)
Merek dagang, logo, domain web, dan source code aplikasi adalah aset paling berharga dari start-up teknologi. Segera daftarkan merek dagang ke Direktorat Jenderal Kekayaan Intelektual (DJKI) untuk mencegah kompetitor menduplikasi atau mengeklaim inovasi Anda.

### 4. Perjanjian Kerja dan Perlindungan Data
Pastikan semua karyawan menandatangani kontrak kerja yang memuat klausul Kerahasiaan (Non-Disclosure Agreement) dan Pengalihan HKI (Intellectual Property Assignment) agar segala kode atau desain yang mereka buat selama masa kerja resmi menjadi hak milik perusahaan.`,
    category: 'Hukum Bisnis',
    image_url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
    author: 'Alya Syifa, S.H., M.H.',
    created_at: '2026-07-01T10:00:00Z'
  },
  {
    id: 'a2',
    title: 'Memahami Undang-Undang Perlindungan Data Pribadi (UU PDP) Terbaru',
    excerpt: 'Bagaimana UU PDP yang baru berimplikasi bagi pelaku bisnis digital dan sanksi berat yang membayangi jika terjadi kebocoran data.',
    content: `Pemberlakuan Undang-Undang Perlindungan Data Pribadi (UU PDP) membawa perubahan drastis pada lanskap kepatuhan digital di Indonesia. Kini, setiap badan hukum yang mengumpulkan, mengolah, atau menyimpan data pelanggan diwajibkan menerapkan standar pengamanan tinggi.

### Kewajiban Utama Korporasi:
1. **Persetujuan Eksplisit**: Harus mendapatkan izin tertulis atau digital yang jelas dari pemilik data sebelum memproses informasi pribadi mereka.
2. **Penunjukan Data Protection Officer (DPO)**: Perusahaan skala tertentu wajib mempekerjakan pejabat khusus yang mengawasi kepatuhan data.
3. **Pemberitahuan Kebocoran**: Jika terjadi peretasan, korporasi wajib memberitahukan korban dan otoritas pengawas dalam waktu maksimal 3x24 jam.

Sanksi pidana dan denda administratif hingga 2% dari pendapatan tahunan siap menjerat perusahaan yang lalai mengamankan data pengguna. Konsultasikan sistem informasi perusahaan Anda dengan tim hukum siber kami untuk audit komprehensif.`,
    category: 'Hukum Siber',
    image_url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800&q=80',
    author: 'Lia Amalia, S.H., LL.M.',
    created_at: '2026-07-10T14:30:00Z'
  }
];

const defaultConsultations: Consultation[] = [
  {
    id: 'c1',
    name: 'Budi Santoso',
    email: 'budi.santoso@gmail.com',
    phone: '081234567890',
    message: 'Saya membutuhkan bantuan hukum terkait sengketa merek dagang kedai kopi saya yang ditiru oleh mantan karyawan.',
    status: 'Baru',
    created_at: new Date().toISOString()
  }
];

// LocalStorage Helper for demo mode
function getLocalData<T>(key: string, defaultValue: T[]): T[] {
  const data = localStorage.getItem(`alya_${key}`);
  if (!data) {
    localStorage.setItem(`alya_${key}`, JSON.stringify(defaultValue));
    return defaultValue;
  }
  return JSON.parse(data);
}

function setLocalData<T>(key: string, value: T[]): void {
  localStorage.setItem(`alya_${key}`, JSON.stringify(value));
}

// Global API Object that routes either to Supabase or Mock
export const alyaApi = {
  isDemo: !isSupabaseConfigured,

  // PROJECTS (PROYEK)
  async getProjects(): Promise<Project[]> {
    if (supabase) {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && data) return data as Project[];
      console.warn('Supabase read error, falling back to local storage:', error);
    }
    return getLocalData<Project>('projects', defaultProjects);
  },

  async createProject(project: Omit<Project, 'id' | 'created_at'>): Promise<Project> {
    const newProj: Project = {
      ...project,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString()
    };

    if (supabase) {
      const { data, error } = await supabase
        .from('projects')
        .insert([{
          title: project.title,
          category: project.category,
          description: project.description,
          image_url: project.image_url,
          client_name: project.client_name,
          date_completed: project.date_completed,
          status: project.status
        }])
        .select()
        .single();
      if (!error && data) return data as Project;
      console.warn('Supabase create error, performing mock creation:', error);
    }

    const items = getLocalData<Project>('projects', defaultProjects);
    items.unshift(newProj);
    setLocalData('projects', items);
    return newProj;
  },

  async updateProject(id: string, project: Partial<Project>): Promise<Project> {
    if (supabase) {
      const { data, error } = await supabase
        .from('projects')
        .update({
          title: project.title,
          category: project.category,
          description: project.description,
          image_url: project.image_url,
          client_name: project.client_name,
          date_completed: project.date_completed,
          status: project.status
        })
        .eq('id', id)
        .select()
        .single();
      if (!error && data) return data as Project;
      console.warn('Supabase update error, performing mock update:', error);
    }

    const items = getLocalData<Project>('projects', defaultProjects);
    const idx = items.findIndex(x => x.id === id);
    if (idx !== -1) {
      items[idx] = { ...items[idx], ...project };
      setLocalData('projects', items);
      return items[idx];
    }
    throw new Error('Project not found');
  },

  async deleteProject(id: string): Promise<boolean> {
    if (supabase) {
      const { error } = await supabase
        .from('projects')
        .delete()
        .eq('id', id);
      if (!error) return true;
      console.warn('Supabase delete error, performing mock delete:', error);
    }

    const items = getLocalData<Project>('projects', defaultProjects);
    const filtered = items.filter(x => x.id !== id);
    setLocalData('projects', filtered);
    return true;
  },

  // TEAM MEMBERS
  async getTeamMembers(): Promise<TeamMember[]> {
    if (supabase) {
      const { data, error } = await supabase
        .from('team')
        .select('*')
        .order('created_at', { ascending: true });
      if (!error && data) return data as TeamMember[];
      console.warn('Supabase team error, using mock:', error);
    }
    return getLocalData<TeamMember>('team', defaultTeam);
  },

  async createTeamMember(member: Omit<TeamMember, 'id' | 'created_at'>): Promise<TeamMember> {
    const newMember: TeamMember = {
      ...member,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString()
    };

    if (supabase) {
      const { data, error } = await supabase
        .from('team')
        .insert([member])
        .select()
        .single();
      if (!error && data) return data as TeamMember;
    }

    const items = getLocalData<TeamMember>('team', defaultTeam);
    items.push(newMember);
    setLocalData('team', items);
    return newMember;
  },

  async updateTeamMember(id: string, member: Partial<TeamMember>): Promise<TeamMember> {
    if (supabase) {
      const { data, error } = await supabase
        .from('team')
        .update(member)
        .eq('id', id)
        .select()
        .single();
      if (!error && data) return data as TeamMember;
    }

    const items = getLocalData<TeamMember>('team', defaultTeam);
    const idx = items.findIndex(x => x.id === id);
    if (idx !== -1) {
      items[idx] = { ...items[idx], ...member };
      setLocalData('team', items);
      return items[idx];
    }
    throw new Error('Team member not found');
  },

  async deleteTeamMember(id: string): Promise<boolean> {
    if (supabase) {
      const { error } = await supabase
        .from('team')
        .delete()
        .eq('id', id);
      if (!error) return true;
    }

    const items = getLocalData<TeamMember>('team', defaultTeam);
    const filtered = items.filter(x => x.id !== id);
    setLocalData('team', filtered);
    return true;
  },

  // CONSULTATIONS (KONSULTASI)
  async getConsultations(): Promise<Consultation[]> {
    if (supabase) {
      const { data, error } = await supabase
        .from('consultations')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && data) return data as Consultation[];
    }
    return getLocalData<Consultation>('consultations', defaultConsultations);
  },

  async createConsultation(consultation: Omit<Consultation, 'id' | 'status' | 'created_at'>): Promise<Consultation> {
    const newCons: Consultation = {
      ...consultation,
      id: crypto.randomUUID(),
      status: 'Baru',
      created_at: new Date().toISOString()
    };

    if (supabase) {
      const { data, error } = await supabase
        .from('consultations')
        .insert([{
          name: consultation.name,
          email: consultation.email,
          phone: consultation.phone,
          message: consultation.message,
          status: 'Baru'
        }])
        .select()
        .single();
      if (!error && data) return data as Consultation;
    }

    const items = getLocalData<Consultation>('consultations', defaultConsultations);
    items.unshift(newCons);
    setLocalData('consultations', items);
    return newCons;
  },

  async updateConsultationStatus(id: string, status: 'Baru' | 'Dihubungi' | 'Selesai'): Promise<Consultation> {
    if (supabase) {
      const { data, error } = await supabase
        .from('consultations')
        .update({ status })
        .eq('id', id)
        .select()
        .single();
      if (!error && data) return data as Consultation;
    }

    const items = getLocalData<Consultation>('consultations', defaultConsultations);
    const idx = items.findIndex(x => x.id === id);
    if (idx !== -1) {
      items[idx].status = status;
      setLocalData('consultations', items);
      return items[idx];
    }
    throw new Error('Consultation not found');
  },

  async deleteConsultation(id: string): Promise<boolean> {
    if (supabase) {
      const { error } = await supabase
        .from('consultations')
        .delete()
        .eq('id', id);
      if (!error) return true;
    }

    const items = getLocalData<Consultation>('consultations', defaultConsultations);
    const filtered = items.filter(x => x.id !== id);
    setLocalData('consultations', filtered);
    return true;
  },

  // ARTICLES
  async getArticles(): Promise<Article[]> {
    if (supabase) {
      const { data, error } = await supabase
        .from('articles')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && data) return data as Article[];
    }
    return getLocalData<Article>('articles', defaultArticles);
  },

  async createArticle(article: Omit<Article, 'id' | 'created_at'>): Promise<Article> {
    const newArt: Article = {
      ...article,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString()
    };

    if (supabase) {
      const { data, error } = await supabase
        .from('articles')
        .insert([article])
        .select()
        .single();
      if (!error && data) return data as Article;
    }

    const items = getLocalData<Article>('articles', defaultArticles);
    items.unshift(newArt);
    setLocalData('articles', items);
    return newArt;
  },

  async deleteArticle(id: string): Promise<boolean> {
    if (supabase) {
      const { error } = await supabase
        .from('articles')
        .delete()
        .eq('id', id);
      if (!error) return true;
    }

    const items = getLocalData<Article>('articles', defaultArticles);
    const filtered = items.filter(x => x.id !== id);
    setLocalData('articles', filtered);
    return true;
  },

  // IMAGE UPLOADS (AUTOMATIC TO BUCKET STORAGE)
  async uploadImage(file: File): Promise<string> {
    if (supabase) {
      // 1. Generate unique file name
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `projects/${fileName}`;

      // 2. Upload to storage bucket (named 'alya-law-firm' or 'images')
      // Note: Ensure the bucket has public read policies
      const { data, error } = await supabase.storage
        .from('alya-law-firm')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false
        });

      if (error) {
        console.error('Supabase storage upload error:', error);
        throw error;
      }

      // 3. Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('alya-law-firm')
        .getPublicUrl(filePath);

      return publicUrl;
    }

    // Offline / Demo Mode Fallback: convert file to a base64 Data URL so it is fully saved locally
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        resolve(reader.result as string);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  },

  // AUTH (MOCK / DEMO USER INTEGRATION)
  async signIn(email: string): Promise<{ success: boolean; user?: { email: string }; error?: string }> {
    if (supabase) {
      // For simplicity, we can do passwordless sign-in or check authentication via Supabase Auth
      const { data, error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          shouldCreateUser: false,
        }
      });
      if (error) return { success: false, error: error.message };
      return { success: true, user: { email } };
    }

    // Mock Login: Any login is approved with any mock email to make testing easy
    const user = { email };
    localStorage.setItem('alya_auth_user', JSON.stringify(user));
    return { success: true, user };
  },

  getCurrentUser(): { email: string } | null {
    const userStr = localStorage.getItem('alya_auth_user');
    if (userStr) return JSON.parse(userStr);
    return null;
  },

  logout(): void {
    localStorage.removeItem('alya_auth_user');
  }
};
