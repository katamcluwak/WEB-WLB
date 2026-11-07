import React, { useState, useMemo } from 'react';
import {
  Compass,
  X,
  MapPin,
  Search,
  Navigation,
  Phone,
  MessageCircle,
  Clock,
  User,
  Building2,
  ExternalLink,
  LocateFixed,
  Loader2,
  Check
} from 'lucide-react';
import {
  VIHARA_DIRECTORY_DATA,
  calculateDistanceKm,
  getGoogleMapsNavigationUrl
} from '../../data/viharaDirectoryData';

export default function ViharaDirectoryModal({ isOpen, onClose }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMajelis, setSelectedMajelis] = useState('Semua');
  const [userLocation, setUserLocation] = useState(null);
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState('');

  const majelisOptions = [
    'Semua',
    'Mapanbumi',
    'Mahabudhi',
    'MUNI',
    'MBMI',
    'LKBI',
    'Majubuthi',
    'MABGI',
    'ZFZ Kasogatan',
    'Majabumi TS',
    'Majubumi',
    'Martrisia Agung',
    'Palpung',
    'Madhatantri',
    'PBDNSI'
  ];

  // Request browser GPS position
  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setLocationError('Peramban Anda tidak mendukung penentuan lokasi GPS.');
      return;
    }
    setLocating(true);
    setLocationError('');

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude
        });
        setLocating(false);
      },
      (err) => {
        setLocating(false);
        setLocationError('Izin akses lokasi ditolak. Anda tetap dapat mencari vihara berdasarkan kota atau majelis.');
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  // Filter & calculate distance if location available
  const viharaList = useMemo(() => {
    const list = VIHARA_DIRECTORY_DATA.map((v) => {
      let distance = null;
      if (userLocation && v.coordinates?.lat && v.coordinates?.lng) {
        distance = calculateDistanceKm(
          userLocation.lat,
          userLocation.lng,
          v.coordinates.lat,
          v.coordinates.lng
        );
      }
      return { ...v, distance };
    });

    const filtered = list.filter((v) => {
      const matchMajelis = selectedMajelis === 'Semua' || v.majelis === selectedMajelis;
      const q = searchQuery.toLowerCase().trim();
      const matchQuery =
        !q ||
        v.name.toLowerCase().includes(q) ||
        v.city.toLowerCase().includes(q) ||
        v.province.toLowerCase().includes(q) ||
        v.address.toLowerCase().includes(q) ||
        v.leader.toLowerCase().includes(q);

      return matchMajelis && matchQuery;
    });

    // If user located, sort by closest distance
    if (userLocation) {
      filtered.sort((a, b) => {
        if (a.distance === null) return 1;
        if (b.distance === null) return -1;
        return a.distance - b.distance;
      });
    }

    return filtered;
  }, [searchQuery, selectedMajelis, userLocation]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl border border-blue-200/60 w-full max-w-5xl max-h-[92vh] flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-800 text-white flex items-center justify-between shrink-0 shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 shadow-inner">
              <Building2 className="w-6 h-6 text-sky-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-sky-300 text-blue-950">
                  14 Majelis Anggota WALUBI
                </span>
                <span className="text-blue-200 text-xs font-semibold">Lintas 34 Provinsi</span>
              </div>
              <h2 className="text-lg sm:text-xl font-black tracking-tight leading-snug">
                Direktori Rumah Ibadah, Vihara & Candi
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white"
            title="Tutup Direktori"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* GPS Quick Nearby Toolbar */}
        <div className="px-6 py-3.5 bg-blue-50/80 border-b border-blue-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2">
            <LocateFixed className="w-4 h-4 text-blue-600 shrink-0" />
            <p className="text-xs text-blue-950 font-medium">
              {userLocation
                ? '✅ Lokasi Anda terdeteksi. Direktori diurutkan berdasarkan jarak terdekat.'
                : 'Aktifkan GPS untuk menemukan vihara dan cetiya terdekat dari posisi Anda saat ini.'}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {locationError && (
              <span className="text-[11px] text-red-600 font-semibold">{locationError}</span>
            )}
            <button
              onClick={handleGetLocation}
              disabled={locating}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-bold text-xs shadow-2xs transition-all active:scale-95 ${
                userLocation
                  ? 'bg-emerald-600 text-white'
                  : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/20'
              }`}
            >
              {locating ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Mencari Lokasi...</span>
                </>
              ) : userLocation ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>GPS Aktif (Urut Jarak)</span>
                </>
              ) : (
                <>
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Cari Vihara Terdekat (GPS)</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Search & Majelis Filter Toolbar */}
        <div className="px-6 py-3.5 bg-gray-50/80 border-b border-gray-200 flex flex-col md:flex-row items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
            <span className="text-xs font-bold text-gray-500 shrink-0">Majelis:</span>
            <div className="flex items-center gap-1.5 flex-nowrap">
              {majelisOptions.slice(0, 7).map((m) => (
                <button
                  key={m}
                  onClick={() => setSelectedMajelis(m)}
                  className={`px-2.5 py-1 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    selectedMajelis === m
                      ? 'bg-blue-700 text-white shadow-2xs'
                      : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {m}
                </button>
              ))}
              <select
                value={selectedMajelis}
                onChange={(e) => setSelectedMajelis(e.target.value)}
                className="px-2.5 py-1 bg-white border border-gray-200 rounded-xl text-xs font-bold text-gray-700 focus:outline-none"
              >
                <option value="Semua">Semua Majelis...</option>
                {majelisOptions.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari vihara, kota, alamat, pimpinan..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-white border border-gray-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Vihara Cards List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {viharaList.length === 0 ? (
            <div className="text-center py-16 text-gray-500">
              <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-sm font-bold">Tidak ada vihara yang sesuai dengan kriteria pencarian Anda.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {viharaList.map((v) => {
                const mapsUrl = getGoogleMapsNavigationUrl(v);
                const waMessage = encodeURIComponent(
                  `Namo Buddhaya. Saya ingin menanyakan jadwal kebaktian & kegiatan keumatan di ${v.name}. Terima kasih.`
                );
                const waUrl = v.whatsapp ? `https://wa.me/${v.whatsapp}?text=${waMessage}` : null;

                return (
                  <div
                    key={v.id}
                    className="p-4 sm:p-5 rounded-2xl bg-white border border-gray-200/90 hover:border-blue-300 hover:shadow-md transition-all flex flex-col justify-between space-y-3 relative group"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-blue-100 text-blue-900 border border-blue-200 shadow-2xs">
                            {v.type}
                          </span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200">
                            {v.majelis}
                          </span>
                        </div>
                        {v.distance !== null && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-black px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-200">
                            <Navigation className="w-3 h-3 text-emerald-600" />
                            {v.distance} km
                          </span>
                        )}
                      </div>

                      <h3 className="text-base sm:text-lg font-black text-gray-900 tracking-tight leading-snug">
                        {v.name}
                      </h3>

                      <div className="text-xs text-gray-600 flex items-start gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">
                          {v.address}, <span className="font-semibold text-gray-800">{v.city}</span>, {v.province}
                        </span>
                      </div>

                      {v.leader && (
                        <div className="text-xs text-gray-600 flex items-center gap-1.5 pt-0.5">
                          <User className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                          <span>Pimpinan / Rohaniwan: <strong className="text-gray-800 font-semibold">{v.leader}</strong></span>
                        </div>
                      )}

                      {v.schedule && (
                        <div className="text-xs text-blue-900 bg-blue-50/70 p-2.5 rounded-xl border border-blue-100 flex items-start gap-1.5 mt-1">
                          <Clock className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                          <span className="leading-snug">{v.schedule}</span>
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2">
                        {waUrl && (
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold border border-emerald-200 transition-colors shadow-2xs"
                            title="Chat WhatsApp pengurus vihara"
                          >
                            <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                            <span>WhatsApp</span>
                          </a>
                        )}

                        {v.phone && (
                          <a
                            href={`tel:${v.phone}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-700 text-xs font-bold border border-gray-200 transition-colors shadow-2xs"
                            title={`Telepon ${v.phone}`}
                          >
                            <Phone className="w-3.5 h-3.5 text-gray-500" />
                            <span>{v.phone}</span>
                          </a>
                        )}
                      </div>

                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-2xs transition-all active:scale-95"
                        title="Buka rute navigasi Google Maps"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Buka di Google Maps</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="px-6 py-3 bg-gray-50 border-t border-gray-200 text-center text-[11px] text-gray-500 font-medium shrink-0">
          Data direktori resmi dihimpun dari 14 Majelis Agama Buddha se-Indonesia di bawah koordinasi DPP WALUBI.
        </div>
      </div>
    </div>
  );
}
