const {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  AlignmentType,
  BorderStyle,
  WidthType,
  VerticalAlign,
} = require('docx');

const FONT_FAMILY = 'Times New Roman';

const NO_BORDER = {
  top: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  bottom: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  left: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  right: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
};

const THIN_BORDER = {
  top: { style: BorderStyle.SINGLE, size: 4, color: '000000' },
  bottom: { style: BorderStyle.SINGLE, size: 4, color: '000000' },
  left: { style: BorderStyle.SINGLE, size: 4, color: '000000' },
  right: { style: BorderStyle.SINGLE, size: 4, color: '000000' },
};

function pText(text, opts = {}) {
  return new Paragraph({
    alignment: opts.align || AlignmentType.LEFT,
    spacing: {
      before: opts.before ?? 0,
      after: opts.after ?? 120,
      line: opts.line ?? 276, // 1.15 spacing
    },
    children: [
      new TextRun({
        text: text ?? '',
        font: FONT_FAMILY,
        size: opts.size ?? 24, // 12pt
        bold: opts.bold ?? false,
        italics: opts.italics ?? false,
        underline: opts.underline ? {} : undefined,
      }),
    ],
  });
}

function buildKopSurat() {
  return [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 40 },
      children: [
        new TextRun({
          text: 'KEMENTERIAN PENDIDIKAN TINGGI, SAINS, DAN TEKNOLOGI',
          font: FONT_FAMILY,
          size: 22,
          bold: true,
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 40 },
      children: [
        new TextRun({
          text: 'POLITEKNIK NEGERI LAMPUNG',
          font: FONT_FAMILY,
          size: 28,
          bold: true,
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 40 },
      children: [
        new TextRun({
          text: 'SATUAN TUGAS (SATGAS) ANTI NARKOBA',
          font: FONT_FAMILY,
          size: 24,
          bold: true,
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 200 },
      border: {
        bottom: {
          color: '000000',
          space: 6,
          style: BorderStyle.DOUBLE,
          size: 12,
        },
      },
      children: [
        new TextRun({
          text: 'Jl. Soekarno Hatta No. 10 Rajabasa, Bandar Lampung 35144 | Telp. (0721) 703995 | Email: antinarkoba@polinela.ac.id',
          font: FONT_FAMILY,
          size: 18,
          italics: true,
        }),
      ],
    }),
  ];
}

function buildKeyValueTable(rows) {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: NO_BORDER,
    rows: rows.map(([label, value]) =>
      new TableRow({
        children: [
          new TableCell({
            width: { size: 28, type: WidthType.PERCENTAGE },
            borders: NO_BORDER,
            margins: { top: 40, bottom: 40, left: 0, right: 80 },
            children: [pText(label, { after: 0 })],
          }),
          new TableCell({
            width: { size: 4, type: WidthType.PERCENTAGE },
            borders: NO_BORDER,
            margins: { top: 40, bottom: 40, left: 0, right: 40 },
            children: [pText(':', { after: 0 })],
          }),
          new TableCell({
            width: { size: 68, type: WidthType.PERCENTAGE },
            borders: NO_BORDER,
            margins: { top: 40, bottom: 40, left: 0, right: 0 },
            children: [pText(value || '-', { after: 0, bold: false })],
          }),
        ],
      })
    ),
  });
}

function buildLetterHeaderMeta(data) {
  const tanggalFormatted = formatTanggalIndonesia(data.tanggal_surat);
  return [
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: NO_BORDER,
      rows: [
        new TableRow({
          children: [
            new TableCell({
              width: { size: 60, type: WidthType.PERCENTAGE },
              borders: NO_BORDER,
              children: [
                buildKeyValueTable([
                  ['Nomor', data.nomor_surat],
                  ['Lampiran', data.lampiran_info || '-'],
                  ['Hal', data.perihal],
                ]),
              ],
            }),
            new TableCell({
              width: { size: 40, type: WidthType.PERCENTAGE },
              borders: NO_BORDER,
              verticalAlign: VerticalAlign.TOP,
              children: [
                pText(`Bandar Lampung, ${tanggalFormatted}`, { align: AlignmentType.RIGHT, after: 0 }),
              ],
            }),
          ],
        }),
      ],
    }),
    pText('', { after: 120 }),
  ];
}

function buildSignatureBlock(leftBlock, rightBlock) {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: NO_BORDER,
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: 50, type: WidthType.PERCENTAGE },
            borders: NO_BORDER,
            children: leftBlock.map((line, i) =>
              pText(line.text, {
                align: AlignmentType.CENTER,
                bold: line.bold,
                underline: line.underline,
                after: i === leftBlock.length - 1 ? 0 : line.spaceAfter ?? 40,
              })
            ),
          }),
          new TableCell({
            width: { size: 50, type: WidthType.PERCENTAGE },
            borders: NO_BORDER,
            children: rightBlock.map((line, i) =>
              pText(line.text, {
                align: AlignmentType.CENTER,
                bold: line.bold,
                underline: line.underline,
                after: i === rightBlock.length - 1 ? 0 : line.spaceAfter ?? 40,
              })
            ),
          }),
        ],
      }),
    ],
  });
}

function buildTembusan(tembusanList) {
  if (!tembusanList || tembusanList.length === 0) return [];
  return [
    pText('', { after: 120 }),
    pText('Tembusan Yth.:', { bold: true, underline: true, after: 60, size: 22 }),
    ...tembusanList.map((item, idx) =>
      pText(`${idx + 1}. ${item}`, { after: 40, size: 22 })
    ),
  ];
}

function formatTanggalIndonesia(dateStr) {
  if (!dateStr) {
    return new Date().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return String(dateStr);
  return d.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function parseTembusan(raw) {
  if (Array.isArray(raw)) return raw.filter(Boolean);
  if (typeof raw === 'string' && raw.trim()) {
    return raw
      .split(/\r?\n|;/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [
    'Direktur Politeknik Negeri Lampung',
    'Wakil Direktur III Bidang Kemahasiswaan Polinela',
    'Ketua Jurusan / Program Studi Terkait',
    'Arsip Satgas Anti Narkoba Polinela',
  ];
}

async function generateLetterDocxBuffer(jenisSurat, data) {
  const tembusan = parseTembusan(data.tembusan);
  const tanggalFormatted = formatTanggalIndonesia(data.tanggal_surat);
  const ketuaSatgas = data.ketua_satgas || 'Ketua Satgas Anti Narkoba Polinela';
  const nipKetua = data.nip_ketua || '........................................';

  let bodyChildren = [];

  if (jenisSurat === 'peringatan') {
    bodyChildren = [
      ...buildLetterHeaderMeta(data),
      pText('Kepada Yth.', { after: 40 }),
      pText(`${data.nama_terlapor || 'Saudara/i Terkait'} (${data.npm_nip || '-'})`, { bold: true, after: 40 }),
      pText(`${data.prodi_unit || 'Mahasiswa/Unit Politeknik Negeri Lampung'}`, { after: 40 }),
      pText('di Tempat', { after: 180 }),

      pText('Dengan hormat,', { after: 120 }),
      pText(
        `Berdasarkan hasil pemeriksaan dan/atau temuan Satuan Tugas Anti Narkoba Politeknik Negeri Lampung terkait kasus #${data.report_id || '-'} (${data.referensi_sidak ? `Berita Acara Sidak No. ${data.referensi_sidak}` : 'Laporan Masuk'}) pada tanggal ${formatTanggalIndonesia(data.tanggal_kejadian)} di ${data.lokasi_kejadian || 'Lingkungan Polinela'}, bersama ini kami sampaikan SURAT PERINGATAN atas pelanggaran ketertiban dan tata tertib kampus sebagai berikut:`,
        { align: AlignmentType.JUSTIFIED }
      ),
      buildKeyValueTable([
        ['Nama Lengkap', data.nama_terlapor],
        ['NPM / NIP', data.npm_nip],
        ['Program Studi / Unit', data.prodi_unit],
        ['Jenis Pelanggaran', data.ringkasan_kasus],
        ['Kategori Penanganan', 'Kasus Ringan (Pembinaan & Peringatan Tertulis)'],
      ]),
      pText('', { after: 80 }),
      pText(
        data.isi_tambahan ||
          'Sehubungan dengan hal tersebut, Saudara/i diberikan teguran tertulis dan diwajibkan untuk tidak mengulangi perbuatan dimaksud serta mengikuti proses pembinaan/wajib lapor yang ditetapkan oleh Satgas Anti Narkoba Polinela. Apabila di kemudian hari ditemukan pelanggaran serupa atau yang lebih berat, maka Satgas akan merekomendasikan sanksi akademik maupun tindakan hukum sesuai ketentuan yang berlaku.',
        { align: AlignmentType.JUSTIFIED }
      ),
      pText('Demikian surat peringatan ini disampaikan untuk menjadi perhatian dan dilaksanakan sebagaimana mestinya.', {
        align: AlignmentType.JUSTIFIED,
        after: 240,
      }),
      buildSignatureBlock(
        [{ text: '' }],
        [
          { text: `Bandar Lampung, ${tanggalFormatted}` },
          { text: 'Ketua Satgas Anti Narkoba Polinela,', bold: true, spaceAfter: 600 },
          { text: ketuaSatgas, bold: true, underline: true },
          { text: `NIP. ${nipKetua}` },
        ]
      ),
      ...buildTembusan(tembusan),
    ];
  } else if (jenisSurat === 'panggilan') {
    bodyChildren = [
      ...buildLetterHeaderMeta(data),
      pText('Kepada Yth.', { after: 40 }),
      pText(`${data.nama_terlapor || 'Saudara/i Terkait'} (${data.npm_nip || '-'})`, { bold: true, after: 40 }),
      pText(`${data.prodi_unit || 'Mahasiswa/Unit Politeknik Negeri Lampung'}`, { after: 40 }),
      pText('di Tempat', { after: 180 }),

      pText('Dengan hormat,', { after: 120 }),
      pText(
        `Dalam rangka klarifikasi dan tindak lanjut penanganan kasus #${data.report_id || '-'} terkait ${data.ringkasan_kasus || 'temuan/laporan di lingkungan kampus'}, Satuan Tugas Anti Narkoba Politeknik Negeri Lampung memanggil Saudara/i untuk hadir pada:`,
        { align: AlignmentType.JUSTIFIED }
      ),
      buildKeyValueTable([
        ['Hari / Tanggal', data.hari_tanggal_hadir || formatTanggalIndonesia(data.jadwal_tanggal)],
        ['Waktu', data.waktu_hadir || '09.00 WIB s.d. selesai'],
        ['Tempat', data.tempat_hadir || 'Ruang Sekretariat Satgas Anti Narkoba Polinela'],
        ['Keperluan', data.keperluan || 'Klarifikasi dan Pemeriksaan Awal Kasus'],
        ['Menghadap', data.pemeriksa || 'Tim Pemeriksa Satgas Anti Narkoba Polinela'],
      ]),
      pText('', { after: 80 }),
      pText(
        data.isi_tambahan ||
          'Dimohon kehadirannya tepat pada waktu yang telah ditentukan dengan membawa kartu identitas mahasiswa/pegawai (KTM/KTP).',
        { align: AlignmentType.JUSTIFIED }
      ),
      pText('Demikian surat panggilan ini disampaikan. Atas perhatian dan kerja samanya diucapkan terima kasih.', {
        align: AlignmentType.JUSTIFIED,
        after: 240,
      }),
      buildSignatureBlock(
        [{ text: '' }],
        [
          { text: `Bandar Lampung, ${tanggalFormatted}` },
          { text: 'Ketua Satgas Anti Narkoba Polinela,', bold: true, spaceAfter: 600 },
          { text: ketuaSatgas, bold: true, underline: true },
          { text: `NIP. ${nipKetua}` },
        ]
      ),
      ...buildTembusan(tembusan),
    ];
  } else if (jenisSurat === 'panggilan_ortu') {
    bodyChildren = [
      ...buildLetterHeaderMeta(data),
      pText('Kepada Yth.', { after: 40 }),
      pText(`Bapak/Ibu Orang Tua / Wali dari ${data.nama_terlapor || 'Mahasiswa'}`, { bold: true, after: 40 }),
      pText(`NPM: ${data.npm_nip || '-'} | ${data.prodi_unit || 'Politeknik Negeri Lampung'}`, { after: 40 }),
      pText('di Tempat', { after: 180 }),

      pText('Dengan hormat,', { after: 120 }),
      pText(
        `Sehubungan dengan pembinaan karakter serta tindak lanjut penanganan kasus #${data.report_id || '-'} yang melibatkan putra/putri Bapak/Ibu di lingkungan Politeknik Negeri Lampung, kami bermaksud mengundang Bapak/Ibu Orang Tua/Wali untuk menghadiri pertemuan koordinasi dan pendampingan pada:`,
        { align: AlignmentType.JUSTIFIED }
      ),
      buildKeyValueTable([
        ['Nama Mahasiswa', data.nama_terlapor],
        ['NPM', data.npm_nip],
        ['Program Studi', data.prodi_unit],
        ['Hari / Tanggal', data.hari_tanggal_hadir || formatTanggalIndonesia(data.jadwal_tanggal)],
        ['Waktu', data.waktu_hadir || '09.00 WIB s.d. selesai'],
        ['Tempat', data.tempat_hadir || 'Ruang Rapat Wakil Direktur III / Sekretariat Satgas Polinela'],
        ['Agenda', data.keperluan || 'Koordinasi Pembinaan Mahasiswa dan Penandatanganan Komitmen'],
      ]),
      pText('', { after: 80 }),
      pText(
        data.isi_tambahan ||
          'Kehadiran Bapak/Ibu sangat kami harapkan demi kelancaran proses pembinaan serta kebaikan masa depan akademik mahasiswa yang bersangkutan.',
        { align: AlignmentType.JUSTIFIED }
      ),
      pText('Demikian undangan ini kami sampaikan. Atas perhatian dan kerja sama Bapak/Ibu, kami ucapkan terima kasih.', {
        align: AlignmentType.JUSTIFIED,
        after: 240,
      }),
      buildSignatureBlock(
        [
          { text: 'Mengetahui,' },
          { text: 'Wakil Direktur III Polinela,', bold: true, spaceAfter: 600 },
          { text: data.wadir_nama || '........................................', bold: true, underline: true },
          { text: `NIP. ${data.wadir_nip || '........................................'}` },
        ],
        [
          { text: `Bandar Lampung, ${tanggalFormatted}` },
          { text: 'Ketua Satgas Anti Narkoba Polinela,', bold: true, spaceAfter: 600 },
          { text: ketuaSatgas, bold: true, underline: true },
          { text: `NIP. ${nipKetua}` },
        ]
      ),
      ...buildTembusan(tembusan),
    ];
  } else if (jenisSurat === 'rujukan_konseling') {
    bodyChildren = [
      ...buildLetterHeaderMeta(data),
      pText('Kepada Yth.', { after: 40 }),
      pText(data.tujuan_rujukan || 'Kepala Unit Layanan Konseling / Klinik Pratama / BNNP Lampung', { bold: true, after: 40 }),
      pText('di Tempat', { after: 180 }),

      pText('Dengan hormat,', { after: 120 }),
      pText(
        `Berdasarkan hasil asesmen awal Satuan Tugas Anti Narkoba Politeknik Negeri Lampung terhadap kasus kategori ringan #${data.report_id || '-'}, bersama ini kami merujuk mahasiswa/pihak berikut untuk mendapatkan layanan konseling, pendampingan psikologis, atau rehabilitasi ringan:`,
        { align: AlignmentType.JUSTIFIED }
      ),
      buildKeyValueTable([
        ['Nama Lengkap', data.nama_terlapor],
        ['NPM / NIP', data.npm_nip],
        ['Program Studi / Unit', data.prodi_unit],
        ['Ringkasan Kondisi / Kasus', data.ringkasan_kasus],
        ['Tujuan Layanan', data.keperluan || 'Konseling Psikologis & Pendampingan Rehabilitasi Ringan'],
      ]),
      pText('', { after: 80 }),
      pText(
        data.isi_tambahan ||
          'Mohon kiranya pihak unit layanan dapat memberikan pendampingan sesuai prosedur yang berlaku serta menyampaikan laporan perkembangan berkala kepada Satgas Anti Narkoba Polinela dengan tetap menjaga kerahasiaan data klien.',
        { align: AlignmentType.JUSTIFIED }
      ),
      pText('Demikian surat rujukan ini dibuat untuk dipergunakan sebagaimana mestinya. Atas kerja samanya diucapkan terima kasih.', {
        align: AlignmentType.JUSTIFIED,
        after: 240,
      }),
      buildSignatureBlock(
        [{ text: '' }],
        [
          { text: `Bandar Lampung, ${tanggalFormatted}` },
          { text: 'Ketua Satgas Anti Narkoba Polinela,', bold: true, spaceAfter: 600 },
          { text: ketuaSatgas, bold: true, underline: true },
          { text: `NIP. ${nipKetua}` },
        ]
      ),
      ...buildTembusan(tembusan),
    ];
  } else if (jenisSurat === 'pernyataan_wajib_lapor') {
    bodyChildren = [
      pText('SURAT PERNYATAAN & KOMITMEN WAJIB LAPOR', {
        align: AlignmentType.CENTER,
        bold: true,
        underline: true,
        size: 26,
        after: 40,
      }),
      pText(`Nomor: ${data.nomor_surat}`, { align: AlignmentType.CENTER, after: 40, size: 22 }),
      pText(`(Penanganan Kasus Kategori Ringan - Pembinaan & Restorative Justice | Kasus #${data.report_id || '-'})`, {
        align: AlignmentType.CENTER,
        italics: true,
        size: 20,
        after: 200,
      }),
      pText('Saya yang bertanda tangan di bawah ini:', { after: 100 }),
      buildKeyValueTable([
        ['Nama Lengkap', data.nama_terlapor],
        ['NPM / NIP', data.npm_nip],
        ['Program Studi / Unit', data.prodi_unit],
        ['Nomor Telepon / WA', data.kontak_terlapor || '-'],
      ]),
      pText('', { after: 100 }),
      pText(
        `Menyadari sepenuhnya atas keterlibatan/pelanggaran ringan terkait ${data.ringkasan_kasus || 'kasus yang ditangani Satgas'}, dengan ini menyatakan secara sadar dan tanpa paksaan dari pihak mana pun bahwa saya:`,
        { align: AlignmentType.JUSTIFIED }
      ),
      pText('1. Mengakui kesalahan dan berjanji tidak akan mengulangi perbuatan penyalahgunaan miras, narkotika, maupun pelanggaran tata tertib kampus Polinela.', {
        align: AlignmentType.JUSTIFIED,
        after: 60,
      }),
      pText(
        `2. Bersedia melaksanakan program Wajib Lapor dan pembinaan kepada Satgas Anti Narkoba Polinela setiap hari ${data.jadwal_lapor || 'Senin & Kamis'} pukul ${data.waktu_lapor || '09.00 - 11.00 WIB'}.`,
        { align: AlignmentType.JUSTIFIED, after: 60 }
      ),
      pText('3. Bersedia mengikuti tes urin/asesmen berkala atau sesi konseling apabila diperlukan oleh Tim Satgas.', {
        align: AlignmentType.JUSTIFIED,
        after: 60,
      }),
      pText('4. Apabila melanggar komitmen ini, saya bersedia menerima sanksi akademik hingga pemberhentian sebagai mahasiswa sesuai peraturan Politeknik Negeri Lampung.', {
        align: AlignmentType.JUSTIFIED,
        after: 180,
      }),
      pText('Demikian surat pernyataan ini saya buat dengan sebenar-benarnya untuk dipergunakan sebagaimana mestinya.', {
        align: AlignmentType.JUSTIFIED,
        after: 240,
      }),
      buildSignatureBlock(
        [
          { text: 'Mengetahui / Pemeriksa Satgas,' },
          { text: 'Ketua Satgas Anti Narkoba Polinela,', bold: true, spaceAfter: 600 },
          { text: ketuaSatgas, bold: true, underline: true },
          { text: `NIP. ${nipKetua}` },
        ],
        [
          { text: `Bandar Lampung, ${tanggalFormatted}` },
          { text: 'Yang Membuat Pernyataan,', bold: true, spaceAfter: 200 },
          { text: '(Materai Rp 10.000)', italics: true, size: 18, spaceAfter: 360 },
          { text: data.nama_terlapor || '........................................', bold: true, underline: true },
          { text: `NPM/NIP. ${data.npm_nip || '-'}` },
        ]
      ),
    ];
  } else {
    // Default / BAP (Berita Acara Pemeriksaan)
    bodyChildren = [
      pText('BERITA ACARA PEMERIKSAAN (BAP)', {
        align: AlignmentType.CENTER,
        bold: true,
        underline: true,
        size: 26,
        after: 40,
      }),
      pText(`Nomor: ${data.nomor_surat}`, { align: AlignmentType.CENTER, after: 180, size: 22 }),
      pText(
        `Pada hari ini, ${data.hari_tanggal_hadir || tanggalFormatted}, bertempat di ${data.tempat_hadir || 'Ruang Sekretariat Satgas Anti Narkoba Politeknik Negeri Lampung'}, telah dilakukan pemeriksaan terkait laporan kasus #${data.report_id || '-'} terhadap:`,
        { align: AlignmentType.JUSTIFIED }
      ),
      buildKeyValueTable([
        ['Nama Terperiksa', data.nama_terlapor],
        ['NPM / NIP', data.npm_nip],
        ['Program Studi / Unit', data.prodi_unit],
        ['Tim Pemeriksa', data.pemeriksa || 'Tim Pemeriksa Satgas Anti Narkoba Polinela'],
        ['Lokasi Kejadian', data.lokasi_kejadian || '-'],
        ['Tanggal Kejadian', formatTanggalIndonesia(data.tanggal_kejadian)],
      ]),
      pText('', { after: 100 }),
      pText('I. Uraian Pokok Perkara / Temuan:', { bold: true, after: 60 }),
      pText(data.ringkasan_kasus || '-', { align: AlignmentType.JUSTIFIED, after: 120 }),
      pText('II. Pertanyaan & Keterangan Pemeriksaan:', { bold: true, after: 60 }),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          new TableRow({
            children: [
              new TableCell({
                width: { size: 8, type: WidthType.PERCENTAGE },
                borders: THIN_BORDER,
                children: [pText('No', { bold: true, align: AlignmentType.CENTER, after: 0 })],
              }),
              new TableCell({
                width: { size: 46, type: WidthType.PERCENTAGE },
                borders: THIN_BORDER,
                children: [pText('Pertanyaan Pemeriksa', { bold: true, after: 0 })],
              }),
              new TableCell({
                width: { size: 46, type: WidthType.PERCENTAGE },
                borders: THIN_BORDER,
                children: [pText('Jawaban Terperiksa', { bold: true, after: 0 })],
              }),
            ],
          }),
          ...[
            ['1', 'Apakah Saudara/i mengetahui kronologi kejadian/temuan dimaksud?', data.jawaban_1 || '....................................................'],
            ['2', 'Bagaimana keterlibatan Saudara/i maupun pihak lain dalam kejadian tersebut?', data.jawaban_2 || '....................................................'],
            ['3', 'Apakah ada keterangan tambahan atau bukti pendukung yang ingin disampaikan?', data.jawaban_3 || '....................................................'],
          ].map(
            ([no, q, a]) =>
              new TableRow({
                children: [
                  new TableCell({ borders: THIN_BORDER, children: [pText(no, { align: AlignmentType.CENTER, after: 0 })] }),
                  new TableCell({ borders: THIN_BORDER, children: [pText(q, { after: 0 })] }),
                  new TableCell({ borders: THIN_BORDER, children: [pText(a, { after: 0 })] }),
                ],
              })
          ),
        ],
      }),
      pText('', { after: 100 }),
      pText('III. Kesimpulan & Rekomendasi Sementara:', { bold: true, after: 60 }),
      pText(
        data.isi_tambahan ||
          'Berita Acara Pemeriksaan ini dibuat dengan sebenar-benarnya atas dasar keterangan yang diberikan tanpa paksaan, untuk digunakan sebagai bahan tindak lanjut oleh Satgas Anti Narkoba Polinela.',
        { align: AlignmentType.JUSTIFIED, after: 220 }
      ),
      buildSignatureBlock(
        [
          { text: 'Yang Diperiksa / Terperiksa,' },
          { text: '', spaceAfter: 600 },
          { text: data.nama_terlapor || '........................................', bold: true, underline: true },
          { text: `NPM/NIP. ${data.npm_nip || '-'}` },
        ],
        [
          { text: `Bandar Lampung, ${tanggalFormatted}` },
          { text: 'Pemeriksa / Ketua Satgas,', bold: true, spaceAfter: 600 },
          { text: data.pemeriksa || ketuaSatgas, bold: true, underline: true },
          { text: `NIP. ${nipKetua}` },
        ]
      ),
    ];
  }

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 1000,
              right: 1134,
              bottom: 1000,
              left: 1134,
            },
          },
        },
        children: [...buildKopSurat(), ...bodyChildren],
      },
    ],
  });

  return Packer.toBuffer(doc);
}

module.exports = {
  generateLetterDocxBuffer,
};
