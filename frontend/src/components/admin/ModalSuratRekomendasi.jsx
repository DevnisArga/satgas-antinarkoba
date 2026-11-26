import { useState, useEffect } from 'react';
import {
  FileText, Download, X, CheckCircle2, Sparkles, Upload, History, FileCheck2
} from 'lucide-react';
import toast from 'react-hot-toast';
import api, { getUploadUrl } from '../../lib/api';

const JENIS_SURAT_OPTIONS = [
  {
    id: 'peringatan',
    label: 'Surat Peringatan (SP)',
    code: 'SP',
    kategori: 'ringan',
    defaultPerihal: 'Surat Peringatan Pelanggaran Tata Tertib Kampus',
    desc: 'Teguran tertulis resmi untuk pelanggaran kategori ringan (misal: temuan miras awal).'
  },
  {
    id: 'panggilan',
    label: 'Surat Panggilan Klarifikasi',
    code: 'SPG',
    kategori: 'semua',
    defaultPerihal: 'Panggilan Klarifikasi & Pemeriksaan Kasus',
    desc: 'Memanggil terlapor/pihak yang ditemui saat sidak untuk dimintai keterangan.'
  },
  {
    id: 'pernyataan_wajib_lapor',
    label: 'Surat Pernyataan Wajib Lapor',
    code: 'SPWL',
    kategori: 'ringan',
    defaultPerihal: 'Surat Pernyataan & Komitmen Wajib Lapor',
    desc: 'Komitmen pembinaan berkala (Restorative Justice) bagi mahasiswa kasus ringan.'
  },
  {
    id: 'rujukan_konseling',
    label: 'Surat Rujukan Konseling / Rehab',
    code: 'SRK',
    kategori: 'ringan',
    defaultPerihal: 'Rujukan Layanan Konseling dan Pendampingan',
    desc: 'Merujuk pihak terkait ke Unit Konseling Polinela / Klinik / BNNP.'
  },
  {
    id: 'panggilan_ortu',
    label: 'Surat Pemanggilan Orang Tua',
    code: 'SPOT',
    kategori: 'semua',
    defaultPerihal: 'Undangan Koordinasi & Pendampingan Orang Tua/Wali',
    desc: 'Mengundang orang tua/wali mahasiswa untuk koordinasi pembinaan bersama Satgas.'
  },
  {
    id: 'bap',
    label: 'Berita Acara Pemeriksaan (BAP)',
    code: 'BAP',
    kategori: 'berat',
    defaultPerihal: 'Berita Acara Pemeriksaan Internal Satgas',
    desc: 'Dokumen pemeriksaan resmi lengkap dengan daftar pertanyaan dan tanda tangan.'
  }
];

export default function ModalSuratRekomendasi({ isOpen, onClose, report, onRefresh }) {
  const [activeTab, setActiveTab] = useState('buat'); // 'buat' | 'arsip'
  const [tingkat, setTingkat] = useState('ringan');
  const [jenisSurat, setJenisSurat] = useState('peringatan');
  const [downloading, setDownloading] = useState(false);
  const [uploadingId, setUploadingId] = useState(null);

  const [form, setForm] = useState({
    nomor_surat: '',
    tanggal_surat: new Date().toISOString().split('T')[0],
    lampiran_info: '-',
    perihal: '',
    nama_terlapor: '',
    npm_nip: '',
    prodi_unit: 'Politeknik Negeri Lampung',
    kontak_terlapor: '',
    lokasi_kejadian: '',
    tanggal_kejadian: '',
    referensi_sidak: '',
    ringkasan_kasus: '',
    hari_tanggal_hadir: '',
    waktu_hadir: '09.00 WIB s.d. selesai',
    tempat_hadir: 'Ruang Sekretariat Satgas Anti Narkoba Polinela',
    keperluan: 'Klarifikasi dan Pembinaan Kasus',
    tujuan_rujukan: 'Unit Layanan Konseling Polinela / BNNP Lampung',
    jadwal_lapor: 'Senin & Kamis',
    waktu_lapor: '09.00 - 11.00 WIB',
    pemeriksa: '',
    ketua_satgas: 'Ketua Satgas Anti Narkoba Polinela',
    nip_ketua: '',
    isi_tambahan: '',
    tembusan: 'Direktur Politeknik Negeri Lampung\nWakil Direktur III Bidang Kemahasiswaan Polinela\nKetua Jurusan / Program Studi Terkait\nArsip Satgas Anti Narkoba Polinela'
  });

  useEffect(() => {
    if (!report) return;
    const initialTingkat =
      report.tingkat_pelanggaran ||
      (report.urgency === 'rendah' ? 'ringan' : report.urgency === 'tinggi' ? 'berat' : 'sedang');
    setTingkat(initialTingkat);

    const defaultJenis = initialTingkat === 'ringan' ? 'peringatan' : 'bap';
    setJenisSurat(defaultJenis);

    const opt = JENIS_SURAT_OPTIONS.find((o) => o.id === defaultJenis);
    const year = new Date().getFullYear();
    const seq = String((report.letters?.length || 0) + 1).padStart(3, '0');

    const namaAuto =
      report.involved_parties ||
      report.sidak?.pihak_ditemui ||
      (report.reporter && !report.reporter.restricted ? report.reporter.nama : '');
    const npmAuto =
      report.reporter && !report.reporter.restricted ? report.reporter.nim_nip : '';

    setForm((prev) => ({
      ...prev,
      nomor_surat: `${seq}/${opt.code}/SATGAS-AN/${year}`,
      perihal: opt.defaultPerihal,
      nama_terlapor: namaAuto || '',
      npm_nip: npmAuto || '',
      kontak_terlapor: report.sidak?.kontak_pihak || (report.reporter && !report.reporter.restricted ? report.reporter.telepon : '') || '',
      lokasi_kejadian: report.location || report.sidak?.lokasi || '',
      tanggal_kejadian: report.incident_date ? String(report.incident_date).split('T')[0] : '',
      referensi_sidak: report.sidak?.nomor_ba_sidak || '',
      ringkasan_kasus: report.description || '',
      pemeriksa: report.assigned_name || 'Tim Pemeriksa Satgas Anti Narkoba Polinela'
    }));
  }, [report, isOpen]);

  if (!isOpen || !report) return null;

  const handleSelectJenis = (newJenis) => {
    setJenisSurat(newJenis);
    const opt = JENIS_SURAT_OPTIONS.find((o) => o.id === newJenis);
    const year = new Date().getFullYear();
    const seq = String((report.letters?.length || 0) + 1).padStart(3, '0');
    setForm((prev) => ({
      ...prev,
      nomor_surat: `${seq}/${opt.code}/SATGAS-AN/${year}`,
      perihal: opt.defaultPerihal
    }));
  };

  const handleUpdateTingkat = async (newTingkat) => {
    setTingkat(newTingkat);
    try {
      await api.patch(`/admin/reports/${report.id}/classification`, {
        tingkat_pelanggaran: newTingkat
      });
      toast.success(`Klasifikasi kasus diubah ke ${newTingkat.toUpperCase()}`);
      onRefresh?.();
    } catch {
      toast.error('Gagal menyimpan klasifikasi kasus.');
    }
  };

  const handleDownloadDocx = async (e) => {
    e.preventDefault();
    if (!form.nomor_surat.trim() || !form.perihal.trim()) {
      toast.error('Nomor surat dan perihal wajib diisi.');
      return;
    }

    setDownloading(true);
    try {
      const response = await api.post(
        `/admin/reports/${report.id}/letters/generate-docx`,
        {
          jenis_surat: jenisSurat,
          ...form
        },
        { responseType: 'blob' }
      );

      const url = URL.createObjectURL(
        new Blob([response.data], {
          type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        })
      );
      const link = document.createElement('a');
      link.href = url;
      link.download = `${jenisSurat}_Kasus_${report.id}_${form.nomor_surat.replace(/[^a-zA-Z0-9_-]/g, '_')}.docx`;
      link.click();
      URL.revokeObjectURL(url);

      toast.success('Surat .docx berhasil dibuat & diunduh (dapat diedit di Word).');
      onRefresh?.();
    } catch (err) {
      console.error('Download docx error:', err);
      toast.error(err.response?.data?.error || 'Gagal mengunduh surat .docx.');
    } finally {
      setDownloading(false);
    }
  };

  const handleRedownload = async (letter) => {
    try {
      const response = await api.get(
        `/admin/reports/${report.id}/letters/${letter.id}/docx`,
        { responseType: 'blob' }
      );
      const url = URL.createObjectURL(
        new Blob([response.data], {
          type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        })
      );
      const link = document.createElement('a');
      link.href = url;
      link.download = `${letter.jenis_surat}_Kasus_${report.id}_${letter.nomor_surat.replace(/[^a-zA-Z0-9_-]/g, '_')}.docx`;
      link.click();
      URL.revokeObjectURL(url);
      toast.success('File .docx diunduh ulang.');
    } catch {
      toast.error('Gagal mengunduh ulang file .docx.');
    }
  };

  const handleUploadSigned = async (letterId, file) => {
    if (!file) return;
    setUploadingId(letterId);
    try {
      const fd = new FormData();
      fd.append('signed_file', file);
      await api.post(`/admin/reports/${report.id}/letters/${letterId}/upload-signed`, fd);
      toast.success('Scan surat bertanda tangan berhasil diunggah.');
      onRefresh?.();
    } catch {
      toast.error('Gagal mengunggah scan surat.');
    } finally {
      setUploadingId(null);
    }
  };

  const recommendedIds =
    tingkat === 'ringan'
      ? ['peringatan', 'pernyataan_wajib_lapor', 'panggilan', 'rujukan_konseling']
      : ['panggilan', 'bap', 'panggilan_ortu'];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-sm flex items-start justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 space-y-5 my-auto">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-100 pb-4 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Lembar Tindakan & Penerbitan Surat Resmi (.docx)
              </h3>
              <p className="text-xs text-slate-500">
                Kasus #{report.id} • Sumber: <strong className="uppercase">{report.source}</strong>
                {report.sidak?.nomor_ba_sidak ? ` (${report.sidak.nomor_ba_sidak})` : ''}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setActiveTab('buat')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
                activeTab === 'buat' ? 'bg-white text-primary shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Buat & Unduh Surat (.docx)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('arsip')}
              className={`px-4 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition ${
                activeTab === 'arsip' ? 'bg-white text-primary shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <History className="w-3.5 h-3.5" />
              Arsip Surat Kasus ({report.letters?.length || 0})
            </button>
          </div>

          {/* Tingkat Pelanggaran Selector */}
          <div className="flex items-center gap-2 text-xs">
            <span className="font-semibold text-slate-500">Tingkat Kasus:</span>
            {['ringan', 'sedang', 'berat'].map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => handleUpdateTingkat(lvl)}
                className={`px-3 py-1 rounded-lg font-bold capitalize transition border ${
                  tingkat === lvl
                    ? lvl === 'ringan'
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : lvl === 'sedang'
                      ? 'bg-amber-500 text-white border-amber-500'
                      : 'bg-red-600 text-white border-red-600'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {activeTab === 'buat' && (
          <form onSubmit={handleDownloadDocx} className="space-y-5">
            {/* Rekomendasi Otomatis */}
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <div className="text-xs text-emerald-900 space-y-1">
                <p className="font-bold">
                  Rekomendasi Tindakan Sistem (Kategori {tingkat.toUpperCase()}):
                </p>
                <p>
                  {tingkat === 'ringan'
                    ? 'Untuk kasus ringan (misal temuan miras/indikasi awal), disarankan menerbitkan Surat Panggilan Klarifikasi, Surat Peringatan (SP), Surat Pernyataan Wajib Lapor, atau Surat Rujukan Konseling.'
                    : 'Untuk kasus sedang/berat, disarankan menerbitkan Surat Panggilan Pemeriksaan, Berita Acara Pemeriksaan (BAP), dan Surat Pemanggilan Orang Tua/Wali.'}
                </p>
              </div>
            </div>

            {/* Pilihan Template Surat */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">
                1. Pilih Jenis Template Surat Resmi (.docx)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {JENIS_SURAT_OPTIONS.map((opt) => {
                  const isRecommended = recommendedIds.includes(opt.id);
                  const selected = jenisSurat === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectJenis(opt.id)}
                      className={`text-left p-3 rounded-xl border transition relative ${
                        selected
                          ? 'border-secondary bg-secondary/5 ring-2 ring-secondary/20'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <span className="text-xs font-bold text-slate-900">{opt.label}</span>
                        {isRecommended && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700">
                            Rekomendasi
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 leading-snug">{opt.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Form Variabel Surat (Otomatis + Editable) */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">
                  2. Data Surat (Terisi Otomatis, Dapat Diubah Sebelum Unduh & Tetap Editable di Word)
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-600 mb-1">Nomor Surat *</label>
                  <input
                    type="text"
                    required
                    value={form.nomor_surat}
                    onChange={(e) => setForm({ ...form, nomor_surat: e.target.value })}
                    className="input-field !py-2 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-600 mb-1">Tanggal Surat *</label>
                  <input
                    type="date"
                    required
                    value={form.tanggal_surat}
                    onChange={(e) => setForm({ ...form, tanggal_surat: e.target.value })}
                    className="input-field !py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-600 mb-1">Lampiran</label>
                  <input
                    type="text"
                    value={form.lampiran_info}
                    onChange={(e) => setForm({ ...form, lampiran_info: e.target.value })}
                    className="input-field !py-2 text-xs"
                    placeholder="Contoh: 1 Berkas / -"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="sm:col-span-2">
                  <label className="block font-semibold text-slate-600 mb-1">Perihal *</label>
                  <input
                    type="text"
                    required
                    value={form.perihal}
                    onChange={(e) => setForm({ ...form, perihal: e.target.value })}
                    className="input-field !py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-600 mb-1">Nama Terlapor / Pihak Terkait</label>
                  <input
                    type="text"
                    value={form.nama_terlapor}
                    onChange={(e) => setForm({ ...form, nama_terlapor: e.target.value })}
                    className="input-field !py-2 text-xs"
                    placeholder="Nama lengkap mahasiswa / pengurus"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-600 mb-1">NPM / NIP</label>
                  <input
                    type="text"
                    value={form.npm_nip}
                    onChange={(e) => setForm({ ...form, npm_nip: e.target.value })}
                    className="input-field !py-2 text-xs"
                    placeholder="Contoh: 21753001"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-600 mb-1">Program Studi / Unit / UKM</label>
                  <input
                    type="text"
                    value={form.prodi_unit}
                    onChange={(e) => setForm({ ...form, prodi_unit: e.target.value })}
                    className="input-field !py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-600 mb-1">Ketua Satgas (Penandatangan)</label>
                  <input
                    type="text"
                    value={form.ketua_satgas}
                    onChange={(e) => setForm({ ...form, ketua_satgas: e.target.value })}
                    className="input-field !py-2 text-xs"
                  />
                </div>
              </div>

              {/* Field Kondisional Sesuai Jenis Surat */}
              {['panggilan', 'panggilan_ortu', 'bap'].includes(jenisSurat) && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-2 border-t border-slate-200">
                  <div>
                    <label className="block font-semibold text-slate-600 mb-1">Hari / Tanggal Hadir</label>
                    <input
                      type="text"
                      value={form.hari_tanggal_hadir}
                      onChange={(e) => setForm({ ...form, hari_tanggal_hadir: e.target.value })}
                      className="input-field !py-2 text-xs"
                      placeholder="Contoh: Senin, 30 Nov 2026"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-600 mb-1">Waktu</label>
                    <input
                      type="text"
                      value={form.waktu_hadir}
                      onChange={(e) => setForm({ ...form, waktu_hadir: e.target.value })}
                      className="input-field !py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-600 mb-1">Tempat</label>
                    <input
                      type="text"
                      value={form.tempat_hadir}
                      onChange={(e) => setForm({ ...form, tempat_hadir: e.target.value })}
                      className="input-field !py-2 text-xs"
                    />
                  </div>
                </div>
              )}

              {jenisSurat === 'rujukan_konseling' && (
                <div className="text-xs pt-2 border-t border-slate-200">
                  <label className="block font-semibold text-slate-600 mb-1">Instansi / Unit Tujuan Rujukan</label>
                  <input
                    type="text"
                    value={form.tujuan_rujukan}
                    onChange={(e) => setForm({ ...form, tujuan_rujukan: e.target.value })}
                    className="input-field !py-2 text-xs"
                  />
                </div>
              )}

              {jenisSurat === 'pernyataan_wajib_lapor' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2 border-t border-slate-200">
                  <div>
                    <label className="block font-semibold text-slate-600 mb-1">Jadwal Wajib Lapor</label>
                    <input
                      type="text"
                      value={form.jadwal_lapor}
                      onChange={(e) => setForm({ ...form, jadwal_lapor: e.target.value })}
                      className="input-field !py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-600 mb-1">Jam Lapor</label>
                    <input
                      type="text"
                      value={form.waktu_lapor}
                      onChange={(e) => setForm({ ...form, waktu_lapor: e.target.value })}
                      className="input-field !py-2 text-xs"
                    />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-600 mb-1">Ringkasan Kasus / Pelanggaran</label>
                  <textarea
                    rows={3}
                    value={form.ringkasan_kasus}
                    onChange={(e) => setForm({ ...form, ringkasan_kasus: e.target.value })}
                    className="input-field !py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-600 mb-1">Tembusan (1 baris per tujuan)</label>
                  <textarea
                    rows={3}
                    value={form.tembusan}
                    onChange={(e) => setForm({ ...form, tembusan: e.target.value })}
                    className="input-field !py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition"
              >
                Tutup
              </button>
              <button
                type="submit"
                disabled={downloading}
                className="btn-primary !py-2.5 !px-6 text-xs font-bold inline-flex items-center gap-2 shadow-md"
              >
                <Download className="w-4 h-4" />
                {downloading ? 'Membuat File Word...' : 'Unduh Surat Resmi (.docx)'}
              </button>
            </div>
          </form>
        )}

        {activeTab === 'arsip' && (
          <div className="space-y-3">
            {(!report.letters || report.letters.length === 0) ? (
              <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-500">
                Belum ada surat tindak lanjut yang diterbitkan untuk kasus ini.
              </div>
            ) : (
              report.letters.map((letter) => (
                <div
                  key={letter.id}
                  className="p-4 rounded-2xl border border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-secondary/10 text-secondary text-[10px] font-bold uppercase">
                        {letter.jenis_surat.replace(/_/g, ' ')}
                      </span>
                      <span className="font-mono text-xs font-bold text-slate-800">{letter.nomor_surat}</span>
                    </div>
                    <p className="text-xs font-semibold text-slate-700">{letter.perihal}</p>
                    <p className="text-[11px] text-slate-500">
                      Tanggal: {new Date(letter.tanggal_surat).toLocaleDateString('id-ID')} • Dibuat oleh: {letter.created_by_name || 'Petugas'}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleRedownload(letter)}
                      className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-xs font-bold text-slate-700 inline-flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" /> Unduh .docx
                    </button>

                    {letter.file_signed_path ? (
                      <a
                        href={getUploadUrl(letter.file_signed_path)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold inline-flex items-center gap-1.5 hover:bg-emerald-700"
                      >
                        <FileCheck2 className="w-3.5 h-3.5" /> Lihat Scan TTD
                      </a>
                    ) : (
                      <label className="px-3 py-1.5 rounded-xl bg-primary text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:bg-primary/90">
                        <Upload className="w-3.5 h-3.5" />
                        {uploadingId === letter.id ? 'Mengunggah...' : 'Unggah Scan TTD'}
                        <input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          className="hidden"
                          onChange={(e) => handleUploadSigned(letter.id, e.target.files?.[0])}
                        />
                      </label>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
