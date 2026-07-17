import React from 'react';
import { Scale, Phone, Mail, MapPin, ShieldCheck, HeartHandshake } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer-root" className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          
          {/* Column 1: Brand & Moto */}
          <div className="flex flex-col space-y-4">
            <div className="flex items-center space-x-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-white">
                <Scale className="h-5 w-5" />
              </div>
              <span className="font-serif text-xl font-bold tracking-tight text-white">
                ALYA <span className="font-sans font-light text-blue-400">LAW FIRM</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Menghadirkan keadilan dan kepastian hukum berlandaskan integritas, profesionalisme tinggi, dan dedikasi penuh terhadap kepentingan hukum klien kami.
            </p>
            <div className="flex space-x-4 pt-2">
              <div className="flex items-center space-x-1.5 text-xs text-blue-400 font-semibold bg-blue-950/50 px-2.5 py-1.5 rounded-full border border-blue-900/40">
                <ShieldCheck className="h-4 w-4" />
                <span>Terakreditasi</span>
              </div>
              <div className="flex items-center space-x-1.5 text-xs text-emerald-400 font-semibold bg-emerald-950/50 px-2.5 py-1.5 rounded-full border border-emerald-900/40">
                <HeartHandshake className="h-4 w-4" />
                <span>Pro-Bono Aktif</span>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h3 className="font-sans text-sm font-semibold uppercase tracking-wider text-white mb-6">Pintasan Layanan</h3>
            <ul className="space-y-3.5 text-sm">
              {[
                { id: 'home', label: 'Beranda Kantor' },
                { id: 'practice', label: 'Bidang Keahlian Spesialis' },
                { id: 'projects', label: 'Portofolio Kasus & Proyek' },
                { id: 'team', label: 'Profil Partner & Rekan' },
                { id: 'blog', label: 'Edukasi & Artikel Hukum' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => setActiveTab(link.id)}
                    className="hover:text-white transition-colors duration-200 text-slate-400"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 className="font-sans text-sm font-semibold uppercase tracking-wider text-white mb-6">Kontak Utama</h3>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                <span>
                  Jl. Sultan Iskandar Muda No. 162. Punge Ujong. Kec. Meuraxa, Kota Banda Aceh, Aceh
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-blue-500 shrink-0" />
                <a href="tel:+6281376749397" className="hover:text-white transition-colors">
                  081376749397
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-blue-500 shrink-0" />
                <a href="mailto:info@alyalawfirm.com" className="hover:text-white transition-colors">
                  info@alyalawfirm.com
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Operational Hours & Location */}
          <div>
            <h3 className="font-sans text-sm font-semibold uppercase tracking-wider text-white mb-6">Jam Operasional</h3>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              Senin - Jumat: 08:30 WIB - 17:30 WIB<br />
              Sabtu (Hanya Janji Temu): 09:00 WIB - 13:00 WIB<br />
              Minggu & Hari Libur Nasional: Tutup
            </p>
            <div className="rounded-lg bg-slate-800 p-4 border border-slate-700/50">
              <p className="text-xs text-slate-400 font-medium">
                <span className="text-amber-400 font-bold block mb-1">PANGGILAN DARURAT 24/7:</span>
                Kasus Penahanan, Penggerebekan atau Kriminal Mendesak Hubungi +62 811-999-5555
              </p>
            </div>
          </div>

        </div>

        {/* Divider & Copyright */}
        <div className="mt-16 border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500">
          <p>&copy; {currentYear} Alya Law Firm. Hak Cipta Dilindungi Undang-Undang.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-slate-300 transition-colors">Kebijakan Privasi</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Syarat & Ketentuan</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Penafian Hukum (Disclaimer)</a>
          </div>
        </div>

        {/* Professional Disclaimer */}
        <div className="mt-6 p-4 rounded-lg bg-slate-950/40 border border-slate-800/40 text-[11px] text-slate-600 leading-relaxed text-justify">
          <p>
            <strong>Penafian Hukum (Legal Disclaimer):</strong> Informasi yang terkandung dalam situs web ini disediakan hanya untuk tujuan edukasi dan penyebaran informasi umum semata, dan tidak boleh dianggap sebagai nasihat hukum formal untuk kasus apa pun. Mengunjungi situs ini atau menghubungi pihak Alya Law Firm melalui pengisian formulir, email, atau telepon tidak dengan sendirinya membentuk hubungan hukum antara Advokat-Klien. Klien diimbau untuk berkonsultasi secara langsung mengenai detail kasus hukum mereka kepada advokat berlisensi.
          </p>
        </div>
      </div>
    </footer>
  );
}
