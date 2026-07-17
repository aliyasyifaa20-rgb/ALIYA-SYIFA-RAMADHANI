import React, { useState } from 'react';
import { alyaApi } from '../lib/supabase';
import { Mail, Phone, MapPin, Send, CheckCircle2, ShieldAlert } from 'lucide-react';

export default function ConsultationForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setErrorMsg('Mohon isi nama, email, dan deskripsi pesan hukum Anda.');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');
    try {
      await alyaApi.createConsultation({ name, email, phone, message });
      setSubmitted(true);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch (e: any) {
      console.error(e);
      setErrorMsg('Gagal mengirim formulir konsultasi. Silakan hubungi kami langsung via email.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact-root" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        
        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:items-stretch">
          
          {/* Left Column: Contact Cards & Info */}
          <div className="lg:col-span-5 bg-blue-950 text-white rounded-2xl p-8 sm:p-10 shadow-xl flex flex-col justify-between">
            <div className="space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-300">
                KONSULTASI KASUS MANDIRI
              </span>
              <h2 className="font-serif text-3xl font-extrabold tracking-tight">
                Hubungi Sekretaris Hukum Kami
              </h2>
              <p className="font-sans text-sm text-slate-300 leading-relaxed">
                Setiap informasi yang Anda bagikan bersifat sangat rahasia (Privileged Advocate-Client Communication) dan dilindungi oleh kerangka hukum privasi kami.
              </p>

              <div className="space-y-5 pt-4">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-blue-900/60 text-blue-300 rounded-lg shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-sans text-sm font-bold text-white">Kantor Utama Banda Aceh</h4>
                    <p className="font-sans text-xs text-slate-300 leading-relaxed mt-1">
                      Jl. Sultan Iskandar Muda No. 162. Punge Ujong. Kec. Meuraxa, Kota Banda Aceh, Aceh
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-blue-900/60 text-blue-300 rounded-lg shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-sans text-sm font-bold text-white">Hubungi Sekretariat</h4>
                    <p className="font-sans text-xs text-slate-300 mt-1">
                      081376749397 (Telepon Kantor)
                    </p>
                    <p className="font-sans text-xs text-emerald-400 mt-0.5">
                      081376749397 (WhatsApp Kasus Mendesak)
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-blue-900/60 text-blue-300 rounded-lg shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-sans text-sm font-bold text-white">Kirim Berkas Perkara</h4>
                    <p className="font-sans text-xs text-slate-300 mt-1">
                      intake@alyalawfirm.com / info@alyalawfirm.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-blue-900 pt-6 flex items-center space-x-3 text-xs text-blue-300">
              <ShieldAlert className="h-4 w-4 text-amber-400 shrink-0" />
              <span>Kepatuhan penuh pada Kode Etik Advokat Indonesia.</span>
            </div>
          </div>

          {/* Right Column: Form Container */}
          <div className="lg:col-span-7 bg-slate-50 rounded-2xl p-8 sm:p-10 border border-slate-100 shadow-inner">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12 fade-in">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <CheckCircle2 className="h-10 w-10" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-slate-900">Formulir Dikirim</h3>
                <p className="max-w-md font-sans text-sm text-slate-600 leading-relaxed">
                  Terima kasih. Permohonan konsultasi hukum Anda telah berhasil didata ke sistem Alya Law Firm. Sekretaris hukum kami akan meninjau kronologis singkat Anda dan menghubungi Anda kembali dalam waktu maksimal 24 jam kerja.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="rounded-lg bg-blue-900 px-6 py-2.5 text-xs font-semibold text-white shadow hover:bg-blue-800 transition"
                >
                  Kirim Pesan Lain
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <h3 className="font-serif text-xl font-bold text-slate-900">Formulir Pengajuan Evaluasi Kasus</h3>
                  <p className="font-sans text-xs text-slate-400 mt-1">Sediakan informasi di bawah untuk pendaftaran janji temu tatap muka atau evaluasi perkara awal.</p>
                </div>

                {errorMsg && (
                  <div className="rounded-lg bg-rose-50 p-4 border border-rose-200 text-xs text-rose-600 font-medium">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name Input */}
                  <div className="flex flex-col space-y-1.5">
                    <label className="text-xs font-bold text-slate-700" htmlFor="consult-name">
                      Nama Lengkap <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="consult-name"
                      type="text"
                      required
                      placeholder="Contoh: Andi Wijaya"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-xs font-sans text-slate-800 focus:border-blue-900 focus:outline-none focus:ring-1 focus:ring-blue-900 transition-all"
                    />
                  </div>

                  {/* Phone Input */}
                  <div className="flex flex-col space-y-1.5">
                    <label className="text-xs font-bold text-slate-700" htmlFor="consult-phone">
                      Nomor Telepon / WhatsApp
                    </label>
                    <input
                      id="consult-phone"
                      type="tel"
                      placeholder="Contoh: 081234567890"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-xs font-sans text-slate-800 focus:border-blue-900 focus:outline-none focus:ring-1 focus:ring-blue-900 transition-all"
                    />
                  </div>
                </div>

                {/* Email Input */}
                <div className="flex flex-col space-y-1.5">
                  <label className="text-xs font-bold text-slate-700" htmlFor="consult-email">
                    Alamat Email <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="consult-email"
                    type="email"
                    required
                    placeholder="Contoh: andi.wijaya@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-xs font-sans text-slate-800 focus:border-blue-900 focus:outline-none focus:ring-1 focus:ring-blue-900 transition-all"
                  />
                </div>

                {/* Message Input */}
                <div className="flex flex-col space-y-1.5">
                  <label className="text-xs font-bold text-slate-700" htmlFor="consult-message">
                    Kronologis Singkat & Kebutuhan Hukum <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    id="consult-message"
                    rows={5}
                    required
                    placeholder="Deskripsikan secara singkat pokok perkara Anda (misal: sengketa tanah, gugatan wanprestasi, pendirian PT PMA, dll)..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-xs font-sans text-slate-800 focus:border-blue-900 focus:outline-none focus:ring-1 focus:ring-blue-900 transition-all resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center rounded-lg bg-blue-900 py-3.5 text-xs font-bold text-white shadow-md transition-colors hover:bg-blue-800 focus:outline-none disabled:bg-slate-400"
                >
                  {submitting ? (
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  ) : (
                    <>
                      <span>Ajukan Evaluasi Hukum Perkara</span>
                      <Send className="ml-2 h-3.5 w-3.5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
