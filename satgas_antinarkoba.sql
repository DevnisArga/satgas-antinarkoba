-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: satgas_antinarkoba
-- ------------------------------------------------------
-- Server version	8.0.46

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `agendas`
--

DROP TABLE IF EXISTS `agendas`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `agendas` (
  `id` int NOT NULL AUTO_INCREMENT,
  `judul` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `isi` text COLLATE utf8mb4_unicode_ci,
  `gambar` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `category_id` int DEFAULT NULL,
  `status` enum('draft','terbit') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'draft',
  `tanggal` date DEFAULT NULL,
  `waktu` time DEFAULT NULL,
  `lokasi` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `author_id` int DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `slug` (`slug`),
  KEY `category_id` (`category_id`),
  KEY `author_id` (`author_id`),
  CONSTRAINT `agendas_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE SET NULL,
  CONSTRAINT `agendas_ibfk_2` FOREIGN KEY (`author_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `agendas`
--

LOCK TABLES `agendas` WRITE;
/*!40000 ALTER TABLE `agendas` DISABLE KEYS */;
INSERT INTO `agendas` VALUES (1,'Workshop Deteksi Dini Narkoba untuk Dosen & Tendik','workshop-pencegahan-dosen','Pelatihan mengenali gelagat dan perubahan perilaku mahasiswa terduga terpapar obat terlarang.',NULL,9,'terbit','2026-11-06','08:00:00','Gedung GSG Politeknik Negeri Lampung',1,'2026-10-04 03:27:29','2026-11-02 07:34:17'),(2,'Seminar Nasional: Kampus Bersih Narkoba 2026','seminar-nasional-2026','Seminar bersama narasumber Deputi Pencegahan BNN RI dan pimpinan kampus.',NULL,10,'terbit','2026-12-01','09:00:00','Gedung Serba Guna Polinela',1,'2026-11-09 13:12:38','2026-11-09 13:12:38');
/*!40000 ALTER TABLE `agendas` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `audit_logs`
--

DROP TABLE IF EXISTS `audit_logs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `audit_logs` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int DEFAULT NULL,
  `aksi` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `target` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `detail` text COLLATE utf8mb4_unicode_ci,
  `ip` varchar(45) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `audit_logs_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=200 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `audit_logs`
--

LOCK TABLES `audit_logs` WRITE;
/*!40000 ALTER TABLE `audit_logs` DISABLE KEYS */;
INSERT INTO `audit_logs` VALUES (1,1,'LOGIN','auth',NULL,'::1','2026-10-04 14:31:50'),(2,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-04 14:31:59'),(3,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-04 14:31:59'),(4,1,'CHANGE_STATUS','report:1','diterima → diverifikasi','::1','2026-10-04 14:32:13'),(5,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-04 14:32:13'),(6,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-04 14:33:22'),(7,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-04 14:33:22'),(8,2,'LOGIN','auth',NULL,'::1','2026-10-04 14:35:09'),(9,2,'LOGOUT','auth',NULL,'::1','2026-10-04 14:35:57'),(10,2,'LOGIN','auth',NULL,'::1','2026-10-04 14:37:54'),(11,1,'LOGIN','auth',NULL,'::1','2026-10-05 01:20:07'),(12,1,'LOGOUT','auth',NULL,'::1','2026-10-05 01:20:26'),(13,1,'LOGIN','auth',NULL,'::1','2026-10-06 07:28:13'),(14,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-06 07:28:23'),(15,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-06 07:28:23'),(16,1,'CHANGE_STATUS','report:1','diverifikasi → selesai','::1','2026-10-06 07:28:32'),(17,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-06 07:28:32'),(18,2,'LOGIN','auth',NULL,'::1','2026-10-07 04:29:48'),(19,1,'LOGIN','auth',NULL,'::1','2026-10-10 04:32:01'),(20,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-10 04:32:18'),(21,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-10 04:32:18'),(22,1,'LOGIN','auth',NULL,'::1','2026-10-25 10:36:36'),(23,1,'LOGIN','auth',NULL,'::1','2026-10-25 10:52:39'),(24,1,'LOGIN','auth',NULL,'::1','2026-10-26 02:55:25'),(25,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-26 02:55:33'),(26,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-26 02:55:33'),(27,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-26 02:56:46'),(28,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-26 02:56:46'),(29,1,'CHANGE_STATUS','report:1','selesai → diverifikasi','::1','2026-10-26 02:56:51'),(30,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-26 02:56:51'),(31,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-26 02:57:29'),(32,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-26 02:57:29'),(33,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-26 03:00:30'),(34,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-26 03:00:30'),(35,1,'ASSIGN_REPORT','report:1','assigned_to:2','::1','2026-10-26 03:00:50'),(36,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-26 03:00:50'),(37,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-26 03:01:12'),(38,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-26 03:01:12'),(39,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-26 03:02:40'),(40,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-26 03:02:40'),(41,1,'ASSIGN_REPORT','report:1','assigned_to:2','::1','2026-10-26 03:04:25'),(42,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-26 03:04:25'),(43,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-26 03:04:46'),(44,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-26 03:04:46'),(45,1,'LOGIN','auth',NULL,'::1','2026-10-26 03:06:42'),(46,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-26 03:15:11'),(47,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-26 03:15:11'),(48,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-26 03:20:47'),(49,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-26 03:20:47'),(50,1,'LOGIN','auth',NULL,'::1','2026-10-26 13:53:46'),(51,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-26 13:54:04'),(52,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-26 13:54:04'),(53,1,'LOGOUT','auth',NULL,'::1','2026-10-26 13:58:14'),(54,2,'LOGIN','auth',NULL,'::1','2026-10-26 13:58:46'),(55,2,'LOGOUT','auth',NULL,'::1','2026-10-26 13:59:19'),(56,1,'LOGIN','auth',NULL,'::1','2026-10-26 13:59:34'),(57,1,'LOGIN','auth',NULL,'::1','2026-10-26 14:06:36'),(58,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-26 14:06:42'),(59,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-26 14:06:42'),(60,1,'ASSIGN_REPORT','report:1','assigned_to:1','::1','2026-10-26 14:06:49'),(61,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-26 14:06:49'),(62,1,'UPDATE_CONTENT','news:1',NULL,'::1','2026-10-26 14:17:12'),(63,1,'UPDATE_CONTENT','news:2',NULL,'::1','2026-10-26 14:21:10'),(64,1,'UPDATE_CONTENT','news:1',NULL,'::1','2026-10-26 14:21:20'),(65,1,'UPDATE_CONTENT','news:2',NULL,'::1','2026-10-26 14:22:44'),(66,1,'UPDATE_CONTENT','news:1',NULL,'::1','2026-10-26 14:22:54'),(67,1,'LOGIN','auth',NULL,'::1','2026-10-27 11:11:46'),(68,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-27 11:12:27'),(69,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-27 11:12:27'),(70,1,'CHANGE_STATUS','report:1','diverifikasi → selesai','::1','2026-10-27 11:13:15'),(71,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-27 11:13:15'),(72,1,'LOGOUT','auth',NULL,'::1','2026-10-27 11:14:57'),(73,1,'LOGIN','auth',NULL,'::1','2026-10-27 11:15:20'),(74,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-27 11:15:30'),(75,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-27 11:15:30'),(76,1,'ASSIGN_REPORT','report:1','assigned_to:2','::1','2026-10-27 11:16:31'),(77,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-27 11:16:32'),(78,1,'CHANGE_STATUS','report:1','selesai → selesai','::1','2026-10-27 11:16:34'),(79,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-27 11:16:34'),(80,1,'LOGOUT','auth',NULL,'::1','2026-10-27 11:16:56'),(81,1,'LOGIN','auth',NULL,'::1','2026-10-27 11:21:11'),(82,1,'CHANGE_STATUS','report:3','diterima → ditolak','::1','2026-10-27 11:21:23'),(83,1,'LOGIN','auth',NULL,'::1','2026-10-28 02:31:55'),(84,1,'ASSIGN_REPORT','report:3','assigned_to:1','::1','2026-10-28 02:44:59'),(85,1,'CHANGE_STATUS','report:3','ditolak → ditolak','::1','2026-10-28 02:45:00'),(86,1,'CHANGE_STATUS','report:3','ditolak → ditindaklanjuti','::1','2026-10-28 02:45:18'),(87,1,'CHANGE_STATUS','report:3','ditindaklanjuti → ditindaklanjuti','::1','2026-10-28 02:45:19'),(88,1,'VIEW_REPORTER_IDENTITY','report:2',NULL,'::1','2026-10-28 02:46:19'),(89,1,'VIEW_REPORTER_IDENTITY','report:2',NULL,'::1','2026-10-28 02:46:19'),(90,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-28 02:46:34'),(91,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-28 02:46:34'),(92,1,'CHANGE_STATUS','report:1','selesai → selesai','::1','2026-10-28 02:47:10'),(93,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-28 02:47:10'),(94,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-28 02:47:17'),(95,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-10-28 02:47:17'),(96,1,'LOGIN','auth',NULL,'::1','2026-10-30 09:24:50'),(97,1,'DELETE_CONTENT','agendas:2',NULL,'::1','2026-10-30 09:25:06'),(98,1,'LOGIN','auth',NULL,'::ffff:10.58.97.164','2026-11-02 02:26:56'),(99,1,'LOGIN','auth',NULL,'::1','2026-11-02 07:30:34'),(100,1,'ASSIGN_REPORT','report:3','assigned_to:1','::1','2026-11-02 07:31:21'),(101,1,'CHANGE_STATUS','report:3','ditindaklanjuti → ditindaklanjuti','::1','2026-11-02 07:31:23'),(102,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-11-02 07:32:42'),(103,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-11-02 07:32:42'),(104,1,'UPDATE_CONTENT','agendas:1',NULL,'::1','2026-11-02 07:34:17'),(105,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-11-02 07:36:21'),(106,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-11-02 07:36:21'),(107,1,'LOGIN','auth',NULL,'::1','2026-11-03 15:07:27'),(108,1,'LOGIN','auth',NULL,'::1','2026-11-09 00:35:12'),(109,2,'LOGIN','auth',NULL,'::1','2026-11-09 00:36:48'),(110,2,'LOGOUT','auth',NULL,'::1','2026-11-09 00:54:09'),(111,1,'CREATE_USER','user:3','fathurrahman@polinela.ac.id','::1','2026-11-09 01:01:31'),(112,NULL,'LOGIN','auth',NULL,'::1','2026-11-09 01:02:02'),(113,1,'VIEW_REPORTER_IDENTITY','report:4',NULL,'::1','2026-11-09 01:03:13'),(114,1,'VIEW_REPORTER_IDENTITY','report:4',NULL,'::1','2026-11-09 01:03:13'),(115,1,'ASSIGN_REPORT','report:4','assigned_to:3','::1','2026-11-09 01:03:21'),(116,1,'VIEW_REPORTER_IDENTITY','report:4',NULL,'::1','2026-11-09 01:03:21'),(117,1,'VIEW_REPORTER_IDENTITY','report:4',NULL,'::1','2026-11-09 01:03:28'),(118,1,'VIEW_REPORTER_IDENTITY','report:4',NULL,'::1','2026-11-09 01:03:28'),(119,NULL,'ASSIGN_REPORT','report:4','assigned_to:1','::1','2026-11-09 01:03:49'),(120,1,'VIEW_REPORTER_IDENTITY','report:4',NULL,'::1','2026-11-09 01:10:50'),(121,1,'VIEW_REPORTER_IDENTITY','report:4',NULL,'::1','2026-11-09 01:10:50'),(122,1,'VIEW_REPORTER_IDENTITY','report:4',NULL,'::1','2026-11-09 01:11:02'),(123,1,'VIEW_REPORTER_IDENTITY','report:4',NULL,'::1','2026-11-09 01:11:03'),(124,1,'CHANGE_STATUS','report:4','diterima → ditindaklanjuti','::1','2026-11-09 01:11:33'),(125,1,'VIEW_REPORTER_IDENTITY','report:4',NULL,'::1','2026-11-09 01:11:33'),(126,1,'ASSIGN_REPORT','report:4','assigned_to:3','::1','2026-11-09 01:11:40'),(127,1,'VIEW_REPORTER_IDENTITY','report:4',NULL,'::1','2026-11-09 01:11:40'),(128,NULL,'CREATE_CONTENT','news:3','miras','::1','2026-11-09 01:12:39'),(129,1,'LOGIN','auth',NULL,'::1','2026-11-09 05:12:08'),(130,1,'VIEW_REPORTER_IDENTITY','report:4',NULL,'::1','2026-11-09 05:12:27'),(131,1,'VIEW_REPORTER_IDENTITY','report:4',NULL,'::1','2026-11-09 05:12:27'),(132,1,'VIEW_REPORTER_IDENTITY','report:4',NULL,'::1','2026-11-09 05:19:15'),(133,1,'VIEW_REPORTER_IDENTITY','report:4',NULL,'::1','2026-11-09 05:19:15'),(134,1,'CHANGE_STATUS','report:4','ditindaklanjuti → diterima','::1','2026-11-09 05:19:21'),(135,1,'VIEW_REPORTER_IDENTITY','report:4',NULL,'::1','2026-11-09 05:19:21'),(136,1,'CHANGE_STATUS','report:4','diterima → diverifikasi','::1','2026-11-09 05:19:37'),(137,1,'VIEW_REPORTER_IDENTITY','report:4',NULL,'::1','2026-11-09 05:19:37'),(138,1,'CHANGE_STATUS','report:4','diverifikasi → ditindaklanjuti','::1','2026-11-09 05:19:52'),(139,1,'VIEW_REPORTER_IDENTITY','report:4',NULL,'::1','2026-11-09 05:19:52'),(140,2,'LOGIN','auth',NULL,'::1','2026-11-09 05:40:38'),(141,2,'DELETE_CONTENT','news:3',NULL,'::1','2026-11-09 05:40:53'),(142,2,'DELETE_USER','user:3',NULL,'::1','2026-11-09 05:59:09'),(143,2,'CREATE_USER','user:4','fathurrahman@polinela.ac.id','::1','2026-11-09 05:59:15'),(144,1,'LOGIN','auth',NULL,'::1','2026-11-09 06:17:06'),(145,4,'LOGIN','auth',NULL,'::1','2026-11-09 06:18:28'),(146,1,'LOGIN','auth',NULL,'::1','2026-11-09 06:29:57'),(147,1,'CREATE_CONTENT','news:4','apa','::1','2026-11-09 06:30:21'),(148,1,'VERIFY_CONTENT','news:4','Verifikasi Super Admin: ditolak','::1','2026-11-09 06:30:33'),(149,1,'DELETE_CONTENT','news:4',NULL,'::1','2026-11-09 06:30:42'),(150,4,'LOGIN','auth',NULL,'::1','2026-11-09 06:31:51'),(151,4,'CHANGE_STATUS','report:4','ditindaklanjuti → selesai','::1','2026-11-09 06:35:45'),(152,1,'LOGIN','auth',NULL,'::1','2026-11-09 07:01:18'),(153,1,'VIEW_REPORTER_IDENTITY','report:4',NULL,'::1','2026-11-09 07:01:23'),(154,1,'VIEW_REPORTER_IDENTITY','report:4',NULL,'::1','2026-11-09 07:01:23'),(155,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-11-09 07:01:53'),(156,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-11-09 07:01:53'),(157,4,'LOGIN','auth',NULL,'::1','2026-11-09 07:02:35'),(158,4,'LOGOUT','auth',NULL,'::1','2026-11-09 07:10:12'),(159,1,'LOGIN','auth',NULL,'::1','2026-11-09 07:10:28'),(160,1,'UPLOAD_REGULATION_DOC','doc:1','NewLms Satgas Anti Narkoba','::1','2026-11-09 08:08:12'),(161,1,'REVIEW_DOC_ACCESS','request:1','status:approved','::1','2026-11-09 08:09:31'),(162,1,'UPLOAD_REGULATION_DOC','doc:2','Struktur Organisasi Satgas Anti Narkoba Polinela','::1','2026-11-09 08:50:06'),(163,1,'UPLOAD_REGULATION_DOC','doc:3','Peraturan Akademik Politeknik Negeri Lampung','::1','2026-11-09 08:53:13'),(164,1,'DELETE_REGULATION_DOC','doc:2',NULL,'::1','2026-11-09 08:53:25'),(165,1,'UPLOAD_REGULATION_DOC','doc:4','Struktur Organisasi Satgas Anti Narkoba Politeknik Negeri Lampung','::1','2026-11-09 08:53:59'),(166,1,'VIEW_REPORTER_IDENTITY','report:4',NULL,'::1','2026-11-09 09:06:54'),(167,1,'VIEW_REPORTER_IDENTITY','report:4',NULL,'::1','2026-11-09 09:06:54'),(168,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-11-09 09:08:27'),(169,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-11-09 09:08:27'),(170,1,'ASSIGN_REPORT','report:1','assigned_to:4','::1','2026-11-09 09:10:09'),(171,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-11-09 09:10:09'),(172,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-11-09 09:10:12'),(173,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-11-09 09:10:12'),(174,4,'LOGIN','auth',NULL,'::1','2026-11-09 09:11:10'),(175,4,'ASSIGN_REPORT','report:3','assigned_to:4','::1','2026-11-09 09:19:01'),(176,1,'LOGIN','auth',NULL,'::1','2026-11-09 09:21:00'),(177,1,'CHANGE_STATUS','report:3','ditindaklanjuti → diverifikasi','::1','2026-11-09 09:21:06'),(178,4,'LOGOUT','auth',NULL,'::1','2026-11-09 09:21:31'),(179,1,'LOGIN','auth',NULL,'::1','2026-11-09 09:21:42'),(180,1,'VIEW_REPORTER_IDENTITY','report:4',NULL,'::1','2026-11-09 09:22:02'),(181,1,'VIEW_REPORTER_IDENTITY','report:4',NULL,'::1','2026-11-09 09:22:02'),(182,1,'CHANGE_STATUS','report:3','diverifikasi → selesai','::1','2026-11-09 09:22:14'),(183,1,'ASSIGN_REPORT','report:3','assigned_to:4','::1','2026-11-09 09:22:20'),(184,1,'LOGIN','auth',NULL,'::1','2026-11-09 09:23:25'),(185,1,'UPDATE_USER','user:1',NULL,'::1','2026-11-09 09:25:11'),(186,1,'UPDATE_USER','user:2',NULL,'::1','2026-11-09 09:25:23'),(187,1,'LOGIN','auth',NULL,'::1','2026-11-09 12:57:16'),(188,1,'VIEW_REPORTER_IDENTITY','report:4',NULL,'::1','2026-11-09 12:58:04'),(189,1,'VIEW_REPORTER_IDENTITY','report:4',NULL,'::1','2026-11-09 12:58:04'),(190,1,'ASSIGN_REPORT','report:4','assigned_to:4','::1','2026-11-09 12:58:14'),(191,1,'VIEW_REPORTER_IDENTITY','report:4',NULL,'::1','2026-11-09 12:58:14'),(192,1,'CHANGE_STATUS','report:4','selesai → selesai','::1','2026-11-09 12:58:16'),(193,1,'VIEW_REPORTER_IDENTITY','report:4',NULL,'::1','2026-11-09 12:58:16'),(194,1,'UPDATE_USER','user:1',NULL,'::1','2026-11-09 12:58:43'),(195,1,'UPDATE_USER','user:2',NULL,'::1','2026-11-09 12:58:54'),(196,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-11-09 13:06:23'),(197,1,'VIEW_REPORTER_IDENTITY','report:1',NULL,'::1','2026-11-09 13:06:23'),(198,1,'VIEW_REPORTER_IDENTITY','report:4',NULL,'::1','2026-11-09 13:06:40'),(199,1,'VIEW_REPORTER_IDENTITY','report:4',NULL,'::1','2026-11-09 13:06:40');
/*!40000 ALTER TABLE `audit_logs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `categories`
--

DROP TABLE IF EXISTS `categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `categories` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nama` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tipe` enum('laporan','edukasi','berita','agenda') COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `categories`
--

LOCK TABLES `categories` WRITE;
/*!40000 ALTER TABLE `categories` DISABLE KEYS */;
INSERT INTO `categories` VALUES (1,'Penyalahgunaan/Konsumsi di Kampus','laporan','2026-10-04 03:27:29'),(2,'Dugaan Peredaran','laporan','2026-10-04 03:27:29'),(3,'Kepemilikan Barang Terlarang','laporan','2026-10-04 03:27:29'),(4,'Lainnya','laporan','2026-10-04 03:27:29'),(5,'Jenis Narkotika','edukasi','2026-10-04 03:27:29'),(6,'Pencegahan Dini','edukasi','2026-10-04 03:27:29'),(7,'Regulasi & Hukum','edukasi','2026-10-04 03:27:29'),(8,'Berita Umum','berita','2026-10-04 03:27:29'),(9,'Workshop','agenda','2026-10-04 03:27:29'),(10,'Seminar','agenda','2026-10-04 03:27:29'),(11,'Kampanye','agenda','2026-10-04 03:27:29');
/*!40000 ALTER TABLE `categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `document_access_requests`
--

DROP TABLE IF EXISTS `document_access_requests`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `document_access_requests` (
  `id` int NOT NULL AUTO_INCREMENT,
  `document_id` int NOT NULL,
  `token` varchar(64) NOT NULL,
  `nama` varchar(150) NOT NULL,
  `identitas` varchar(50) NOT NULL,
  `email` varchar(150) NOT NULL,
  `alasan` text,
  `status` enum('pending','approved','rejected') DEFAULT 'pending',
  `admin_note` text,
  `reviewed_by` int DEFAULT NULL,
  `reviewed_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `token` (`token`),
  KEY `document_id` (`document_id`),
  KEY `reviewed_by` (`reviewed_by`),
  CONSTRAINT `document_access_requests_ibfk_1` FOREIGN KEY (`document_id`) REFERENCES `regulation_documents` (`id`) ON DELETE CASCADE,
  CONSTRAINT `document_access_requests_ibfk_2` FOREIGN KEY (`reviewed_by`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `document_access_requests`
--

LOCK TABLES `document_access_requests` WRITE;
/*!40000 ALTER TABLE `document_access_requests` DISABLE KEYS */;
INSERT INTO `document_access_requests` VALUES (1,1,'cdff7f0307404cc4bedd3ccbbf4aedea5bf44b08d20bcfec','devnis','24781069','devnisarga231@gmail.com','buat pm','approved',NULL,1,'2026-11-09 08:09:30','2026-11-09 08:08:39');
/*!40000 ALTER TABLE `document_access_requests` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `education_articles`
--

DROP TABLE IF EXISTS `education_articles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `education_articles` (
  `id` int NOT NULL AUTO_INCREMENT,
  `judul` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `isi` text COLLATE utf8mb4_unicode_ci,
  `gambar` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `category_id` int DEFAULT NULL,
  `status` enum('draft','terbit') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'draft',
  `author_id` int DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `slug` (`slug`),
  KEY `category_id` (`category_id`),
  KEY `author_id` (`author_id`),
  CONSTRAINT `education_articles_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE SET NULL,
  CONSTRAINT `education_articles_ibfk_2` FOREIGN KEY (`author_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `education_articles`
--

LOCK TABLES `education_articles` WRITE;
/*!40000 ALTER TABLE `education_articles` DISABLE KEYS */;
INSERT INTO `education_articles` VALUES (1,'Mengenal Jenis-Jenis Narkotika dan Bahayanya','mengenal-jenis-narkotika','<h2>Apa Itu Narkotika?</h2><p>Narkotika adalah zat atau obat yang berasal dari tanaman atau bukan tanaman, baik sintetis maupun semi sintetis yang dapat menyebabkan penurunan kesadaran.</p><h3>Golongan I</h3><p>Contoh: Ganja, Sabu (Metamfetamin), Kokain, Heroin.</p><h3>Golongan II & III</h3><p>Contoh: Morfin, Kodein.</p>',NULL,5,'terbit',1,'2026-10-04 03:27:29','2026-10-04 03:27:29'),(2,'Pencegahan Dini: Lindungi Diri dari Bahaya Narkoba','pencegahan-dini-narkoba','<h2>Langkah Pencegahan di Kampus</h2><ul><li>Kenali pergaulan yang sehat</li><li>Kembangkan aktivitas organisasi yang positif</li><li>Segera laporkan jika melihat indikasi peredaran</li></ul>',NULL,6,'terbit',1,'2026-10-04 03:27:29','2026-10-04 03:27:29'),(3,'Regulasi dan Hukum Terkait Narkotika di Indonesia','regulasi-hukum-narkotika','<h2>UU No. 35 Tahun 2009</h2><p>Penyalahgunaan narkoba diancam hukuman pidana minimal 4 tahun, sedangkan pengedar diancam minimal 5 tahun hingga hukuman mati.</p>',NULL,7,'terbit',1,'2026-10-04 03:27:29','2026-10-04 03:27:29');
/*!40000 ALTER TABLE `education_articles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `news`
--

DROP TABLE IF EXISTS `news`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `news` (
  `id` int NOT NULL AUTO_INCREMENT,
  `judul` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `isi` text COLLATE utf8mb4_unicode_ci,
  `gambar` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `category_id` int DEFAULT NULL,
  `status` enum('draft','menunggu_verifikasi','terbit','ditolak') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'draft',
  `tanggal` date DEFAULT NULL,
  `author_id` int DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `slug` (`slug`),
  KEY `category_id` (`category_id`),
  KEY `author_id` (`author_id`),
  CONSTRAINT `news_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE SET NULL,
  CONSTRAINT `news_ibfk_2` FOREIGN KEY (`author_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `news`
--

LOCK TABLES `news` WRITE;
/*!40000 ALTER TABLE `news` DISABLE KEYS */;
INSERT INTO `news` VALUES (1,'Satgas Anti Narkoba Polinela Resmi Dibentuk Bersama BNN Lampung','satgas-resmi-dibentuk','<p>Politeknik Negeri Lampung bersama BNN Provinsi Lampung meresmikan pembentukan satuan tugas penanganan dan pencegahan narkoba di kampus.</p>','0d8c7b54825dccee4f3f618bbafc6c41.jpg',NULL,'terbit','2025-07-12',1,'2026-10-04 03:27:29','2026-10-26 14:22:54'),(2,'Sosialisasi Bahaya Narkoba Bersama Mahasiswa Baru','sosialisasi-bnn-lampung','<p>Kegiatan sosialisasi bahaya narkoba kepada Mahasiswa Baru Tahun 2026 Politeknik Negeri Lampung</p>','8ce6e42ce7da677cc43333ba3dc10161.jpeg',NULL,'terbit','2026-08-30',1,'2026-10-04 03:27:29','2026-10-26 14:22:44');
/*!40000 ALTER TABLE `news` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `regulation_documents`
--

DROP TABLE IF EXISTS `regulation_documents`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `regulation_documents` (
  `id` int NOT NULL AUTO_INCREMENT,
  `judul` varchar(255) NOT NULL,
  `nomor_dokumen` varchar(100) DEFAULT NULL,
  `kategori` varchar(100) DEFAULT 'Regulasi Kampus',
  `deskripsi` text,
  `file_path` varchar(255) NOT NULL,
  `file_size` int DEFAULT NULL,
  `author_id` int DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `author_id` (`author_id`),
  CONSTRAINT `regulation_documents_ibfk_1` FOREIGN KEY (`author_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `regulation_documents`
--

LOCK TABLES `regulation_documents` WRITE;
/*!40000 ALTER TABLE `regulation_documents` DISABLE KEYS */;
INSERT INTO `regulation_documents` VALUES (1,'NewLms Satgas Anti Narkoba',NULL,'Panduan Modul Daring',NULL,'DOK-REGULASI-1794211692008-NewLMS_Satgas_Anti_Narkoba__1_.pptx',7971196,1,'2026-11-09 08:08:12','2026-11-09 08:08:12'),(3,'Peraturan Akademik Politeknik Negeri Lampung',NULL,'Peraturan Kampus',NULL,'DOK-REGULASI-1794214393141-Peraturan_Direktur_Nomor_5_Tahun_2025_Tentang_Peraturan_Akademik__Kedisiplinan__dan_Kemahasiswaan__1_.pdf',471690,1,'2026-11-09 08:53:13','2026-11-09 08:53:13'),(4,'Struktur Organisasi Satgas Anti Narkoba Politeknik Negeri Lampung',NULL,'Standar Operasional (SOP)',NULL,'DOK-REGULASI-1794214439815-SURAT_SATGAS_ANTI_NARKOBA___2_.docx',3996417,1,'2026-11-09 08:53:59','2026-11-09 08:53:59');
/*!40000 ALTER TABLE `regulation_documents` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `report_attachments`
--

DROP TABLE IF EXISTS `report_attachments`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `report_attachments` (
  `id` int NOT NULL AUTO_INCREMENT,
  `report_id` int NOT NULL,
  `file_path` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `original_name` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mime` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `size` int DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `report_id` (`report_id`),
  CONSTRAINT `report_attachments_ibfk_1` FOREIGN KEY (`report_id`) REFERENCES `reports` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `report_attachments`
--

LOCK TABLES `report_attachments` WRITE;
/*!40000 ALTER TABLE `report_attachments` DISABLE KEYS */;
INSERT INTO `report_attachments` VALUES (1,1,'558d1b7f070cf0589ba9ba6e5dd91e1a.jpeg','WhatsApp Image 2026-10-04 at 17.20.45.jpeg','image/jpeg',36109,'2026-10-04 14:24:28');
/*!40000 ALTER TABLE `report_attachments` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `report_external_info`
--

DROP TABLE IF EXISTS `report_external_info`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `report_external_info` (
  `id` int NOT NULL AUTO_INCREMENT,
  `report_id` int NOT NULL,
  `instansi` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `nama_petugas` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `kontak` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `no_referensi` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `report_id` (`report_id`),
  CONSTRAINT `report_external_info_ibfk_1` FOREIGN KEY (`report_id`) REFERENCES `reports` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `report_external_info`
--

LOCK TABLES `report_external_info` WRITE;
/*!40000 ALTER TABLE `report_external_info` DISABLE KEYS */;
INSERT INTO `report_external_info` VALUES (1,3,'eeeeeeee','xxxxxxxx','ccccccc','cccccccc','2026-10-27 11:20:32');
/*!40000 ALTER TABLE `report_external_info` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `report_messages`
--

DROP TABLE IF EXISTS `report_messages`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `report_messages` (
  `id` int NOT NULL AUTO_INCREMENT,
  `report_id` int NOT NULL,
  `sender` enum('satgas','pelapor') COLLATE utf8mb4_unicode_ci NOT NULL,
  `message` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `report_id` (`report_id`),
  CONSTRAINT `report_messages_ibfk_1` FOREIGN KEY (`report_id`) REFERENCES `reports` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `report_messages`
--

LOCK TABLES `report_messages` WRITE;
/*!40000 ALTER TABLE `report_messages` DISABLE KEYS */;
/*!40000 ALTER TABLE `report_messages` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `report_reporters`
--

DROP TABLE IF EXISTS `report_reporters`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `report_reporters` (
  `id` int NOT NULL AUTO_INCREMENT,
  `report_id` int NOT NULL,
  `nama_encrypted` text COLLATE utf8mb4_unicode_ci,
  `nim_nip_encrypted` text COLLATE utf8mb4_unicode_ci,
  `telepon_encrypted` text COLLATE utf8mb4_unicode_ci,
  `email_encrypted` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `report_id` (`report_id`),
  CONSTRAINT `report_reporters_ibfk_1` FOREIGN KEY (`report_id`) REFERENCES `reports` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `report_reporters`
--

LOCK TABLES `report_reporters` WRITE;
/*!40000 ALTER TABLE `report_reporters` DISABLE KEYS */;
INSERT INTO `report_reporters` VALUES (1,1,'37b4193abab9e0c2e6cf13d5f1ec39b8:1ce5c99fcd64e25af2ad62851ed74dfc:7bed59403cbcac50fcf40fb28012e265e694d38426c4a3741a1c','7dd3a2752e63792ac6ee4e87b337f0fd:6cfa4b2b294e4ce52c984c12859d8f52:a34e47f399ff2b','58c5d92d27ec535f3cae1178a1a45207:9fd79d6324fe7cfdee41cdbcb2f9c6f0:f0a59e327e42a3','41dcb045d5622350f83b44f5d07b595e:d4508b7aa297b54a7def1a2750181469:ea5704e47709aa021723cf56d750804a73e19f33a60374','2026-10-04 14:24:28'),(2,2,'3d3c925691c9cba660de264ebe17e04b:fea0362308de4a80e2cb8f6fdd48a9eb:6f8e315d809efaef52797ffd','87b885918564586572263e9afe7765f9:2136619729a4191037b16e83711927ed:b182280bfd90584a2f','3ec82bdaa086e0d1dea87787277ba301:1589abcfc38a7688c7db3138c2b2bc93:02ddd2720891a662f214','6cd2118423442917a41d9c8a293d7143:cc48b26ff8f61497052d8f982c670c53:82dc4920cce0bfbe0c21c2e4','2026-10-27 11:18:33'),(3,4,'44c55b270a7ecc65903f1a6b25d2b9ba:3d9a0c3e0422b7eac78aab5674221623:9ef579a72c','6ca29f8a1ff7f201ac11a064558e9e21:7d4125159c8bf346040d55a6391501d9:a6cd6d87d0','31198ab0ccb3562d8782191ccde32caa:7108ecee17ffec10871593f91629f570:f8daf4286b090c','0bbdd996d6b8c66c294f8e70bb5b83f2:82393921ed1e6d12d3613c098542deb2:548f1413028a362a55660279ab1a0c','2026-11-09 00:30:42');
/*!40000 ALTER TABLE `report_reporters` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `report_status_logs`
--

DROP TABLE IF EXISTS `report_status_logs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `report_status_logs` (
  `id` int NOT NULL AUTO_INCREMENT,
  `report_id` int NOT NULL,
  `from_status` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `to_status` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `public_note` text COLLATE utf8mb4_unicode_ci,
  `internal_note` text COLLATE utf8mb4_unicode_ci,
  `changed_by` int DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `report_id` (`report_id`),
  KEY `changed_by` (`changed_by`),
  CONSTRAINT `report_status_logs_ibfk_1` FOREIGN KEY (`report_id`) REFERENCES `reports` (`id`) ON DELETE CASCADE,
  CONSTRAINT `report_status_logs_ibfk_2` FOREIGN KEY (`changed_by`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=24 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `report_status_logs`
--

LOCK TABLES `report_status_logs` WRITE;
/*!40000 ALTER TABLE `report_status_logs` DISABLE KEYS */;
INSERT INTO `report_status_logs` VALUES (1,1,NULL,'diterima','Laporan berhasil diterima.',NULL,NULL,'2026-10-04 14:24:28'),(2,1,'diterima','diverifikasi',NULL,NULL,1,'2026-10-04 14:32:13'),(3,1,'diverifikasi','selesai',NULL,NULL,1,'2026-10-06 07:28:32'),(4,1,'selesai','diverifikasi',NULL,NULL,1,'2026-10-26 02:56:51'),(5,1,'diverifikasi','selesai',NULL,NULL,1,'2026-10-27 11:13:15'),(6,1,'selesai','selesai',NULL,NULL,1,'2026-10-27 11:16:34'),(7,2,NULL,'diterima','Laporan berhasil diterima.',NULL,NULL,'2026-10-27 11:18:33'),(8,3,NULL,'diterima','Laporan eksternal berhasil diterima.',NULL,NULL,'2026-10-27 11:20:32'),(9,3,'diterima','ditolak',NULL,NULL,1,'2026-10-27 11:21:23'),(10,3,'ditolak','ditolak',NULL,NULL,1,'2026-10-28 02:45:00'),(11,3,'ditolak','ditindaklanjuti',NULL,NULL,1,'2026-10-28 02:45:18'),(12,3,'ditindaklanjuti','ditindaklanjuti',NULL,NULL,1,'2026-10-28 02:45:19'),(13,1,'selesai','selesai','sudah selesai kami tangani',NULL,1,'2026-10-28 02:47:10'),(14,3,'ditindaklanjuti','ditindaklanjuti',NULL,NULL,1,'2026-11-02 07:31:23'),(15,4,NULL,'diterima','Laporan berhasil diterima.',NULL,NULL,'2026-11-09 00:30:42'),(16,4,'diterima','ditindaklanjuti',NULL,'bawa bukti dam surat ',1,'2026-11-09 01:11:33'),(17,4,'ditindaklanjuti','diterima',NULL,NULL,1,'2026-11-09 05:19:21'),(18,4,'diterima','diverifikasi',NULL,NULL,1,'2026-11-09 05:19:37'),(19,4,'diverifikasi','ditindaklanjuti',NULL,NULL,1,'2026-11-09 05:19:52'),(20,4,'ditindaklanjuti','selesai',NULL,NULL,4,'2026-11-09 06:35:45'),(21,3,'ditindaklanjuti','diverifikasi','test','test',1,'2026-11-09 09:21:06'),(22,3,'diverifikasi','selesai',NULL,NULL,1,'2026-11-09 09:22:14'),(23,4,'selesai','selesai',NULL,NULL,1,'2026-11-09 12:58:16');
/*!40000 ALTER TABLE `report_status_logs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `reports`
--

DROP TABLE IF EXISTS `reports`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `reports` (
  `id` int NOT NULL AUTO_INCREMENT,
  `tracking_code_hash` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `source` enum('internal','eksternal') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'internal',
  `mode` enum('anonim','teridentifikasi') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'anonim',
  `category_id` int DEFAULT NULL,
  `location` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `incident_date` date DEFAULT NULL,
  `incident_time` time DEFAULT NULL,
  `description` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `involved_parties` text COLLATE utf8mb4_unicode_ci,
  `extra_info` text COLLATE utf8mb4_unicode_ci,
  `urgency` enum('rendah','sedang','tinggi') COLLATE utf8mb4_unicode_ci DEFAULT 'sedang',
  `status` enum('diterima','diverifikasi','ditindaklanjuti','selesai','ditolak') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'diterima',
  `assigned_to` int DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `tracking_code_hash` (`tracking_code_hash`),
  KEY `category_id` (`category_id`),
  KEY `assigned_to` (`assigned_to`),
  CONSTRAINT `reports_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE SET NULL,
  CONSTRAINT `reports_ibfk_2` FOREIGN KEY (`assigned_to`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `reports`
--

LOCK TABLES `reports` WRITE;
/*!40000 ALTER TABLE `reports` DISABLE KEYS */;
INSERT INTO `reports` VALUES (1,'13a5636b7ee4625ced12299187175511b43237728ffe2ac0a5ce20a00e0e3d9f','internal','teridentifikasi',1,'gg senen','2026-10-02',NULL,'figubjbkljohihndssdfghjuuyhhihihihihug','yuda',NULL,'tinggi','selesai',4,'2026-10-04 14:24:28','2026-11-09 09:10:09'),(2,'014ab5052aa427f20ae4d0e168b1508f4dc43e6067ab49eb0c55a9863e753bb4','internal','teridentifikasi',1,'jdddddddddddddddddd','2222-02-22','22:02:00','tes  make beli di situ nah iya terus iya terus iya','ffffffffffffffffff',NULL,'sedang','diterima',NULL,'2026-10-27 11:18:33','2026-10-27 11:18:33'),(3,'13b3d94b4fa89fe4c90766e4f736cb8fef9d43a6b7d13f4c5dde7fd692e64b2f','eksternal','teridentifikasi',2,'33333333333','0003-03-03',NULL,'eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee','333333',NULL,'tinggi','selesai',4,'2026-10-27 11:20:32','2026-11-09 09:22:20'),(4,'82b975f81a4e55e3977742a2322d1e5bc28788021b4ae2bdc4c6f17fe34697db','internal','teridentifikasi',1,'sekret seni','2026-11-09','09:30:00','kayakknya mahasiswa sudah lulus','malam hari , rambut prang',NULL,'sedang','selesai',4,'2026-11-09 00:30:42','2026-11-09 12:58:14');
/*!40000 ALTER TABLE `reports` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user_terminations`
--

DROP TABLE IF EXISTS `user_terminations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user_terminations` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int DEFAULT NULL,
  `nama_user` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email_user` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role_user` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nomor_surat` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tanggal_surat` date NOT NULL,
  `alasan` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `file_surat` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `original_file_name` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `diberhentikan_oleh` int DEFAULT NULL,
  `diberhentikan_oleh_nama` varchar(150) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `diberhentikan_oleh` (`diberhentikan_oleh`),
  CONSTRAINT `user_terminations_ibfk_1` FOREIGN KEY (`diberhentikan_oleh`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user_terminations`
--

LOCK TABLES `user_terminations` WRITE;
/*!40000 ALTER TABLE `user_terminations` DISABLE KEYS */;
/*!40000 ALTER TABLE `user_terminations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nama` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password_hash` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` enum('super_admin','admin','anggota') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'anggota',
  `aktif` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'Ketua Satgas','admin@satgas.polinela.ac.id','$2a$12$zo/fRieLm1dqv4z9YV2jHuJfuzwivbebau5JyPGkfHP7Mmv1sWp0u','super_admin',1,'2026-10-04 03:27:29','2026-11-09 12:58:43'),(2,'Anggota1','anggota1@satgas.polinela.ac.id','$2a$12$lOGAhi5YzI8U4pGa2gePAec/feSVyIVb5Bdp.y5uH4SWycA3AFawC','admin',1,'2026-10-04 03:27:29','2026-11-09 12:58:54'),(4,'fathurrahman K I, S.kom., Mm.T.I','fathurrahman@polinela.ac.id','$2a$12$fwmgEjO6fpxXMidOBANjN.2bZNol9psDbfc0K5bOx.AbHKGmGibZm','anggota',1,'2026-11-09 05:59:15','2026-11-09 05:59:15');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-11-09 20:20:14
