const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const { body, validationResult } = require('express-validator');
const db = require('../config/database');
const { authenticate, authorize } = require('../middleware/auth');
const { generateTrackingCode, hashTrackingCode } = require('../utils/crypto');
const { logAudit } = require('../utils/audit');

const router = express.Router();

// Semua route Sidak memerlukan login petugas Satgas
router.use(authenticate, authorize('admin', 'super_admin', 'anggota'));

// Konfigurasi multer untuk foto/dokumen sidak
const uploadDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const randomName = crypto.randomBytes(16).toString('hex');
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `sidak_${randomName}${ext}`);
  }
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowed = ['.jpg', '.jpeg', '.png', '.pdf', '.mp4'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) cb(null, true);
    else cb(new Error(`Format berkas ${ext} tidak diizinkan.`), false);
  },
  limits: { fileSize: 25 * 1024 * 1024, files: 10 }
});

/**
 * Helper membuat kasus (reports) dari Berita Acara Sidak
 */
async function createCaseFromSidak(connection, sidak, userId, categoryId = null, assignedTo = null) {
  const trackingCode = generateTrackingCode();
  const trackingHash = hashTrackingCode(trackingCode);

  const urgencyMap = {
    ringan: 'rendah',
    sedang: 'sedang',
    berat: 'tinggi'
  };
  const urgency = urgencyMap[sidak.tingkat_awal] || 'sedang';

  const deskripsiLengkap = [
    `[KASUS HASIL SIDAK LAPANGAN - ${sidak.nomor_ba_sidak}]`,
    `Tim Petugas: ${sidak.tim_petugas}`,
    `Pihak Ditemui: ${sidak.pihak_ditemui || '-'}`,
    `Saksi: ${sidak.nama_saksi || '-'}`,
    `Temuan Lapangan:\n${sidak.uraian_temuan}`,
    sidak.daftar_barang_bukti ? `Barang Bukti:\n${sidak.daftar_barang_bukti}` : null
  ].filter(Boolean).join('\n\n');

  const [reportRes] = await connection.query(
    `INSERT INTO reports (
      tracking_code_hash, source, mode, category_id, sidak_id,
      location, incident_date, incident_time, description,
      involved_parties, urgency, tingkat_pelanggaran, status, assigned_to
    ) VALUES (?, 'sidak', 'teridentifikasi', ?, ?, ?, ?, ?, ?, ?, ?, ?, 'diverifikasi', ?)`,
    [
      trackingHash,
      categoryId || null,
      sidak.id,
      sidak.lokasi,
      sidak.tanggal_sidak,
      sidak.waktu_sidak,
      deskripsiLengkap,
      sidak.pihak_ditemui || null,
      urgency,
      sidak.tingkat_awal || 'ringan',
      assignedTo || userId
    ]
  );

  const reportId = reportRes.insertId;

  // Salin lampiran sidak ke lampiran kasus agar terhubung dalam satu kasus
  const [sidakAtts] = await connection.query(
    'SELECT * FROM sidak_attachments WHERE sidak_id = ?',
    [sidak.id]
  );
  for (const att of sidakAtts) {
    await connection.query(
      `INSERT INTO report_attachments (report_id, file_path, original_name, mime, size)
       VALUES (?, ?, ?, ?, ?)`,
      [reportId, att.file_path, att.original_name || 'Lampiran Sidak', 'application/octet-stream', 0]
    );
  }

  // Catat log status awal kasus
  await connection.query(
    `INSERT INTO report_status_logs (report_id, from_status, to_status, public_note, internal_note, changed_by)
     VALUES (?, NULL, 'diverifikasi', ?, ?, ?)`,
    [
      reportId,
      'Kasus dibuat dari Berita Acara Sidak Lapangan.',
      `Dibuat otomatis dari Berita Acara Sidak ${sidak.nomor_ba_sidak} (Tingkat: ${sidak.tingkat_awal}).`,
      userId
    ]
  );

  // Perbarui status sidak
  await connection.query(
    `UPDATE sidak_records SET status_sidak = 'eskalasi_kasus' WHERE id = ?`,
    [sidak.id]
  );

  return reportId;
}

/**
 * GET /api/admin/sidak
 * Daftar Berita Acara Sidak Lapangan
 */
router.get('/', async (req, res) => {
  try {
    const { status, search } = req.query;
    let where = '1=1';
    const params = [];

    if (status) {
      where += ' AND s.status_sidak = ?';
      params.push(status);
    }
    if (search) {
      where += ' AND (s.nomor_ba_sidak LIKE ? OR s.lokasi LIKE ? OR s.uraian_temuan LIKE ? OR s.pihak_ditemui LIKE ?)';
      params.push(`%${search}%`, `%${search}%`, `%${search}%`, `%${search}%`);
    }

    const [rows] = await db.query(
      `SELECT s.*, u.nama as created_by_name,
              (SELECT r.id FROM reports r WHERE r.sidak_id = s.id LIMIT 1) as linked_report_id,
              (SELECT COUNT(*) FROM sidak_attachments sa WHERE sa.sidak_id = s.id) as attachment_count
       FROM sidak_records s
       LEFT JOIN users u ON s.created_by = u.id
       WHERE ${where}
       ORDER BY s.tanggal_sidak DESC, s.created_at DESC`,
      params
    );

    res.json({ data: rows });
  } catch (error) {
    console.error('Fetch sidak list error:', error);
    res.status(500).json({ error: 'Gagal memuat daftar berita acara sidak.' });
  }
});

/**
 * GET /api/admin/sidak/:id
 * Detail Berita Acara Sidak beserta lampiran dan kasus terkait
 */
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query(
      `SELECT s.*, u.nama as created_by_name
       FROM sidak_records s
       LEFT JOIN users u ON s.created_by = u.id
       WHERE s.id = ?`,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Berita acara sidak tidak ditemukan.' });
    }

    const sidak = rows[0];
    const [attachments] = await db.query(
      'SELECT * FROM sidak_attachments WHERE sidak_id = ? ORDER BY created_at ASC',
      [id]
    );
    const [linkedReports] = await db.query(
      'SELECT id, status, urgency, tingkat_pelanggaran, created_at FROM reports WHERE sidak_id = ?',
      [id]
    );

    res.json({
      ...sidak,
      attachments,
      linked_report: linkedReports[0] || null
    });
  } catch (error) {
    console.error('Fetch sidak detail error:', error);
    res.status(500).json({ error: 'Gagal memuat detail berita acara sidak.' });
  }
});

/**
 * POST /api/admin/sidak
 * Simpan Berita Acara Sidak baru (+ opsional buat kasus otomatis)
 */
router.post('/', upload.array('attachments', 10), [
  body('tanggal_sidak').notEmpty().withMessage('Tanggal sidak wajib diisi.'),
  body('waktu_sidak').notEmpty().withMessage('Waktu sidak wajib diisi.'),
  body('lokasi').notEmpty().withMessage('Lokasi sidak wajib diisi.'),
  body('tim_petugas').notEmpty().withMessage('Tim petugas sidak wajib diisi.'),
  body('uraian_temuan').notEmpty().withMessage('Uraian temuan wajib diisi.')
], async (req, res) => {
  const connection = await db.getConnection();
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      tanggal_sidak,
      waktu_sidak,
      lokasi,
      tim_petugas,
      pihak_ditemui,
      kontak_pihak,
      uraian_temuan,
      daftar_barang_bukti,
      nama_saksi,
      tingkat_awal = 'ringan',
      auto_create_case = 'true',
      category_id
    } = req.body;

    await connection.beginTransaction();

    // Generate nomor BA Sidak unik berdasarkan MAX(id)
    const year = new Date().getFullYear();
    const [[{ maxId }]] = await connection.query('SELECT COALESCE(MAX(id), 0) as maxId FROM sidak_records');
    const seq = String((maxId || 0) + 1).padStart(3, '0');
    const nomorBaSidak = `${seq}/BA-SIDAK/SATGAS-AN/${year}`;

    const [insertRes] = await connection.query(
      `INSERT INTO sidak_records (
        nomor_ba_sidak, tanggal_sidak, waktu_sidak, lokasi,
        tim_petugas, pihak_ditemui, kontak_pihak, uraian_temuan,
        daftar_barang_bukti, nama_saksi, tingkat_awal, status_sidak, created_by
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'terverifikasi', ?)`,
      [
        nomorBaSidak,
        tanggal_sidak,
        waktu_sidak,
        lokasi,
        tim_petugas,
        pihak_ditemui || null,
        kontak_pihak || null,
        uraian_temuan,
        daftar_barang_bukti || null,
        nama_saksi || null,
        ['ringan', 'sedang', 'berat'].includes(tingkat_awal) ? tingkat_awal : 'ringan',
        req.user.id
      ]
    );

    const sidakId = insertRes.insertId;

    // Simpan lampiran foto/dokumen
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        await connection.query(
          `INSERT INTO sidak_attachments (sidak_id, jenis_lampiran, file_path, original_name, uploaded_by)
           VALUES (?, 'foto_barang_bukti', ?, ?, ?)`,
          [sidakId, `/uploads/${file.filename}`, file.originalname, req.user.id]
        );
      }
    }

    let linkedReportId = null;
    if (auto_create_case === 'true' || auto_create_case === true) {
      const [[sidakRow]] = await connection.query('SELECT * FROM sidak_records WHERE id = ?', [sidakId]);
      linkedReportId = await createCaseFromSidak(connection, sidakRow, req.user.id, category_id);
    }

    await connection.commit();
    await logAudit(req.user.id, 'CREATE_SIDAK', `sidak:${sidakId}`, { nomor_ba_sidak: nomorBaSidak, linkedReportId }, req.ip);

    res.status(201).json({
      message: linkedReportId
        ? 'Berita Acara Sidak & Laporan Kasus berhasil dibuat.'
        : 'Berita Acara Sidak berhasil disimpan.',
      id: sidakId,
      nomor_ba_sidak: nomorBaSidak,
      linked_report_id: linkedReportId
    });
  } catch (error) {
    await connection.rollback();
    console.error('Create sidak error:', error);
    res.status(500).json({ error: 'Gagal menyimpan berita acara sidak.' });
  } finally {
    connection.release();
  }
});

/**
 * POST /api/admin/sidak/:id/create-case
 * Membuat laporan kasus dari Berita Acara Sidak yang sudah ada
 */
router.post('/:id/create-case', async (req, res) => {
  const connection = await db.getConnection();
  try {
    const { id } = req.params;
    const { category_id, assigned_to } = req.body;

    const [existing] = await connection.query('SELECT id FROM reports WHERE sidak_id = ?', [id]);
    if (existing.length > 0) {
      return res.status(400).json({
        error: 'Berita acara sidak ini sudah terhubung dengan kasus.',
        report_id: existing[0].id
      });
    }

    const [sidakRows] = await connection.query('SELECT * FROM sidak_records WHERE id = ?', [id]);
    if (sidakRows.length === 0) {
      return res.status(404).json({ error: 'Berita acara sidak tidak ditemukan.' });
    }

    await connection.beginTransaction();
    const reportId = await createCaseFromSidak(connection, sidakRows[0], req.user.id, category_id, assigned_to);
    await connection.commit();

    await logAudit(req.user.id, 'ESCALATE_SIDAK_TO_CASE', `sidak:${id}`, { reportId }, req.ip);

    res.status(201).json({
      message: 'Laporan kasus berhasil dibuat dari Berita Acara Sidak.',
      report_id: reportId
    });
  } catch (error) {
    await connection.rollback();
    console.error('Create case from sidak error:', error);
    res.status(500).json({ error: 'Gagal membuat kasus dari sidak.' });
  } finally {
    connection.release();
  }
});

module.exports = router;
