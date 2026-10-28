import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export default function SettingsTab({
  settingsForm,
  setSettingsForm,
  handleSettingsSave,
  resetToDefaults,
  showToast
}) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-6">
      <div>
        <h3 className="text-lg font-black text-gray-900">
          Pengaturan Identitas & Kontak Situs
        </h3>
        <p className="text-xs text-gray-500 mt-0.5">
          Sesuaikan alamat sekretariat, nomor telepon, email resmi, dan opsi reset data
        </p>
      </div>

      <form onSubmit={handleSettingsSave} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
              Nama Organisasi
            </label>
            <input
              type="text"
              required
              value={settingsForm.name}
              onChange={(e) => setSettingsForm({ ...settingsForm, name: e.target.value })}
              className="w-full px-3.5 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
              Singkatan / Brand
            </label>
            <input
              type="text"
              required
              value={settingsForm.shortName}
              onChange={(e) => setSettingsForm({ ...settingsForm, shortName: e.target.value })}
              className="w-full px-3.5 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl font-bold"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
            Alamat Kantor Pusat (Main Office)
          </label>
          <textarea
            rows={2}
            required
            value={settingsForm.address}
            onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
            className="w-full px-3.5 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
              Telepon
            </label>
            <input
              type="text"
              value={settingsForm.phone}
              onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
              className="w-full px-3.5 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
              Email Resmi
            </label>
            <input
              type="email"
              value={settingsForm.email}
              onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
              className="w-full px-3.5 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
              Tahun Waisak Aktif
            </label>
            <input
              type="text"
              value={settingsForm.activeBE}
              onChange={(e) => setSettingsForm({ ...settingsForm, activeBE: e.target.value })}
              className="w-full px-3.5 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl font-bold"
            />
          </div>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
          >
            Simpan Pengaturan
          </button>
        </div>
      </form>

      {/* Reset to Default Data Option */}
      <div className="p-5 rounded-2xl bg-red-50 border border-red-200 space-y-3 mt-6">
        <div className="flex items-center gap-2 text-red-700 font-bold text-sm">
          <AlertTriangle className="w-5 h-5 shrink-0" />
          <span>Reset Data ke Versi Asli Kloning</span>
        </div>
        <p className="text-xs text-red-900 leading-relaxed font-normal">
          Jika Anda ingin membatalkan semua perubahan kustom dan mengembalikan seluruh data berita, agenda, video, dan DPD persis seperti saat pertama kali dikloning dari website https://walubi.or.id/, klik tombol di bawah.
        </p>
        <div>
          <button
            type="button"
            onClick={() => {
              if (confirm('PERINGATAN: Seluruh perubahan kustom Anda akan dihapus dan dikembalikan ke data kloning asli dari walubi.or.id. Lanjutkan?')) {
                resetToDefaults();
                showToast('Data berhasil dikembalikan ke default kloning!');
              }
            }}
            className="px-4 py-2 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Kembalikan ke Data Kloning Asli</span>
          </button>
        </div>
      </div>
    </div>
  );
}
