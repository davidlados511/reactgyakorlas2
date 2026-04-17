-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Gép: 127.0.0.1:3307
-- Létrehozás ideje: 2026. Ápr 17. 13:09
-- Kiszolgáló verziója: 10.4.28-MariaDB
-- PHP verzió: 8.2.4

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Adatbázis: `diaknyilvantartas`
--

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `diakok`
--

CREATE TABLE `diakok` (
  `id` int(255) NOT NULL,
  `nev` varchar(255) NOT NULL,
  `szuletesi_ev` varchar(20) NOT NULL,
  `osztaly` varchar(20) NOT NULL,
  `telepules` varchar(255) NOT NULL,
  `kep` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- A tábla adatainak kiíratása `diakok`
--

INSERT INTO `diakok` (`id`, `nev`, `szuletesi_ev`, `osztaly`, `telepules`, `kep`) VALUES
(4, 'Nagy Dóra', '2008', '10.B', 'Pécs', 'dora.jpg'),
(5, 'Horváth Márk', '2007', '9B', 'Győr', 'mark.jpg'),
(6, 'Varga Luca', '2009', '9B', 'Miskolc', 'luca.jpg'),
(7, 'Kiss Zoltán', '2008', '10.C', 'Kecskemét', 'zoltan.jpg'),
(8, 'Molnár Eszter', '2007', '11.C', 'Nyíregyháza', 'eszter.jpg'),
(9, 'Balogh Péter', '2009', '9.B', 'Szombathely', 'peter.jpg'),
(10, 'Farkas Réka', '2008', '10.A', 'Eger', 'reka.jpg'),
(11, 'Lados Dávid', '2006', '10B', 'Budapest', 'david.png'),
(15, 'Hugo Andzseló', '2015', '9B', 'Miskolc', 'boss.png');

--
-- Indexek a kiírt táblákhoz
--

--
-- A tábla indexei `diakok`
--
ALTER TABLE `diakok`
  ADD PRIMARY KEY (`id`);

--
-- A kiírt táblák AUTO_INCREMENT értéke
--

--
-- AUTO_INCREMENT a táblához `diakok`
--
ALTER TABLE `diakok`
  MODIFY `id` int(255) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
