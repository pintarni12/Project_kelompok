-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jan 13, 2026 at 02:44 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `pengaduan_mahasiswa`
--

-- --------------------------------------------------------

--
-- Table structure for table `admin`
--

CREATE TABLE `admin` (
  `id` int(11) NOT NULL,
  `nama` varchar(100) DEFAULT NULL,
  `username` varchar(50) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `mahasiswa`
--

CREATE TABLE `mahasiswa` (
  `id` int(11) NOT NULL,
  `nama` varchar(100) DEFAULT NULL,
  `nim` varchar(50) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `mahasiswa`
--

INSERT INTO `mahasiswa` (`id`, `nama`, `nim`, `email`) VALUES
(1, 'Valeyza Alessia', NULL, 'valeyzaalessia@gmail.com'),
(3, 'vale', NULL, 'vale@gmail.com'),
(4, 'valeyza alessia', NULL, 'valeyzaalessia@gmail.com'),
(5, 'paulina panggabean', NULL, 'pulinapanggabean@gmail.com'),
(8, 'palentinus', NULL, 'palentinus@gmail.com'),
(11, 'vale', NULL, 'vale@gmail.com'),
(12, 'vale12', NULL, 'vale12@gmail.com'),
(13, 'lina', NULL, 'lina2@gmail.com'),
(14, 'ibnu ', NULL, 'ibnu@gmail.com');

-- --------------------------------------------------------

--
-- Table structure for table `pengaduan`
--

CREATE TABLE `pengaduan` (
  `id` int(11) NOT NULL,
  `mahasiswa_id` int(11) NOT NULL,
  `tanggal` datetime DEFAULT NULL,
  `tempat` varchar(255) DEFAULT NULL,
  `kategori` varchar(50) DEFAULT NULL,
  `tingkat` varchar(20) DEFAULT NULL,
  `ruang` varchar(50) DEFAULT NULL,
  `penyebab` varchar(255) DEFAULT NULL,
  `efek` varchar(255) DEFAULT NULL,
  `deskripsi` text DEFAULT NULL,
  `file` varchar(255) DEFAULT NULL,
  `status` varchar(20) DEFAULT 'menunggu'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `pengaduan`
--

INSERT INTO `pengaduan` (`id`, `mahasiswa_id`, `tanggal`, `tempat`, `kategori`, `tingkat`, `ruang`, `penyebab`, `efek`, `deskripsi`, `file`, `status`) VALUES
(13, 8, '2026-01-11 00:00:00', 'gedung b', 'kebersihan', 'rendah', 'b 456', 'hfdrsghjn', 'kurang', 'bjgjg', '1768137536172_WhatsApp Image 2025-12-04 at 9.32.41 AM.jpeg', 'menunggu'),
(14, 8, '2026-01-11 00:00:00', 'Lantai 5', 'fasilitas', 'sedang', 'B 205', 'Kemungkinan kurangnya perbaikan atau ketelitian', 'Pembelajaran terganggu', 'Infocus cahaya nya buram lalu banyak meja kursi yg patah', '1768138466453_OIP.jpg', 'menunggu'),
(15, 8, '2026-01-12 00:00:00', 'Lantai 2', 'kebersihan', 'rendah', 'B 234', '', 'kurang bersih', 'banyak sampah di laci', '1768201495087_OIP.jpg', 'selesai'),
(16, 12, '2026-01-12 00:00:00', 'Lantai 2', 'keamanan', 'rendah', 'A 123', 'kurang nyaman', 'kurang nyaman', 'kurang nyaman', '1768205651620_download.jpg', 'menunggu'),
(17, 3, '2029-01-02 00:00:00', 'Gedung A Lantai 5', 'kebersihan', 'rendah', 'B 505', '', '', 'sampah', '', 'selesai'),
(18, 3, '0090-07-07 00:00:00', 'Gedung A Lantai 5', 'kebersihan', 'rendah', 'B 505', '', '', 'sampah', '1768211056982_Screenshot (1).png', 'selesai'),
(19, 3, '2026-01-12 00:00:00', 'jgutu', 'kebersihan', 'rendah', 'juj', '', '', 'nvhvhj', '1768213163007_Screenshot (12).png', 'menunggu'),
(20, 3, '2026-01-12 00:00:00', 'Lantai5', 'keamanan', 'tinggi', 'B502', 'lagi g mood', '', 'KDRT', '1768214623011_Screenshot (7).png', 'menunggu'),
(21, 3, '2026-01-12 00:00:00', 'Lantai 5', 'fasilitas', 'rendah', 'B 502', 'sering di injak', 'kerusakan meja ', 'meja rusak', '1768216364165_Screenshot (3).png', 'menunggu'),
(22, 13, '2026-01-02 00:00:00', 'Lantai 2', 'kebersihan', 'rendah', 'A 345', '', 'sampah', 'banyak sampah', '1768217389606_Screenshot (12).png', 'menunggu'),
(23, 3, '2026-01-07 00:00:00', 'a203', 'kebersihan', 'rendah', 'b502', 'buang sampah sembarangan', 'kotor', 'sampah', '1768218529968_Screenshot (10).png', 'selesai'),
(24, 3, '2026-01-12 00:00:00', 'Lantai 5', 'kebersihan', 'rendah', 'B 502', '', 'bau', 'banyak sampah di laci', 'Current Year: 2026_OIP.jpg', 'menunggu'),
(25, 14, '2026-01-11 00:00:00', 'lantai 5', 'keamanan', 'tinggi', 'b 502', '', 'ga aman ', 'tiba tiba 123', 'Current Year: 2026_download.jpg', 'menunggu');

-- --------------------------------------------------------

--
-- Table structure for table `tanggapan`
--

CREATE TABLE `tanggapan` (
  `id` int(11) NOT NULL,
  `pengaduan_id` int(11) DEFAULT NULL,
  `unit_id` int(11) DEFAULT NULL,
  `tanggapan` text DEFAULT NULL,
  `tanggal` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `unit_kampus`
--

CREATE TABLE `unit_kampus` (
  `id` int(11) NOT NULL,
  `nama_unit` varchar(100) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `nama` varchar(100) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `role` enum('mahasiswa','admin','unit') NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `nama`, `email`, `password`, `role`) VALUES
(1, 'Valeyza Alessia', 'valeyzaalessia@gmail.com', '$2b$10$Y.ingIWJzbYA0ctFaUh1h.XcEpLF8I0GC02FnjQbkSkLxEX2yt5te', 'mahasiswa'),
(2, 'Putra Jaya', 'putrjaya@gmail.com', '$2b$10$nu.qIEtptCRIo1loqBvDS.95ckb4lg23th9VZN3uo.J/8APCrKajO', 'admin'),
(3, 'vale', 'vale@gmail.com', '$2b$10$Zn4EZA0UxTg/yjdzryXhPe9AasAhsEswMDPEj1wJHd3p.Hz4EjaOG', 'mahasiswa'),
(4, 'valeyza alessia', 'valeyzaalessia@gmail.com', '$2b$10$/53qijr3RZL7lBypav2InusLtIPihUPpCflGdlDLRBBanecvoHVNe', 'mahasiswa'),
(5, 'paulina panggabean', 'pulinapanggabean@gmail.com', '$2b$10$S7uaSU6tgo3Z.Snb5JBZOuqBCZzcfVzYffE3ZKJuJ6dhLDxTbOKIi', 'mahasiswa'),
(6, 'lina', 'lna@gmail.com', '$2b$10$mL1ZzgjF3xq2JQDYku1Hqua19o5ZIwWhZ.1rNAPy7TILkLKSlO5Jm', 'admin'),
(8, 'palentinus', 'palentinus@gmail.com', '$2b$10$h/dLkv4KA8J1pf57/NbyyOnWFmted4IOZcAeKu7b7nHLQ2Q1tR.p6', 'mahasiswa'),
(10, 'eddymart1', 'eddymart1@gmai.com', '$2b$10$yLWOaYzSJ05jFsRPLYyDPuLZESBOFIHLk2fhPmfXXSrsBc7Zp6q02', 'admin'),
(11, 'vale', 'vale@gmail.com', '$2b$10$auy1N5RZJSKsCFRZkWPd5..st7/lcrb0LBGTic.m/dP6JlHX9.CA2', 'mahasiswa'),
(12, 'vale12', 'vale12@gmail.com', '$2b$10$RGxC1iAYebeEJdMUZ.emsOX9gxUduxpX67xZ5dxqsM34QjKY92U0C', 'mahasiswa'),
(13, 'lina', 'lina2@gmail.com', '$2b$10$ikkM0Qjg81MuxJkwUCYnOebkR10vcddVf79npC4.NApO/L1HXboCC', 'mahasiswa'),
(14, 'ibnu ', 'ibnu@gmail.com', '$2b$10$A.AG54xZeluANECiagbmnutHTaftaTeYFGBLCZo3ONPqdhwgYlRpC', 'mahasiswa');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `admin`
--
ALTER TABLE `admin`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `mahasiswa`
--
ALTER TABLE `mahasiswa`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pengaduan`
--
ALTER TABLE `pengaduan`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_pengaduan_mahasiswa` (`mahasiswa_id`);

--
-- Indexes for table `tanggapan`
--
ALTER TABLE `tanggapan`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pengaduan_id` (`pengaduan_id`),
  ADD KEY `unit_id` (`unit_id`);

--
-- Indexes for table `unit_kampus`
--
ALTER TABLE `unit_kampus`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `admin`
--
ALTER TABLE `admin`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `pengaduan`
--
ALTER TABLE `pengaduan`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=26;

--
-- AUTO_INCREMENT for table `tanggapan`
--
ALTER TABLE `tanggapan`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `unit_kampus`
--
ALTER TABLE `unit_kampus`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `mahasiswa`
--
ALTER TABLE `mahasiswa`
  ADD CONSTRAINT `fk_mahasiswa_user` FOREIGN KEY (`id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `pengaduan`
--
ALTER TABLE `pengaduan`
  ADD CONSTRAINT `fk_pengaduan_mahasiswa` FOREIGN KEY (`mahasiswa_id`) REFERENCES `mahasiswa` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `tanggapan`
--
ALTER TABLE `tanggapan`
  ADD CONSTRAINT `tanggapan_ibfk_1` FOREIGN KEY (`pengaduan_id`) REFERENCES `pengaduan` (`id`),
  ADD CONSTRAINT `tanggapan_ibfk_2` FOREIGN KEY (`unit_id`) REFERENCES `unit_kampus` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
