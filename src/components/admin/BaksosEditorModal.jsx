import React, { useState, useEffect } from 'react';
import {
  X,
  HeartHandshake,
  Stethoscope,
  Activity,
  Users,
  CheckCircle2,
  Plus,
  Trash2,
  Sparkles,
  CreditCard
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import CaptchaBox from '../common/CaptchaBox';

export default function BaksosEditorModal({
  isOpen,
  onClose,
  initialData = null,
  onSuccess
}) {
  const {
    baksosContent,
    updateBaksosContent,
    addBaksosActivity,
    updateBaksosActivity,
    deleteBaksosActivity,
    resetBaksosContent
  } = useAdmin();

  const [activeTab, setActiveTab] = useState('activities'); // 'activities' | 'pillars' | 'donation'

  // Header & General
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');

  // Activities list
  const [activities, setActivities] = useState([]);

  // Pillars list
  const [pillars, setPillars] = useState([]);

  // Donation info
  const [bankName, setBankName] = useState('');
  const [accountNo, setAccountNo] = useState('');
  const [accountName, setAccountName] = useState('');
  const [donationNote, setDonationNote] = useState('');

  // Captcha validation (default true for authenticated admin)
  const [isCaptchaValid, setIsCaptchaValid] = useState(true);
  const [captchaError, setCaptchaError] = useState('');

  useEffect(() => {
    if (baksosContent) {
      setTitle(baksosContent.title || 'Bakti Sosial Kemanusiaan WALUBI');
      setSubtitle(baksosContent.subtitle || '');
      setActivities(Array.isArray(baksosContent.activities) ? [...baksosContent.activities] : []);
      setPillars(Array.isArray(baksosContent.pillars) ? [...baksosContent.pillars] : []);
      setBankName(baksosContent.donation?.bankName || 'BCA (Bank Central Asia)');
      setAccountNo(baksosContent.donation?.accountNo || '001-388-9999');
      setAccountName(baksosContent.donation?.accountName || 'WALUBI Peduli Kemanusiaan');
      setDonationNote(baksosContent.donation?.note || '');
    }
  }, [baksosContent, isOpen]);

  if (!isOpen) return null;

  const handleSave = (e) => {
    e.preventDefault();

    if (!isCaptchaValid) {
      setCaptchaError('Mohon selesaikan verifikasi captcha keamanan sebelum menyimpan.');
      return;
    }

    const payload = {
      title: title.trim(),
      subtitle: subtitle.trim(),
      pillars,
      activities,
      donation: {
        bankName: bankName.trim(),
        accountNo: accountNo.trim(),
        accountName: accountName.trim(),
        note: donationNote.trim()
      }
    };

    updateBaksosContent(payload);
    if (onSuccess) onSuccess('Konten dan rekam jejak Bakti Sosial WALUBI berhasil diperbarui!');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden my-6 border border-gray-100 flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gradient-to-r from-zinc-900 to-zinc-800 text-white sticky top-0 z-20">
          <div className="flex items-center gap-2.5">
            <HeartHandshake className="w-5 h-5 text-amber-400" />
            <div>
              <h3 className="text-base sm:text-lg font-black tracking-tight">
                Pengaturan Materi Bakti Sosial Kemanusiaan
              </h3>
              <p className="text-[11px] text-zinc-300">
                Kelola rekam jejak misi kemanusiaan, 3 pilar layanan, dan rekening donasi WALUBI Peduli
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-300 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Section Tabs inside modal */}
        <div className="bg-gray-100 p-2 border-b border-gray-200 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          {[
            { id: 'activities', label: 'Rekam Jejak Misi' },
            { id: 'pillars', label: '3 Pilar Layanan' },
            { id: 'donation', label: 'Rekening Donasi Peduli' }
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              type="button"
              className={`px-3 py-2 rounded-xl text-xs font-bold shrink-0 transition-colors cursor-pointer ${
                activeTab === t.id
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'text-gray-600 hover:bg-gray-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="overflow-y-auto p-6 space-y-5 text-xs text-gray-700">
          
          {/* TAB 1: ACTIVITIES */}
          {activeTab === 'activities' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block font-bold text-gray-900 uppercase tracking-wider text-[11px]">
                    Judul Halaman Baksos
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-bold text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block font-bold text-gray-900 uppercase tracking-wider text-[11px]">
                    Uraian Semangat Kemanusiaan
                  </label>
                  <input
                    type="text"
                    value={subtitle}
                    onChange={(e) => setSubtitle(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="font-bold text-gray-900 text-xs uppercase tracking-wider">
                  Daftar Kegiatan & Misi Kemanusiaan ({activities.length})
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const newAct = {
                      id: `act-${Date.now()}`,
                      badge: 'Kota / Provinsi · Bulan 2026',
                      badgeColor: 'red',
                      title: 'Nama Kegiatan Bakti Sosial',
                      desc: 'Uraian pelaksanaan bantuan, jumlah penerima manfaat, dan dokter/relawan yang bertugas...'
                    };
                    setActivities([newAct, ...activities]);
                  }}
                  className="px-3 py-1 bg-red-50 text-red-700 hover:bg-red-100 rounded-lg font-bold text-[11px] flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>+ Tambah Kegiatan Misi</span>
                </button>
              </div>

              <div className="space-y-3">
                {activities.map((act, idx) => (
                  <div key={act.id || idx} className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <input
                        type="text"
                        value={act.badge}
                        onChange={(e) => {
                          const copy = [...activities];
                          copy[idx].badge = e.target.value;
                          setActivities(copy);
                        }}
                        placeholder="Lokasi · Waktu"
                        className="font-bold text-red-600 bg-white px-2.5 py-1 rounded-lg border border-gray-200 text-xs flex-1"
                      />
                      <select
                        value={act.badgeColor || 'red'}
                        onChange={(e) => {
                          const copy = [...activities];
                          copy[idx].badgeColor = e.target.value;
                          setActivities(copy);
                        }}
                        className="bg-white px-2 py-1 rounded-lg border border-gray-200 text-xs font-semibold"
                      >
                        <option value="red">Merah</option>
                        <option value="blue">Biru</option>
                        <option value="emerald">Hijau</option>
                        <option value="amber">Kuning</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => {
                          const copy = activities.filter((_, i) => i !== idx);
                          setActivities(copy);
                        }}
                        className="text-gray-400 hover:text-red-600 p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <input
                      type="text"
                      value={act.title}
                      onChange={(e) => {
                        const copy = [...activities];
                        copy[idx].title = e.target.value;
                        setActivities(copy);
                      }}
                      placeholder="Judul kegiatan bakti sosial"
                      className="w-full bg-white px-2.5 py-1.5 rounded-lg border border-gray-200 text-xs font-bold text-gray-900"
                    />

                    <textarea
                      rows="2"
                      value={act.desc}
                      onChange={(e) => {
                        const copy = [...activities];
                        copy[idx].desc = e.target.value;
                        setActivities(copy);
                      }}
                      placeholder="Deskripsi kegiatan..."
                      className="w-full bg-white p-2 rounded-lg border border-gray-200 text-xs leading-relaxed"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: PILLARS */}
          {activeTab === 'pillars' && (
            <div className="space-y-4">
              <span className="font-bold text-gray-900 text-xs uppercase tracking-wider block">
                3 Pilar Utama Gerakan Sosial WALUBI
              </span>

              <div className="space-y-3">
                {pillars.map((pil, idx) => (
                  <div key={pil.id || idx} className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-red-600 text-xs">Pilar {idx + 1}:</span>
                      <input
                        type="text"
                        value={pil.title}
                        onChange={(e) => {
                          const copy = [...pillars];
                          copy[idx].title = e.target.value;
                          setPillars(copy);
                        }}
                        className="flex-1 bg-white px-2.5 py-1 rounded-lg border border-gray-200 font-bold text-xs"
                      />
                    </div>
                    <textarea
                      rows="2"
                      value={pil.desc}
                      onChange={(e) => {
                        const copy = [...pillars];
                        copy[idx].desc = e.target.value;
                        setPillars(copy);
                      }}
                      className="w-full bg-white p-2 rounded-lg border border-gray-200 text-xs leading-relaxed"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: DONATION */}
          {activeTab === 'donation' && (
            <div className="space-y-4">
              <span className="font-bold text-gray-900 text-xs uppercase tracking-wider block">
                Rekening Resmi Penyaluran Donasi Kemanusiaan
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block font-bold text-gray-700 uppercase tracking-wider text-[11px]">
                    Nama Bank
                  </label>
                  <input
                    type="text"
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    placeholder="Contoh: BCA (Bank Central Asia)"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-bold"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block font-bold text-gray-700 uppercase tracking-wider text-[11px]">
                    Nomor Rekening
                  </label>
                  <input
                    type="text"
                    value={accountNo}
                    onChange={(e) => setAccountNo(e.target.value)}
                    placeholder="Contoh: 001-388-9999"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-mono font-bold"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block font-bold text-gray-700 uppercase tracking-wider text-[11px]">
                    Atas Nama Rekening
                  </label>
                  <input
                    type="text"
                    value={accountName}
                    onChange={(e) => setAccountName(e.target.value)}
                    placeholder="Contoh: WALUBI Peduli Kemanusiaan"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-bold"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block font-bold text-gray-700 uppercase tracking-wider text-[11px]">
                    Kontak Konfirmasi Transfer
                  </label>
                  <input
                    type="text"
                    value={donationNote}
                    onChange={(e) => setDonationNote(e.target.value)}
                    placeholder="Contoh: WhatsApp Sekretariat: 0812-9988-7766"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Keamanan Captcha */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center gap-2 text-slate-800 font-bold">
              <Sparkles className="w-4 h-4 text-red-600" />
              <span>Verifikasi Keamanan Administrator</span>
            </div>
            <CaptchaBox
              onVerify={(status) => {
                setIsCaptchaValid(status);
                if (status) setCaptchaError('');
              }}
              inputClassName="py-2 text-xs"
            />
            {captchaError && (
              <p className="text-[11px] text-red-600 font-bold">
                {captchaError}
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="pt-3 border-t border-gray-200 flex items-center justify-end gap-3 sticky bottom-0 bg-white py-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold text-gray-600 hover:bg-gray-100 rounded-xl transition-colors cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={!isCaptchaValid}
              className={`px-5 py-2.5 rounded-xl font-black text-xs text-white shadow-md transition-all flex items-center gap-2 ${
                isCaptchaValid
                  ? 'bg-red-600 hover:bg-red-700 cursor-pointer'
                  : 'bg-gray-400 cursor-not-allowed opacity-60'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Simpan Perubahan Materi Baksos</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
