import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  BookOpen,
  Upload,
  Globe,
  FileText,
  Layers,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Copy,
  Image as ImageIcon,
  Trash2,
  RefreshCw,
  FileImage,
  MapPin
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import CaptchaBox from '../common/CaptchaBox';
import { parseGoogleDriveUrl } from '../../utils/googleDrive';

export default function WaisakBookEditorModal({
  isOpen,
  onClose,
  initialData = null,
  onSuccess
}) {
  const { addWaisakBook, updateWaisakBook } = useAdmin();

  const [title, setTitle] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('2026');
  const [edition, setEdition] = useState('');
  const [cover, setCover] = useState('');
  const [pdfUrl, setPdfUrl] = useState('');
  const [platform, setPlatform] = useState('Google Drive');
  const [pages, setPages] = useState(64);
  const [badge, setBadge] = useState('Resmi');
  const [location, setLocation] = useState('Candi Mendut & Candi Agung Borobudur, Magelang');
  const [theme, setTheme] = useState('');
  const [description, setDescription] = useState('');
  const [buttonText, setButtonText] = useState('Buka Buku Acara');

  // Cover upload state
  const fileInputRef = useRef(null);
  const [coverMode, setCoverMode] = useState('upload'); // 'upload' | 'url'
  const [coverFileName, setCoverFileName] = useState('');
  const [coverFileSize, setCoverFileSize] = useState('');

  // Captcha state (default true for authenticated admin)
  const [isCaptchaValid, setIsCaptchaValid] = useState(true);
  const [captchaError, setCaptchaError] = useState('');

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || '');
      setMonth(initialData.month || '');
      setYear(initialData.year || '2026');
      setEdition(initialData.edition || '');
      setCover(initialData.cover || '');
      setPdfUrl(initialData.pdfUrl || '');
      setPlatform(initialData.platform || 'Google Drive');
      setPages(initialData.pages || 64);
      setBadge(initialData.badge || 'Resmi');
      setLocation(initialData.location || 'Candi Mendut & Candi Agung Borobudur, Magelang');
      setTheme(initialData.theme || '');
      setDescription(initialData.description || '');
      setButtonText(initialData.buttonText || 'Buka Buku Acara');

      if (initialData.cover?.startsWith('data:image/')) {
        setCoverMode('upload');
        setCoverFileName('sampul-buku-terunggah.png');
      } else {
        setCoverMode('url');
      }
    } else {
      setTitle('');
      setMonth('Mei 2026');
      setYear('2026');
      setEdition('Waisak 2570 BE • Candi Agung Borobudur');
      setCover('https://walubi.or.id/wp-content/uploads/2026/10/COVER-WARTA-WALUBI-EDISI-XXV-SEPTEMBER-2026-scaled.png');
      setPdfUrl('https://drive.google.com/file/d/1LJOuvf2gbLVtk5YkRsgO9nBv-c_71c6p/view?usp=sharing');
      setPlatform('Google Drive');
      setPages(68);
      setBadge('Edisi Terbaru');
      setLocation('Candi Mendut & Candi Agung Borobudur, Magelang');
      setTheme('Untuk Hidup Bahagia Sebagai Makhluk dan Manusia, Marilah Kita Meningkatkan Kesadaran yang Diajarkan oleh Sang Buddha');
      setDescription('');
      setButtonText('Buka Buku Acara');
      setCoverMode('upload');
      setCoverFileName('');
      setCoverFileSize('');
    }
    setIsCaptchaValid(true);
    setCaptchaError('');
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleCoverFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Format berkas tidak valid. Harap pilih gambar (JPG, PNG, atau WebP).');
      return;
    }

    if (file.size > 8 * 1024 * 1024) {
      alert('Ukuran gambar terlalu besar (maksimal 8 MB).');
      return;
    }

    setCoverFileName(file.name);
    setCoverFileSize((file.size / 1024).toFixed(1) + ' KB');

    const reader = new FileReader();
    reader.onload = (uploadEvent) => {
      setCover(uploadEvent.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleClearCoverUpload = () => {
    setCover('');
    setCoverFileName('');
    setCoverFileSize('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isCaptchaValid) {
      setCaptchaError('Mohon selesaikan verifikasi captcha keamanan terlebih dahulu.');
      return;
    }

    if (!title.trim()) {
      alert('Judul buku acara wajib diisi.');
      return;
    }

    if (!pdfUrl.trim()) {
      alert('Tautan PDF buku acara wajib diisi.');
      return;
    }

    const payload = {
      title: title.trim(),
      month: month.trim(),
      year: String(year).trim(),
      edition: edition.trim(),
      cover: cover.trim(),
      pdfUrl: pdfUrl.trim(),
      platform,
      pages: Number(pages) || 64,
      badge: badge.trim(),
      location: location.trim(),
      theme: theme.trim(),
      description: description.trim(),
      buttonText: buttonText.trim() || 'Buka Buku Acara'
    };

    if (initialData?.id) {
      updateWaisakBook(initialData.id, payload);
    } else {
      addWaisakBook(payload);
    }

    if (onSuccess) onSuccess(initialData?.id ? 'Buku acara berhasil diperbarui!' : 'Buku acara baru berhasil ditambahkan!');
    onClose();
  };

  const driveInfo = parseGoogleDriveUrl(pdfUrl);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl border border-gray-100 my-8 space-y-6 max-h-[92vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-black text-gray-900 tracking-tight">
                {initialData ? 'Edit Buku Acara Waisak' : 'Tambah Buku Acara Waisak'}
              </h3>
              <p className="text-xs text-gray-500 font-medium">
                Pengelolaan publikasi buku panduan dan rangkaian acara resmi Tri Suci Waisak WALUBI
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-6 text-xs font-semibold text-gray-700">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Judul Buku Acara */}
            <div className="space-y-1.5 md:col-span-2">
              <label className="block text-gray-900 font-bold">
                Judul Buku Acara <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="Contoh: Buku Acara & Panduan Tri Suci Waisak Nasional 2570 BE / 2026"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-gray-50/50"
              />
            </div>

            {/* Edisi / Rangkaian */}
            <div className="space-y-1.5">
              <label className="block text-gray-900 font-bold">
                Edisi / Subtitle Rangkaian <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="Contoh: Waisak 2570 BE • Candi Agung Borobudur"
                value={edition}
                onChange={(e) => setEdition(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-gray-50/50"
              />
            </div>

            {/* Tahun Acara */}
            <div className="space-y-1.5">
              <label className="block text-gray-900 font-bold">
                Tahun Acara <span className="text-red-500">*</span>
              </label>
              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-gray-50/50"
              >
                <option value="2026">2026 (2570 BE)</option>
                <option value="2025">2025 (2569 BE)</option>
                <option value="2024">2024 (2568 BE)</option>
                <option value="2023">2023 (2567 BE)</option>
                <option value="2022">2022 (2566 BE)</option>
                <option value="Khusus">Edisi Khusus / Pedoman Doa</option>
              </select>
            </div>

            {/* Bulan / Periode */}
            <div className="space-y-1.5">
              <label className="block text-gray-900 font-bold">
                Bulan / Periode Pelaksanaan
              </label>
              <input
                type="text"
                placeholder="Contoh: Mei 2026 atau 21 - 23 Mei 2026"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-gray-50/50"
              />
            </div>

            {/* Lokasi Acara */}
            <div className="space-y-1.5">
              <label className="block text-gray-900 font-bold">
                Lokasi Pelaksanaan
              </label>
              <input
                type="text"
                placeholder="Contoh: Candi Mendut & Candi Agung Borobudur, Magelang"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-gray-50/50"
              />
            </div>

            {/* Jumlah Halaman & Badge */}
            <div className="space-y-1.5">
              <label className="block text-gray-900 font-bold">
                Jumlah Halaman
              </label>
              <input
                type="number"
                min="4"
                max="500"
                value={pages}
                onChange={(e) => setPages(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-gray-50/50"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-gray-900 font-bold">
                Badge / Status Edisi
              </label>
              <select
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-gray-50/50"
              >
                <option value="Edisi Terbaru">Edisi Terbaru</option>
                <option value="Resmi">Resmi</option>
                <option value="Arsip Resmi">Arsip Resmi</option>
                <option value="Pedoman Resmi">Pedoman Resmi</option>
              </select>
            </div>

            {/* Tema Waisak */}
            <div className="space-y-1.5 md:col-span-2">
              <label className="block text-gray-900 font-bold">
                Tema Waisak Nasional
              </label>
              <input
                type="text"
                placeholder="Contoh: Untuk Hidup Bahagia Sebagai Makhluk dan Manusia..."
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-gray-50/50"
              />
            </div>

            {/* Tautan PDF */}
            <div className="space-y-1.5 md:col-span-2">
              <label className="block text-gray-900 font-bold">
                Tautan Dokumen PDF (Google Drive / Direct URL) <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="url"
                  required
                  placeholder="https://drive.google.com/file/d/.../view atau https://..."
                  value={pdfUrl}
                  onChange={(e) => setPdfUrl(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-gray-50/50 font-mono"
                />
              </div>

              {driveInfo.isGoogleDrive && (
                <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-between text-xs text-blue-900 font-medium">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>Tautan Google Drive terdeteksi (File ID: <code className="font-mono">{driveInfo.fileId}</code>) — Siap untuk Flipbook 3D interaktif.</span>
                  </div>
                  <a
                    href={driveInfo.viewUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="underline text-blue-700 font-bold hover:text-blue-900 shrink-0 ml-2"
                  >
                    Uji Tautan
                  </a>
                </div>
              )}
            </div>

            {/* Sampul / Cover Upload & URL */}
            <div className="space-y-3 md:col-span-2 p-4 rounded-2xl bg-gray-50 border border-gray-200">
              <div className="flex items-center justify-between">
                <label className="text-gray-900 font-bold flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-amber-600" />
                  <span>Gambar Sampul Buku Acara</span>
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCoverMode('upload')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      coverMode === 'upload' ? 'bg-amber-500 text-white shadow-2xs' : 'bg-gray-200 text-gray-700'
                    }`}
                  >
                    Unggah Berkas
                  </button>
                  <button
                    type="button"
                    onClick={() => setCoverMode('url')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      coverMode === 'url' ? 'bg-amber-500 text-white shadow-2xs' : 'bg-gray-200 text-gray-700'
                    }`}
                  >
                    Tautan Gambar (URL)
                  </button>
                </div>
              </div>

              {coverMode === 'upload' ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <input
                      type="file"
                      ref={fileInputRef}
                      accept="image/*"
                      onChange={handleCoverFileUpload}
                      className="hidden"
                      id="waisak-cover-upload"
                    />
                    <label
                      htmlFor="waisak-cover-upload"
                      className="px-4 py-2.5 rounded-xl bg-white border border-gray-300 hover:border-amber-500 text-gray-700 font-bold text-xs flex items-center gap-2 cursor-pointer shadow-2xs hover:bg-amber-50/50 transition-colors"
                    >
                      <Upload className="w-4 h-4 text-amber-600" />
                      <span>Pilih Gambar Sampul dari Komputer</span>
                    </label>

                    {coverFileName && (
                      <div className="flex items-center gap-2 text-xs text-gray-600 bg-white px-3 py-2 rounded-xl border border-gray-200">
                        <FileImage className="w-4 h-4 text-amber-500" />
                        <span className="font-semibold truncate max-w-xs">{coverFileName}</span>
                        <span className="text-gray-400">({coverFileSize})</span>
                        <button
                          type="button"
                          onClick={handleClearCoverUpload}
                          className="text-red-500 hover:text-red-700 p-0.5 ml-1"
                          title="Hapus gambar terunggah"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                  <p className="text-[11px] text-gray-500">
                    Format disarankan: JPG, PNG, atau WebP (Rasio buku 3:4 atau A4 potret, resolusi optimal minimal 800 x 1100 px).
                  </p>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <input
                    type="url"
                    placeholder="https://walubi.or.id/wp-content/.../cover.jpg"
                    value={cover}
                    onChange={(e) => setCover(e.target.value)}
                    className="w-full px-4 py-2 rounded-xl border border-gray-300 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-white"
                  />
                  <p className="text-[11px] text-gray-500">
                    Masukkan URL langsung berkas gambar sampul buku acara resmi.
                  </p>
                </div>
              )}

              {/* Cover Thumbnail Preview */}
              {cover && (
                <div className="flex items-center gap-4 pt-2 border-t border-gray-200">
                  <div className="relative w-20 h-28 rounded-lg overflow-hidden border-2 border-white shadow-md bg-gray-100 shrink-0">
                    <img
                      src={cover}
                      alt="Pratinjau Sampul"
                      className="w-full h-full object-cover"
                      onError={(e) => { e.target.src = "/images/warta-xxiv.png"; }}
                    />
                  </div>
                  <div className="text-xs space-y-1">
                    <span className="font-bold text-gray-900 block">Pratinjau Sampul Terpasang</span>
                    <span className="text-emerald-700 font-semibold block flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Sampul siap ditampilkan pada showcase & rak buku acara
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Deskripsi Rangkaian Acara */}
            <div className="space-y-1.5 md:col-span-2">
              <label className="block text-gray-900 font-bold">
                Ringkasan Rangkaian Acara & Deskripsi
              </label>
              <textarea
                rows={4}
                placeholder="Uraikan ikhtisar susunan prosesi, jadwal puja bakti, meditasi detik-detik Waisak, dan informasi penting lainnya..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-gray-50/50 leading-relaxed"
              ></textarea>
            </div>
          </div>

          {/* Captcha Security Check */}
          <div className="pt-2 border-t border-gray-100">
            <CaptchaBox
              onVerify={(isValid) => {
                setIsCaptchaValid(isValid);
                if (isValid) setCaptchaError('');
              }}
              error={captchaError}
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-gray-200 font-bold text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer text-xs"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black transition-all cursor-pointer shadow-md text-xs hover:-translate-y-0.5"
            >
              {initialData ? 'Simpan Perubahan' : 'Terbitkan Buku Acara'}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
