import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus, Search, MapPin, Calendar, Clock, Users, FileText,
  Upload, ArrowUpRight, X, ShieldAlert, CheckCircle2
} from 'lucide-react';
import toast from 'react-hot-toast';
import api, { getUploadUrl } from '../../lib/api';

export default function KelolaSidak() {
  const [sidakList, setSidakList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  // Modal Tambah Sidak
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [files, setFiles] = useState([]);
  const [form, setForm] = useState({
    tanggal_sidak: new Date().toISOString().split('T')[0],
    waktu_sidak: new Date().toTimeString().slice(0, 5),
    lokasi: '',
    tim_petugas: '',
    pihak_ditemui: '',
    kontak_pihak: '',
    uraian_temuan: '',
    daftar_barang_bukti: '',
    nama_saksi: '',
    tingkat_awal: 'ringan',
    auto_create_case: true
  });

  // Modal Detail Sidak
  const [detailData, setDetailData] = useState(null);

  useEffect(() => {
    fetchSidak();
  }, [statusFilter]);

  const fetchSidak = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (statusFilter) params.append('status', statusFilter);
      if (search) params.append('search', search);
      const res = await api.get(`/admin/sidak?${params.toString()}`);
      setSidakList(res.data.data || []);
    } catch {
      toast.error('Gagal memuat daftar berita acara sidak.');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDetail = async (id) => {
    try {
      const res = await api.get(`/admin/sidak/${id}`);
      setDetailData(res.data);
    } catch {
      toast.error('Gagal memuat detail berita acara sidak.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, String(v)));
      for (const f of files) {
        fd.append('attachments', f);
      }

      const res = await api.post('/admin/sidak', fd);
      toast.success(res.data.message || 'Berita Acara Sidak berhasil disimpan.');
      setModalOpen(false);
      setFiles([]);
      setForm({
        tanggal_sidak: new Date().toISOString().split('T')[0],
        waktu_sidak: new Date().toTimeString().slice(0, 5),
        lokasi: '',
        tim_petugas: '',
        pihak_ditemui: '',
        kontak_pihak: '',
        uraian_temuan: '',
        daftar_barang_bukti: '',
        nama_saksi: '',
        tingkat_awal: 'ringan',
        auto_create_case: true
      });
      fetchSidak();
    } catch (err) {
      toast.error(err.response?.data?.error || err.response?.data?.errors?.[0]?.msg || 'Gagal menyimpan berita acara sidak.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEscalateCase = async (sidakId) => {
    try {
      const res = await api.post(`/admin/sidak/${sidakId}/create-case`, {});
      toast.success('Laporan kasus berhasil dibuat dari berita acara sidak!');
      fetchSidak();
      handleOpenDetail(sidakId);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Gagal membuat kasus.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-primary">Berita Acara Sidak Lapangan</h1>
          <p className="text-sm text-slate-500">
            Pencatatan temuan sidak lapangan, barang bukti, dan konversi otomatis menjadi kasus tindak lanjut.
          </p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="btn-primary !py-2.5 !px-5 text-sm font-bold inline-flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Input Berita Acara Sidak
        </button>
      </div>

      {/* Filter Bar */}
      <div className="card p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchSidak();
          }}
          className="flex-1 flex gap-2"
        >
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nomor BA, lokasi sidak, temuan, atau pihak ditemui..."
              className="input-field !pl-9 !py-2 text-sm"
            />
          </div>
          <button type="submit" className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700">
            Cari
          </button>
        </form>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="input-field !w-auto !py-2 text-xs font-semibold"
        >
          <option value="">Semua Status</option>
          <option value="terverifikasi">Terverifikasi</option>
          <option value="eskalasi_kasus">Sudah Jadi Kasus</option>
          <option value="selesai">Selesai</option>
        </select>
      </div>

      {/* List */}
      {loading ? (
        <div className="card p-10 text-center text-slate-500 text-sm">Memuat data sidak lapangan...</div>
      ) : sidakList.length === 0 ? (
        <div className="card p-12 text-center space-y-2">
          <ShieldAlert className="w-10 h-10 text-slate-300 mx-auto" />
          <p className="text-sm font-semibold text-slate-600">Belum ada Berita Acara Sidak yang tercatat.</p>
          <p className="text-xs text-slate-400">Klik tombol "Input Berita Acara Sidak" untuk mencatat temuan sidak lapangan.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sidakList.map((item) => (
            <div key={item.id} className="card p-5 space-y-3 hover:shadow-md transition">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-lg bg-slate-100 text-slate-700">
                    {item.nomor_ba_sidak}
                  </span>
                  <h3 className="font-bold text-base text-slate-900 mt-1.5">{item.lokasi}</h3>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                    item.tingkat_awal === 'ringan'
                      ? 'bg-emerald-100 text-emerald-700'
                      : item.tingkat_awal === 'berat'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-amber-100 text-amber-700'
                  }`}
                >
                  {item.tingkat_awal}
                </span>
              </div>

              <p className="text-xs text-slate-600 line-clamp-2">{item.uraian_temuan}</p>

              <div className="flex flex-wrap gap-3 text-[11px] text-slate-500 pt-1">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {new Date(item.tanggal_sidak).toLocaleDateString('id-ID')}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {item.waktu_sidak?.slice(0, 5)} WIB
                </span>
                <span className="inline-flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" />
                  {item.pihak_ditemui || 'Tidak ada pihak'}
                </span>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  onClick={() => handleOpenDetail(item.id)}
                  className="text-xs font-bold text-secondary hover:underline"
                >
                  Lihat Detail & Bukti ({item.attachment_count || 0})
                </button>

                {item.linked_report_id ? (
                  <Link
                    to={`/admin/laporan/${item.linked_report_id}`}
                    className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold inline-flex items-center gap-1 hover:bg-emerald-100"
                  >
                    Kasus #{item.linked_report_id} <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                ) : (
                  <button
                    onClick={() => handleEscalateCase(item.id)}
                    className="px-3 py-1.5 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary/90"
                  >
                    + Buat Kasus
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Input Berita Acara Sidak */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-start justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-5 my-auto">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Input Berita Acara Sidak Lapangan</h3>
                <p className="text-xs text-slate-500">Catat hasil sidak dan buat laporan kasus tindak lanjut.</p>
              </div>
              <button onClick={() => setModalOpen(false)} className="p-2 rounded-xl hover:bg-slate-100">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Tanggal Sidak *</label>
                  <input
                    type="date"
                    required
                    value={form.tanggal_sidak}
                    onChange={(e) => setForm({ ...form, tanggal_sidak: e.target.value })}
                    className="input-field !py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Waktu Sidak *</label>
                  <input
                    type="time"
                    required
                    value={form.waktu_sidak}
                    onChange={(e) => setForm({ ...form, waktu_sidak: e.target.value })}
                    className="input-field !py-2"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Lokasi Sidak *</label>
                <input
                  type="text"
                  required
                  value={form.lokasi}
                  onChange={(e) => setForm({ ...form, lokasi: e.target.value })}
                  placeholder="Contoh: Sekretariat Unit Kegiatan Seni (UKS) Polinela"
                  className="input-field !py-2"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Anggota Tim Sidak yang Bertugas *</label>
                <input
                  type="text"
                  required
                  value={form.tim_petugas}
                  onChange={(e) => setForm({ ...form, tim_petugas: e.target.value })}
                  placeholder="Contoh: Ketua Satgas, Anggota 1, Anggota 2"
                  className="input-field !py-2"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Pihak / Pengurus yang Ditemui</label>
                  <input
                    type="text"
                    value={form.pihak_ditemui}
                    onChange={(e) => setForm({ ...form, pihak_ditemui: e.target.value })}
                    placeholder="Nama pengurus / mahasiswa di lokasi"
                    className="input-field !py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">No. HP / Kontak Pihak</label>
                  <input
                    type="text"
                    value={form.kontak_pihak}
                    onChange={(e) => setForm({ ...form, kontak_pihak: e.target.value })}
                    placeholder="08xxxxxxxxxx"
                    className="input-field !py-2"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Uraian Temuan Sidak *</label>
                <textarea
                  rows={3}
                  required
                  value={form.uraian_temuan}
                  onChange={(e) => setForm({ ...form, uraian_temuan: e.target.value })}
                  placeholder="Jelaskan kronologi sidak dan apa saja yang ditemukan di lokasi..."
                  className="input-field !py-2"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Daftar Barang Bukti</label>
                  <textarea
                    rows={2}
                    value={form.daftar_barang_bukti}
                    onChange={(e) => setForm({ ...form, daftar_barang_bukti: e.target.value })}
                    placeholder="Contoh: 2 botol minuman beralkohol, gelas plastik..."
                    className="input-field !py-2"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Saksi / Tanda Tangan Pihak</label>
                  <textarea
                    rows={2}
                    value={form.nama_saksi}
                    onChange={(e) => setForm({ ...form, nama_saksi: e.target.value })}
                    placeholder="Nama saksi yang menyaksikan sidak"
                    className="input-field !py-2"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Klasifikasi Tingkat Pelanggaran Awal</label>
                  <select
                    value={form.tingkat_awal}
                    onChange={(e) => setForm({ ...form, tingkat_awal: e.target.value })}
                    className="input-field !py-2"
                  >
                    <option value="ringan">Ringan (Miras / Pelanggaran Awal)</option>
                    <option value="sedang">Sedang</option>
                    <option value="berat">Berat (Narkotika / Peredaran)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Foto / Dokumen Bukti Sidak</label>
                  <input
                    type="file"
                    multiple
                    accept=".jpg,.jpeg,.png,.pdf,.mp4"
                    onChange={(e) => setFiles(Array.from(e.target.files || []))}
                    className="block w-full text-xs text-slate-600 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-slate-100 file:font-bold"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2.5 p-3 rounded-xl bg-emerald-50 border border-emerald-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.auto_create_case}
                  onChange={(e) => setForm({ ...form, auto_create_case: e.target.checked })}
                  className="w-4 h-4 accent-emerald-600"
                />
                <span className="font-bold text-emerald-900">
                  Buat Laporan Kasus secara otomatis & hubungkan dengan Berita Acara Sidak ini
                </span>
              </label>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 font-bold text-slate-600"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary !py-2 !px-6 font-bold"
                >
                  {submitting ? 'Menyimpan...' : 'Simpan Berita Acara Sidak'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Detail Sidak */}
      {detailData && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-start justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-4 my-auto">
            <div className="flex items-start justify-between border-b pb-3">
              <div>
                <span className="text-xs font-mono font-bold text-secondary">{detailData.nomor_ba_sidak}</span>
                <h3 className="text-lg font-bold text-slate-900">{detailData.lokasi}</h3>
              </div>
              <button onClick={() => setDetailData(null)} className="p-2 rounded-xl hover:bg-slate-100">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-700">
              <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded-xl">
                <p><strong>Tanggal:</strong> {new Date(detailData.tanggal_sidak).toLocaleDateString('id-ID')}</p>
                <p><strong>Waktu:</strong> {detailData.waktu_sidak?.slice(0, 5)} WIB</p>
                <p><strong>Tim Petugas:</strong> {detailData.tim_petugas}</p>
                <p><strong>Pihak Ditemui:</strong> {detailData.pihak_ditemui || '-'}</p>
                <p><strong>Saksi:</strong> {detailData.nama_saksi || '-'}</p>
                <p><strong>Tingkat Awal:</strong> <span className="uppercase font-bold">{detailData.tingkat_awal}</span></p>
              </div>

              <div>
                <p className="font-bold text-slate-800 mb-1">Uraian Temuan:</p>
                <p className="whitespace-pre-line bg-slate-50 p-3 rounded-xl">{detailData.uraian_temuan}</p>
              </div>

              {detailData.daftar_barang_bukti && (
                <div>
                  <p className="font-bold text-slate-800 mb-1">Barang Bukti:</p>
                  <p className="whitespace-pre-line bg-amber-50 p-3 rounded-xl border border-amber-200">{detailData.daftar_barang_bukti}</p>
                </div>
              )}

              {detailData.attachments?.length > 0 && (
                <div>
                  <p className="font-bold text-slate-800 mb-1">Lampiran Bukti ({detailData.attachments.length}):</p>
                  <div className="flex flex-wrap gap-2">
                    {detailData.attachments.map((att) => (
                      <a
                        key={att.id}
                        href={getUploadUrl(att.file_path)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 font-semibold text-secondary"
                      >
                        {att.original_name || 'Lihat Lampiran'}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-3 border-t flex items-center justify-between">
              {detailData.linked_report ? (
                <Link
                  to={`/admin/laporan/${detailData.linked_report.id}`}
                  className="btn-primary !py-2 !px-4 text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" /> Buka Kasus #{detailData.linked_report.id} & Lembar Tindakan
                </Link>
              ) : (
                <button
                  onClick={() => handleEscalateCase(detailData.id)}
                  className="btn-primary !py-2 !px-4 text-xs font-bold"
                >
                  + Buat Laporan Kasus dari Sidak Ini
                </button>
              )}
              <button
                onClick={() => setDetailData(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-bold text-slate-600"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
