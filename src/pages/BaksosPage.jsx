import React, { useState, useEffect } from 'react';
import {
  HeartHandshake,
  Stethoscope,
  Activity,
  Users,
  Home,
  ChevronRight,
  CheckCircle2,
  Edit3,
  Plus,
  Sparkles,
  Lock,
  CreditCard,
  Phone
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { DEFAULT_BAKSOS_CONTENT } from '../data/defaultSiteContent';
import BaksosEditorModal from '../components/admin/BaksosEditorModal';

export default function BaksosPage({ onNavigate }) {
  const { baksosContent, currentUser, isAuthenticated } = useAdmin();
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [toast, setToast] = useState('');

  const content = baksosContent || DEFAULT_BAKSOS_CONTENT;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const isAdmin = Boolean(isAuthenticated && (currentUser?.role === 'Super Administrator' || currentUser?.role === 'Administrator'));

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 4000);
  };

  const pillarIcons = [Stethoscope, Activity, Users];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-200">
      
      {/* 1. Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
        <button
          onClick={() => onNavigate('home')}
          className="hover:text-red-600 flex items-center gap-1 cursor-pointer transition-colors"
        >
          <Home className="w-3.5 h-3.5" />
          <span>Beranda</span>
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
        <span className="text-gray-700 font-bold">Bakti Sosial Kemanusiaan</span>
      </nav>

      {/* Toast Notification */}
      {toast && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2.5 animate-in slide-in-from-top-2 duration-200 shadow-sm">
          <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* 2. Hero Banner */}
      <div className="bg-gradient-to-r from-[#18181b] to-[#27272a] text-white p-8 sm:p-10 rounded-3xl space-y-4 shadow-md border border-gray-800 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-3">
            <span className="px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-amber-500 text-gray-950 inline-block">
              Aksi Kemanusiaan
            </span>
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
              {content.title || 'Bakti Sosial Kemanusiaan WALUBI'}
            </h1>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl font-normal leading-relaxed">
              {content.subtitle || 'Pengabdian tulus berlandaskan cinta kasih (Metta) dan welas asih (Karuna) tanpa membedakan suku, agama, dan golongan di seluruh pelosok nusantara.'}
            </p>
          </div>

          {/* Admin edit button */}
          <div className="shrink-0 flex items-center gap-2">
            {isAdmin ? (
              <button
                onClick={() => setIsEditorOpen(true)}
                className="px-4 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-gray-950 font-black text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer transform hover:-translate-y-0.5"
                title="Edit konten bakti sosial"
              >
                <Edit3 className="w-4 h-4" />
                <span>Edit Materi Baksos</span>
              </button>
            ) : (
              <button
                onClick={() => onNavigate('admin')}
                className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5 text-amber-300" />
                <span>Login Pengelola</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 3. Three Main Pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {content.pillars?.map((pil, idx) => {
          const Icon = pillarIcons[idx % pillarIcons.length];
          const colors = [
            { bg: 'bg-blue-50', text: 'text-blue-600' },
            { bg: 'bg-red-50', text: 'text-red-600' },
            { bg: 'bg-emerald-50', text: 'text-emerald-600' }
          ][idx % 3];

          return (
            <div key={pil.id || idx} className="p-6 rounded-3xl bg-white border border-gray-200 space-y-3 shadow-xs">
              <div className={`w-12 h-12 rounded-2xl ${colors.bg} ${colors.text} flex items-center justify-center`}>
                <Icon className="w-6 h-6" />
              </div>
              <h2 className="font-extrabold text-gray-900 text-base">{pil.title}</h2>
              <p className="text-xs text-gray-600 leading-relaxed font-normal">
                {pil.desc}
              </p>
            </div>
          );
        })}
      </div>

      {/* 4. Rekam Jejak Kegiatan Terkini */}
      <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-10 space-y-6 shadow-xs">
        <div className="flex items-center justify-between pb-2 border-b border-gray-100">
          <div>
            <h2 className="text-xl font-black text-gray-900">
              Rekam Jejak Misi Kemanusiaan Terkini
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Aksi pelayanan kesehatan, penanggulangan bencana, dan penyaluran sembako di berbagai pelosok tanah air
            </p>
          </div>
          {isAdmin && (
            <button
              onClick={() => setIsEditorOpen(true)}
              className="px-3 py-1.5 rounded-xl bg-red-50 text-red-700 hover:bg-red-100 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>+ Tambah Misi Baksos</span>
            </button>
          )}
        </div>

        <div className="space-y-4">
          {content.activities?.map((act, idx) => (
            <div key={act.id || idx} className="p-5 rounded-2xl bg-gray-50 border border-gray-200 space-y-1.5">
              <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                act.badgeColor === 'blue'
                  ? 'text-blue-700 bg-blue-100'
                  : act.badgeColor === 'emerald'
                  ? 'text-emerald-800 bg-emerald-100'
                  : act.badgeColor === 'amber'
                  ? 'text-amber-800 bg-amber-100'
                  : 'text-red-600 bg-red-100'
              }`}>
                {act.badge}
              </span>
              <h3 className="font-bold text-base text-gray-900">
                {act.title}
              </h3>
              <p className="text-xs text-gray-600 font-normal leading-relaxed">
                {act.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Rekening Donasi WALUBI Peduli */}
      {content.donation && (
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-xs">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800">
                Partisipasi Kemanusiaan
              </span>
              <h3 className="text-lg font-black text-gray-900">
                Salurkan Kepedulian Anda Bersama WALUBI Peduli
              </h3>
            </div>
          </div>

          <div className="p-4 bg-white rounded-2xl border border-amber-200 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <span className="text-gray-400 font-bold block text-[10px] uppercase">Bank Penerima</span>
              <span className="font-black text-gray-900 text-sm">{content.donation.bankName}</span>
            </div>
            <div>
              <span className="text-gray-400 font-bold block text-[10px] uppercase">Nomor Rekening</span>
              <span className="font-mono font-black text-red-600 text-base">{content.donation.accountNo}</span>
            </div>
            <div>
              <span className="text-gray-400 font-bold block text-[10px] uppercase">Atas Nama</span>
              <span className="font-black text-gray-900 text-sm">{content.donation.accountName}</span>
            </div>
          </div>

          {content.donation.note && (
            <p className="text-xs text-amber-900 font-medium">
              ℹ️ {content.donation.note}
            </p>
          )}
        </div>
      )}

      {/* Editor Modal */}
      <BaksosEditorModal
        isOpen={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
        onSuccess={(msg) => showToast(msg)}
      />

    </div>
  );
}
