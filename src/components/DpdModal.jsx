import React, { useState } from 'react';
import { X, MapPin, Search, UserCheck, ShieldCheck, Instagram, Map, LayoutGrid } from 'lucide-react';
import { DPD_DATA } from '../data/walubiData';
import IndonesiaMap from './common/IndonesiaMap';

function InstagramIcon({ className = "w-3.5 h-3.5 fill-current" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  );
}

export default function DpdModal({ isOpen, onClose, dpdList = null }) {
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState('all'); // 'all' (map + grid) | 'map' | 'grid'

  if (!isOpen) return null;

  const dataList = dpdList || DPD_DATA;

  const filtered = dataList.filter(dpd => 
    dpd.province.toLowerCase().includes(search.toLowerCase()) ||
    dpd.location.toLowerCase().includes(search.toLowerCase()) ||
    dpd.leader.toLowerCase().includes(search.toLowerCase()) ||
    (dpd.instagram && dpd.instagram.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden my-4 border border-gray-100 flex flex-col max-h-[94vh]">
        
        {/* Header */}
        <div className="px-6 py-4 sm:py-5 border-b border-gray-100 flex items-center justify-between gap-4 bg-white sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center text-red-600 shadow-xs">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-black text-gray-900">
                  Direktori DPD WALUBI se-Indonesia
                </h2>
                <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] font-black bg-red-600 text-white">
                  {dataList.length} DPD
                </span>
              </div>
              <p className="text-xs text-gray-500 font-medium">
                Peta sebaran & sekretariat kepengurusan daerah tingkat provinsi
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Toolbar & View Toggle */}
        <div className="px-6 py-3 bg-gray-50 border-b border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Cari provinsi, kota, ketua, atau IG..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-gray-200 rounded-xl focus:outline-hidden focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs font-bold"
              >
                ×
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 self-end sm:self-center">
            <button
              onClick={() => setViewMode(viewMode === 'map' ? 'all' : 'map')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'map'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white hover:bg-gray-100 text-gray-700 border border-gray-200'
              }`}
            >
              <Map className="w-3.5 h-3.5" />
              <span>Peta Saja</span>
            </button>
            <button
              onClick={() => setViewMode('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'all'
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'bg-white hover:bg-gray-100 text-gray-700 border border-gray-200'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Peta & Daftar</span>
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="overflow-y-auto p-4 sm:p-6 flex-1 space-y-6">
          {/* Peta Interaktif Indonesia */}
          {(viewMode === 'all' || viewMode === 'map') && (
            <div className="animate-in fade-in duration-200">
              <IndonesiaMap
                dpdList={dataList}
                selectedProvince={search}
                onSelectProvince={(prov) => setSearch(prov)}
                variant="banner"
              />
            </div>
          )}

          {/* DPD Cards Grid */}
          {(viewMode === 'all' || viewMode === 'grid') && (
            <div>
              <div className="flex items-center justify-between mb-3 text-xs font-bold text-gray-500">
                <span>Daftar Sekretariat ({filtered.length} DPD)</span>
                {search && (
                  <button onClick={() => setSearch('')} className="text-red-600 hover:underline">
                    Reset Filter: "{search}"
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filtered.map((dpd, idx) => (
                  <div
                    key={`dpd-modal-${idx}`}
                    className="p-5 rounded-2xl border border-gray-200 bg-white hover:border-red-300 hover:shadow-md transition-all space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-bold text-red-600 uppercase tracking-wider bg-red-50 px-2 py-0.5 rounded">
                          {dpd.location}
                        </span>
                        <h3 className="text-base font-extrabold text-gray-900 mt-1">
                          DPD WALUBI {dpd.province}
                        </h3>
                      </div>
                      <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full whitespace-nowrap">
                        {dpd.status || 'Aktif'}
                      </span>
                    </div>

                    <p className="text-xs text-gray-600 leading-relaxed font-medium">
                      {dpd.address}
                    </p>

                    <div className="pt-2 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-1.5 text-gray-700 font-semibold">
                        <UserCheck className="w-3.5 h-3.5 text-red-600" />
                        <span>Ketua: {dpd.leader}</span>
                      </div>
                      {dpd.instagram ? (
                        <a
                          href={`https://instagram.com/${dpd.instagram.replace('@', '')}`}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1 text-pink-600 font-bold hover:underline"
                        >
                          <InstagramIcon className="w-3.5 h-3.5" />
                          <span>{dpd.instagram}</span>
                        </a>
                      ) : (
                        <span className="text-[11px] text-gray-400">IG: Menunggu Registrasi</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

      </div>
    </div>
  );
}
