import React, { useState } from 'react';
import {
  Plus,
  Clock,
  CheckCircle2,
  XCircle,
  Search,
  Star,
  Check,
  X,
  Edit3,
  Trash2,
  Lock,
  Eye
} from 'lucide-react';
import ArticlePreviewModal from '../ArticlePreviewModal';

export default function ArticlesTab({
  articles,
  filteredArticles,
  featuredArticleId,
  currentUser,
  isAdmin,
  isPengurusMajelis,
  isPengurusDpd,
  articleStatusFilter,
  setArticleStatusFilter,
  publishedArticlesCount,
  pendingArticlesCount,
  rejectedArticlesCount,
  articleSearch,
  setArticleSearch,
  articleCategoryFilter,
  setArticleCategoryFilter,
  categoriesList,
  openArticleModal,
  validateArticle,
  setHeroSpotlight,
  handleDeleteArticle,
  showToast
}) {
  const [previewArticle, setPreviewArticle] = useState(null);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-5">
      {/* Header & Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-black text-gray-900">
            Manajemen Berita & Warta WALUBI
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">
            Kelola 140+ artikel, tentukan berita unggulan utama di beranda, edit, atau tambah baru
          </p>
        </div>

        <button
          onClick={() => openArticleModal()}
          className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center gap-2 shadow-xs transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Berita Baru</span>
        </button>
      </div>

      {/* Rule Notice for DPD & Majelis Contributors */}
      {(isPengurusMajelis || isPengurusDpd) && (
        <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center gap-2.5">
          <Clock className="w-4 h-4 text-amber-600 shrink-0" />
          <span>
            <strong>Aturan Publikasi:</strong> Setiap artikel yang dikirim oleh Pengurus DPD dan Majelis akan melewati proses validasi oleh Administrator sebelum dipublikasikan ke portal publik.
          </span>
        </div>
      )}

      {/* Status Tabs & Filters */}
      <div className="flex flex-wrap items-center gap-2 pt-1 border-b border-gray-100 pb-3">
        <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mr-1">Status:</span>
        <button
          type="button"
          onClick={() => setArticleStatusFilter('Semua')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            articleStatusFilter === 'Semua'
              ? 'bg-gray-900 text-white shadow-xs'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Semua ({articles.length})
        </button>
        <button
          type="button"
          onClick={() => setArticleStatusFilter('published')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            articleStatusFilter === 'published'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Terbit ({publishedArticlesCount})</span>
        </button>
        <button
          type="button"
          onClick={() => setArticleStatusFilter('pending')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            articleStatusFilter === 'pending'
              ? 'bg-amber-600 text-white shadow-xs'
              : 'bg-amber-50 text-amber-900 hover:bg-amber-100'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>Menunggu Validasi ({pendingArticlesCount})</span>
          {pendingArticlesCount > 0 && (
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
          )}
        </button>
        <button
          type="button"
          onClick={() => setArticleStatusFilter('rejected')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            articleStatusFilter === 'rejected'
              ? 'bg-rose-600 text-white shadow-xs'
              : 'bg-rose-50 text-rose-800 hover:bg-rose-100'
          }`}
        >
          <XCircle className="w-3.5 h-3.5" />
          <span>Ditolak / Revisi ({rejectedArticlesCount})</span>
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Cari judul berita atau penulis..."
            value={articleSearch}
            onChange={(e) => setArticleSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-hidden focus:border-red-600"
          />
        </div>

        <select
          value={articleCategoryFilter}
          onChange={(e) => setArticleCategoryFilter(e.target.value)}
          className="w-full sm:w-52 py-2 px-3 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-hidden focus:border-red-600"
        >
          <option value="Semua">Semua Kategori ({articles.length})</option>
          {categoriesList.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Articles Table */}
      <div className="overflow-x-auto border border-gray-200 rounded-xl">
        <table className="w-full text-left text-xs">
          <thead className="bg-gray-50 font-bold text-gray-700 border-b border-gray-200">
            <tr>
              <th className="py-3 px-3 w-16">Foto</th>
              <th className="py-3 px-3">Judul Berita</th>
              <th className="py-3 px-3 w-28">Kategori</th>
              <th className="py-3 px-3 w-28">Tanggal</th>
              <th className="py-3 px-3 w-28 text-center">Status Validasi</th>
              <th className="py-3 px-3 w-20 text-center">Hero</th>
              <th className="py-3 px-3 w-36 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredArticles.slice(0, 50).map((art, idx) => {
              const isHero = String(art.id) === String(featuredArticleId) || (!featuredArticleId && idx === 0);
              const isOwnMajelisArticle = isPengurusMajelis && (
                art.majelis === currentUser?.majelisName ||
                art.majelis === currentUser?.majelisCode ||
                (art.author && (art.author.includes(currentUser?.majelisName) || art.author.includes(currentUser?.majelisCode)))
              );
              const isOwnDpdArticle = isPengurusDpd && art.dpd === currentUser?.dpdProvince;
              const canEditOrDelete = isAdmin || isOwnMajelisArticle || isOwnDpdArticle;
              const artStatus = art.status || 'published';

              return (
                <tr key={`manage-${art.id}`} className={`hover:bg-gray-50/80 transition-colors ${artStatus === 'pending' ? 'bg-amber-50/30' : isOwnMajelisArticle ? 'bg-emerald-50/20' : isOwnDpdArticle ? 'bg-red-50/20' : ''}`}>
                  <td className="py-2.5 px-3">
                    <button
                      type="button"
                      onClick={() => setPreviewArticle(art)}
                      className="w-12 h-10 rounded-lg overflow-hidden bg-gray-100 block cursor-pointer hover:opacity-85 hover:ring-2 hover:ring-blue-500 transition-all text-left group relative"
                      title="Klik untuk pratinjau artikel lengkap"
                    >
                      <img src={art.image} alt={art.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                        <Eye className="w-3.5 h-3.5 text-white" />
                      </div>
                    </button>
                  </td>
                  <td className="py-2.5 px-3">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <button
                        type="button"
                        onClick={() => setPreviewArticle(art)}
                        className="text-left font-bold text-gray-900 hover:text-blue-600 transition-colors line-clamp-1 leading-snug cursor-pointer group inline-flex items-center gap-1"
                        title="Klik untuk pratinjau berita lengkap sebelum disetujui"
                      >
                        <span>{art.title}</span>
                        <Eye className="w-3.5 h-3.5 text-gray-400 group-hover:text-blue-600 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </button>
                      {isOwnMajelisArticle && (
                        <span className="shrink-0 px-1.5 py-0.2 rounded text-[9px] font-bold bg-emerald-100 text-emerald-800">
                          Milik Anda
                        </span>
                      )}
                      {isOwnDpdArticle && (
                        <span className="shrink-0 px-1.5 py-0.2 rounded text-[9px] font-bold bg-red-100 text-red-800">
                          Milik Anda
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-gray-400 mt-0.5">{art.author} • {art.views} views</p>
                  </td>
                  <td className="py-2.5 px-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-gray-100 text-gray-700">
                      {art.category}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-gray-500 whitespace-nowrap">
                    {art.date}
                  </td>

                  {/* Status Validasi Badge */}
                  <td className="py-2.5 px-3 text-center">
                    {artStatus === 'pending' ? (
                      <button
                        type="button"
                        onClick={() => setPreviewArticle(art)}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black bg-amber-100 text-amber-900 border border-amber-300 hover:bg-amber-200 transition-colors cursor-pointer"
                        title="Klik untuk meninjau artikel sebelum disetujui"
                      >
                        <Clock className="w-3 h-3 text-amber-600" />
                        <span>Menunggu</span>
                      </button>
                    ) : artStatus === 'rejected' ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black bg-rose-100 text-rose-900 border border-rose-300">
                        <XCircle className="w-3 h-3 text-rose-600" />
                        <span>Ditolak</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        <span>Terbit</span>
                      </span>
                    )}
                  </td>

                  {/* Status Hero */}
                  <td className="py-2.5 px-3 text-center">
                    {isAdmin ? (
                      <button
                        onClick={() => {
                          setHeroSpotlight(art.id);
                          showToast(`"${art.title.slice(0, 30)}..." dijadikan Hero Spotlight!`);
                        }}
                        className={`p-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                          isHero
                            ? 'bg-amber-100 text-amber-800 border border-amber-300'
                            : 'text-gray-400 hover:text-amber-600 hover:bg-gray-100'
                        }`}
                        title={isHero ? "Sedang tayang di Hero Utama" : "Jadikan Sorotan Utama Beranda"}
                      >
                        <Star className={`w-4 h-4 ${isHero ? 'fill-current text-amber-500' : ''}`} />
                      </button>
                    ) : (
                      <span className="p-1.5 inline-block text-gray-300" title={isHero ? "Tayang di Hero Spotlight Beranda" : "Pengaturan Hero Spotlight dibatasi khusus Administrator"}>
                        <Star className={`w-4 h-4 ${isHero ? 'fill-current text-amber-500' : 'text-gray-200'}`} />
                      </span>
                    )}
                  </td>

                  {/* Actions Column with Admin Moderation Controls & Preview */}
                  <td className="py-2.5 px-3 text-right">
                    <div className="flex items-center justify-end gap-1.5 flex-wrap">
                      {/* Tombol Preview Khusus untuk Artikel Pending (Sebelum Disetujui) */}
                      {artStatus === 'pending' && (
                        <button
                          type="button"
                          onClick={() => setPreviewArticle(art)}
                          className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold text-[10px] flex items-center gap-1 shadow-2xs transition-colors cursor-pointer"
                          title="Pratinjau lengkap artikel kontributor sebelum disetujui"
                        >
                          <Eye className="w-3 h-3" />
                          <span>Preview</span>
                        </button>
                      )}

                      {/* Admin Approval Buttons for Pending Articles */}
                      {isAdmin && artStatus === 'pending' && (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              validateArticle(art.id, 'published');
                              showToast(`Artikel "${art.title.slice(0, 25)}..." disetujui & dipublikasikan!`);
                            }}
                            className="px-2 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold text-[10px] flex items-center gap-1 shadow-2xs transition-colors cursor-pointer"
                            title="Setujui artikel agar tayang ke publik"
                          >
                            <Check className="w-3 h-3" />
                            <span>Setujui</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              validateArticle(art.id, 'rejected');
                              showToast(`Artikel ditolak / diminta revisi.`);
                            }}
                            className="px-2 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded-lg font-bold text-[10px] flex items-center gap-1 shadow-2xs transition-colors cursor-pointer"
                            title="Tolak artikel atau minta revisi ke pengurus"
                          >
                            <X className="w-3 h-3" />
                            <span>Tolak</span>
                          </button>
                        </>
                      )}

                      {/* Tombol Preview untuk artikel non-pending */}
                      {artStatus !== 'pending' && (
                        <button
                          type="button"
                          onClick={() => setPreviewArticle(art)}
                          className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                          title="Pratinjau Berita"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      )}

                      {canEditOrDelete ? (
                        <>
                          <button
                            onClick={() => openArticleModal(art)}
                            className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                            title="Edit Berita"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteArticle(art)}
                            className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                            title="Hapus Berita"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </>
                      ) : (
                        <span className="p-1.5 text-gray-300 flex items-center justify-center" title="Hanya baca (Milik Majelis/DPP Lain)">
                          <Lock className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {filteredArticles.length > 50 && (
        <p className="text-xs text-gray-400 text-center pt-2">
          Menampilkan 50 berita teratas dari total {filteredArticles.length} berita. Gunakan pencarian untuk berita spesifik.
        </p>
      )}

      {/* ── MODAL PREVIEW ARTIKEL KONTRIBUTOR DPD / MAJELIS ── */}
      <ArticlePreviewModal
        isOpen={Boolean(previewArticle)}
        article={previewArticle}
        onClose={() => setPreviewArticle(null)}
        onApprove={(id) => {
          validateArticle(id, 'published');
          showToast(`Artikel "${(previewArticle?.title || '').slice(0, 25)}..." berhasil disetujui & dipublikasikan!`);
        }}
        onReject={(id, note) => {
          validateArticle(id, 'rejected', note);
          showToast(`Artikel "${(previewArticle?.title || '').slice(0, 25)}..." ditolak / diminta revisi.`);
        }}
        onEdit={(art) => {
          openArticleModal(art);
        }}
        isAdmin={isAdmin}
      />
    </div>
  );
}
