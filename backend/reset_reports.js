require('dotenv').config();
const db = require('./src/config/database');

async function reset() {
  try {
    console.log('Menghapus semua laporan...');
    await db.query('SET FOREIGN_KEY_CHECKS = 0');
    await db.query('TRUNCATE TABLE report_attachments');
    console.log('✓ report_attachments dihapus');
    await db.query('TRUNCATE TABLE report_messages');
    console.log('✓ report_messages dihapus');
    await db.query('TRUNCATE TABLE report_reporters');
    console.log('✓ report_reporters dihapus');
    await db.query('TRUNCATE TABLE report_status_logs');
    console.log('✓ report_status_logs dihapus');
    await db.query('TRUNCATE TABLE report_external_info');
    console.log('✓ report_external_info dihapus');
    await db.query('TRUNCATE TABLE case_letters');
    console.log('✓ case_letters dihapus');
    await db.query('TRUNCATE TABLE audit_logs');
    console.log('✓ audit_logs dihapus');
    await db.query('TRUNCATE TABLE reports');
    console.log('✓ reports dihapus');
    await db.query('SET FOREIGN_KEY_CHECKS = 1');
    
    const [rows] = await db.query('SELECT COUNT(*) as count FROM reports');
    console.log('\n✅ SELESAI! Jumlah laporan sekarang:', rows[0].count);
    console.log('✅ ID berikutnya akan mulai dari 1');
    process.exit(0);
  } catch(e) {
    console.error('❌ Error:', e.message);
    process.exit(1);
  }
}

reset();
