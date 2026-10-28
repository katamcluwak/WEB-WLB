import React from 'react';
import { X } from 'lucide-react';

export default function DpdEditorModal({
  isOpen,
  onClose,
  editingDpd,
  handleDpdSubmit
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden my-6 border border-gray-100 flex flex-col max-h-[92vh]">
        
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-20">
          <h3 className="text-lg font-black text-gray-900">
            {editingDpd?.index !== undefined ? 'Edit DPD Provinsi' : 'Tambah DPD Baru'}
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-900 rounded-full cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleDpdSubmit} className="overflow-y-auto p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                Provinsi
              </label>
              <input
                name="province"
                type="text"
                required
                defaultValue={editingDpd?.data?.province || ''}
                placeholder="Contoh: Jawa Barat"
                className="w-full px-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl font-bold"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                Kota Kedudukan
              </label>
              <input
                name="location"
                type="text"
                required
                defaultValue={editingDpd?.data?.location || ''}
                placeholder="Contoh: Bandung"
                className="w-full px-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                Nama Ketua
              </label>
              <input
                name="leader"
                type="text"
                required
                defaultValue={editingDpd?.data?.leader || ''}
                className="w-full px-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                Akun Instagram Resmi
              </label>
              <input
                name="instagram"
                type="text"
                defaultValue={editingDpd?.data?.instagram || '@walubi.'}
                placeholder="@walubi.provinsi"
                className="w-full px-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl font-medium"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
              Alamat Sekretariat DPD
            </label>
            <textarea
              name="address"
              rows={2}
              defaultValue={editingDpd?.data?.address || ''}
              className="w-full px-3.5 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
              Status
            </label>
            <input
              name="status"
              type="text"
              defaultValue={editingDpd?.data?.status || 'Aktif'}
              className="w-full px-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl font-bold"
            />
          </div>

          <div className="pt-3 border-t border-gray-200 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold text-gray-600 hover:bg-gray-100 rounded-xl cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
            >
              Simpan Data DPD
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
