import React, { useState, useMemo } from 'react';
import {
  Building2,
  Trees,
  Search,
  Plus,
  Edit2,
  Trash2,
  RotateCcw,
  MapPin,
  User,
  Phone,
  Mail,
  Printer,
  Navigation,
  Check,
  FileText
} from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';

export default function ViharasTab({ showToast }) {
  const {
    viharas = [],
    addVihara,
    updateVihara,
    deleteVihara,
    clearAllViharas,
    resetViharasToDefault
  } = useAdmin();

  const [selectedArea, setSelectedArea] = useState('Semua');
  const [search, setSearch] = useState('');
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    mandarinName: '',
    name: '',
    tier: 'Leizangsi (雷藏寺)',
    type: 'Vihara',
    majelis: 'ZFZ Kasogatan',
    areaType: 'Perkotaan',
    province: 'DKI Jakarta',
    city: '',
    address: '',
    leader: '',
    phone: '',
    whatsapp: '',
    fax: '',
    email: '',
    note: '',
    schedule: 'Puja Bakti Tantrayana Zhenfozong: Setiap Sabtu / Minggu & Ce It / Cap Go',
    lat: '',
    lng: ''
  });

  const areaCounts = useMemo(() => {
    const list = Array.isArray(viharas) ? viharas : [];
    return {
      total: list.length,
      perkotaan: list.filter(v => v.areaType === 'Perkotaan').length,
      pedesaan: list.filter(v => v.areaType === 'Pedesaan').length
    };
  }, [viharas]);

  const filteredViharas = useMemo(() => {
    return (Array.isArray(viharas) ? viharas : []).filter(v => {
      const matchArea = selectedArea === 'Semua' || v.areaType === selectedArea;
      const q = search.toLowerCase().trim();
      const matchQuery =
        !q ||
        (v.name && v.name.toLowerCase().includes(q)) ||
        (v.mandarinName && v.mandarinName.toLowerCase().includes(q)) ||
        (v.city && v.city.toLowerCase().includes(q)) ||
        (v.province && v.province.toLowerCase().includes(q)) ||
        (v.address && v.address.toLowerCase().includes(q)) ||
        (v.leader && v.leader.toLowerCase().includes(q)) ||
        (v.tier && v.tier.toLowerCase().includes(q)) ||
        (v.note && v.note.toLowerCase().includes(q));

      return matchArea && matchQuery;
    });
  }, [viharas, selectedArea, search]);

  const openAdd = () => {
    setEditingId(null);
    setForm({
      mandarinName: '',
      name: '',
      tier: 'Leizangsi (雷藏寺)',
      type: 'Vihara',
      majelis: 'ZFZ Kasogatan',
      areaType: 'Perkotaan',
      province: 'DKI Jakarta',
      city: '',
      address: '',
      leader: '',
      phone: '',
      whatsapp: '',
      fax: '',
      email: '',
      note: '',
      schedule: 'Puja Bakti Tantrayana Zhenfozong: Setiap Sabtu / Minggu & Ce It / Cap Go',
      lat: '',
      lng: ''
    });
    setIsEditorOpen(true);
  };

  const openEdit = (v) => {
    setEditingId(v.id);
    setForm({
      mandarinName: v.mandarinName || '',
      name: v.name || '',
      tier: v.tier || 'Leizangsi (雷藏寺)',
      type: v.type || 'Vihara',
      majelis: v.majelis || 'ZFZ Kasogatan',
      areaType: v.areaType || 'Perkotaan',
      province: v.province || '',
      city: v.city || '',
      address: v.address || '',
      leader: v.leader || '',
      phone: v.phone || '',
      whatsapp: v.whatsapp || '',
      fax: v.fax || '',
      email: v.email || '',
      note: v.note || '',
      schedule: v.schedule || '',
      lat: v.coordinates?.lat ? String(v.coordinates.lat) : '',
      lng: v.coordinates?.lng ? String(v.coordinates.lng) : ''
    });
    setIsEditorOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name || !form.city) {
      alert('Mohon isi Nama Vihara dan Kota/Kabupaten.');
      return;
    }

    const payload = {
      ...form,
      coordinates: {
        lat: form.lat ? parseFloat(form.lat) : null,
        lng: form.lng ? parseFloat(form.lng) : null
      }
    };

    if (editingId) {
      updateVihara(editingId, payload);
      if (showToast) showToast('Data vihara berhasil diperbarui!');
    } else {
      addVihara(payload);
      if (showToast) showToast('Vihara baru berhasil ditambahkan ke direktori!');
    }
    setIsEditorOpen(false);
    setEditingId(null);
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Yakin ingin menghapus data vihara "${name}"?`)) {
      deleteVihara(id);
      if (showToast) showToast('Vihara berhasil dihapus dari direktori.');
    }
  };

  const handleResetToDefault = () => {
    if (window.confirm('Muat ulang 65 Data Resmi Vihara Zhenfozong Kasogatan (27 Desa & 38 Perkotaan)?')) {
      resetViharasToDefault();
      if (showToast) showToast('65 Data Resmi Vihara ZFZ Kasogatan berhasil dipulihkan!');
    }
  };

  const handleClearAll = () => {
    if (window.confirm('PERINGATAN: Singkirkan / Kosongkan seluruh data vihara pada semua majelis?')) {
      clearAllViharas();
      if (showToast) showToast('Seluruh data vihara telah dikosongkan.');
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-blue-100 text-blue-900 border border-blue-200">
              Direktori Resmi ZFZ Kasogatan
            </span>
            <span className="text-xs text-gray-500 font-semibold">Total {areaCounts.total} Rumah Ibadah Terdaftar</span>
          </div>
          <h3 className="text-xl font-black text-gray-900 mt-1">
            Pengaturan Direktori Rumah Ibadah & Vihara Terdekat
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">
            Kelola data 65 Rumah Ibadah Majelis Zhenfozong Kasogatan dengan pemisahan tegas antara Vihara Perkotaan (38) dan Vihara Desa (27).
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap self-start sm:self-center">
          <button
            onClick={openAdd}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Vihara</span>
          </button>
          <button
            onClick={handleResetToDefault}
            className="px-3 py-2 rounded-xl border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-800 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Muat ulang 65 Data Resmi Vihara ZFZ Kasogatan"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Muat 65 Resmi</span>
          </button>
          <button
            onClick={handleClearAll}
            className="px-3 py-2 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-red-600 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Kosongkan seluruh data vihara dari semua majelis"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Kosongkan Semua</span>
          </button>
        </div>
      </div>

      {/* Primary Area Filter Tabs */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-200">
        <div className="flex items-center gap-1.5 w-full sm:w-auto">
          <button
            onClick={() => setSelectedArea('Semua')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
              selectedArea === 'Semua'
                ? 'bg-blue-600 text-white shadow-2xs'
                : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-100'
            }`}
          >
            <span>Semua Wilayah</span>
            <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${selectedArea === 'Semua' ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-700'}`}>
              {areaCounts.total}
            </span>
          </button>

          <button
            onClick={() => setSelectedArea('Perkotaan')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
              selectedArea === 'Perkotaan'
                ? 'bg-indigo-600 text-white shadow-2xs'
                : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-100'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Perkotaan</span>
            <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${selectedArea === 'Perkotaan' ? 'bg-white/20 text-white' : 'bg-indigo-50 text-indigo-800'}`}>
              {areaCounts.perkotaan}
            </span>
          </button>

          <button
            onClick={() => setSelectedArea('Pedesaan')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
              selectedArea === 'Pedesaan'
                ? 'bg-emerald-600 text-white shadow-2xs'
                : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-100'
            }`}
          >
            <Trees className="w-3.5 h-3.5" />
            <span>Vihara Desa</span>
            <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${selectedArea === 'Pedesaan' ? 'bg-white/20 text-white' : 'bg-emerald-50 text-emerald-800'}`}>
              {areaCounts.pedesaan}
            </span>
          </button>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari Hanzi, nama, kota, tangzhu..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-white border border-gray-300 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Editor Drawer */}
      {isEditorOpen && (
        <form onSubmit={handleSave} className="bg-blue-50/70 p-5 rounded-2xl border border-blue-200 space-y-4 animate-in fade-in">
          <h4 className="font-bold text-sm text-blue-950 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-blue-600" />
            <span>{editingId ? 'Edit Data Rumah Ibadah' : 'Tambah Rumah Ibadah / Vihara Baru'}</span>
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div>
              <label className="block font-bold text-gray-700 mb-1">Nama Mandarin (中文名)</label>
              <input
                type="text"
                value={form.mandarinName}
                onChange={(e) => setForm({ ...form, mandarinName: e.target.value })}
                placeholder="印尼雷藏寺 / 圓果雷藏寺"
                className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl text-xs font-bold font-serif"
              />
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">Nama Vihara Indonesia (印尼名) *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Vihara Vajra Bumi Nusantara"
                className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl text-xs font-bold"
              />
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">Kategori Wilayah *</label>
              <select
                value={form.areaType}
                onChange={(e) => setForm({ ...form, areaType: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl text-xs font-black text-blue-900"
              >
                <option value="Perkotaan">🏙️ Vihara Perkotaan (Urban)</option>
                <option value="Pedesaan">🌾 Vihara Desa (Pedesaan / Rural)</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">Tingkatan / Tier</label>
              <select
                value={form.tier}
                onChange={(e) => setForm({ ...form, tier: e.target.value })}
                className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl text-xs font-semibold"
              >
                <option value="Leizangsi (雷藏寺)">Leizangsi (雷藏寺)</option>
                <option value="Tang (堂)">Tang (堂)</option>
                <option value="Tongxiuhui (同修會)">Tongxiuhui / Cetiya (同修會)</option>
                <option value="Vihara">Vihara</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">堂主 / Pimpinan Vihara</label>
              <input
                type="text"
                value={form.leader}
                onChange={(e) => setForm({ ...form, leader: e.target.value })}
                placeholder="Nama Tangzhu"
                className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl text-xs font-medium"
              />
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">Kota / Kabupaten *</label>
              <input
                type="text"
                required
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                placeholder="Kota Semarang / Tangerang / Cilacap"
                className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl text-xs font-medium"
              />
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">Provinsi *</label>
              <input
                type="text"
                required
                value={form.province}
                onChange={(e) => setForm({ ...form, province: e.target.value })}
                placeholder="Jawa Tengah / Banten / Lampung"
                className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl text-xs font-medium"
              />
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">Telepon</label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="021-5919080"
                className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl text-xs font-medium"
              />
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">Fax</label>
              <input
                type="text"
                value={form.fax}
                onChange={(e) => setForm({ ...form, fax: e.target.value })}
                placeholder="Nomor Fax"
                className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl text-xs font-medium"
              />
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="vihara@domain.com"
                className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl text-xs font-medium"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block font-bold text-gray-700 mb-1">Alamat Lengkap</label>
              <input
                type="text"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="Jl. ... RT/RW ... Kelurahan ..."
                className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl text-xs font-medium"
              />
            </div>

            <div className="md:col-span-3">
              <label className="block font-bold text-gray-700 mb-1">Catatan Khusus (Status Lahan / Bangunan / Surat)</label>
              <input
                type="text"
                value={form.note}
                onChange={(e) => setForm({ ...form, note: e.target.value })}
                placeholder="Keterangan renovasi, tanah, dll."
                className="w-full px-3 py-2 bg-white border border-gray-300 rounded-xl text-xs font-medium"
              />
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">Latitude GPS</label>
              <input
                type="text"
                value={form.lat}
                onChange={(e) => setForm({ ...form, lat: e.target.value })}
                placeholder="-6.2485"
                className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-xs font-mono"
              />
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">Longitude GPS</label>
              <input
                type="text"
                value={form.lng}
                onChange={(e) => setForm({ ...form, lng: e.target.value })}
                placeholder="106.5872"
                className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-xs font-mono"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsEditorOpen(false)}
              className="px-4 py-2 rounded-xl bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold transition-colors cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition-colors cursor-pointer"
            >
              Simpan Data Vihara
            </button>
          </div>
        </form>
      )}

      {/* Viharas List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredViharas.length === 0 ? (
          <div className="md:col-span-2 text-center py-12 text-gray-400 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
            <Building2 className="w-10 h-10 mx-auto mb-2 text-gray-300" />
            <p className="font-bold text-sm text-gray-700">Tidak ada vihara ditemukan.</p>
            <p className="text-xs text-gray-500 mt-1">Coba ubah kata kunci pencarian atau klik tombol "Muat 65 Resmi".</p>
          </div>
        ) : (
          filteredViharas.map((v) => {
            const isDesa = v.areaType === 'Pedesaan';
            return (
              <div
                key={v.id}
                className={`p-4 rounded-xl border transition-all flex flex-col justify-between ${
                  isDesa
                    ? 'border-emerald-200 bg-emerald-50/20 hover:border-emerald-400'
                    : 'border-blue-200 bg-blue-50/20 hover:border-blue-400'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full flex items-center gap-1 border ${
                        isDesa ? 'bg-emerald-100 text-emerald-900 border-emerald-300' : 'bg-indigo-100 text-indigo-900 border-indigo-300'
                      }`}>
                        {isDesa ? <Trees className="w-2.5 h-2.5" /> : <Building2 className="w-2.5 h-2.5" />}
                        <span>{isDesa ? '🌾 Vihara Desa' : '🏙️ Perkotaan'}</span>
                      </span>

                      {v.tier && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200">
                          {v.tier}
                        </span>
                      )}
                    </div>
                  </div>

                  {v.mandarinName && (
                    <div className="font-serif text-lg font-black text-amber-950 tracking-wider">
                      {v.mandarinName}
                    </div>
                  )}

                  <h4 className="font-bold text-sm text-gray-900 leading-snug">
                    {v.name}
                  </h4>

                  <div className="space-y-1 text-xs text-gray-600 mt-2">
                    {v.leader && (
                      <div className="font-bold text-amber-950 flex items-center gap-1">
                        <User className="w-3 h-3 text-amber-700" />
                        <span>堂主: {v.leader}</span>
                      </div>
                    )}
                    <div className="flex items-start gap-1">
                      <MapPin className="w-3 h-3 text-red-500 shrink-0 mt-0.5" />
                      <span>{v.address} — <strong>{v.city}, {v.province}</strong></span>
                    </div>
                    {v.phone && (
                      <div className="flex items-center gap-1">
                        <Phone className="w-3 h-3 text-blue-600" />
                        <span>{v.phone}</span>
                      </div>
                    )}
                    {v.note && (
                      <div className="p-1.5 rounded-lg bg-yellow-50 text-yellow-950 border border-yellow-200 text-[11px] mt-1">
                        <strong>Keterangan:</strong> {v.note}
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-3 mt-3 border-t border-gray-100 flex items-center justify-end gap-2">
                  <button
                    onClick={() => openEdit(v)}
                    className="px-2.5 py-1 rounded-lg border border-gray-200 hover:bg-blue-50 hover:text-blue-700 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1"
                  >
                    <Edit2 className="w-3 h-3" />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => handleDelete(v.id, v.name)}
                    className="px-2.5 py-1 rounded-lg border border-red-200 bg-red-50/50 hover:bg-red-100 text-red-600 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Hapus</span>
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}