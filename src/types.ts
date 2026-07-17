export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image_url: string;
  client_name?: string;
  date_completed?: string;
  status: 'Selesai' | 'Berjalan';
  created_at: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image_url: string;
  email: string;
  created_at: string;
}

export interface Consultation {
  id: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  status: 'Baru' | 'Dihubungi' | 'Selesai';
  created_at: string;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  image_url: string;
  author: string;
  created_at: string;
}
