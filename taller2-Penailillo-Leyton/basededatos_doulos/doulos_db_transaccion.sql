-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: doulos_db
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
-- Table structure for table `transaccion`
--

DROP TABLE IF EXISTS `transaccion`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `transaccion` (
  `id_transaccion` int NOT NULL AUTO_INCREMENT,
  `Trabajadorlid` int NOT NULL,
  `Usuarioid` int NOT NULL,
  `Fecha` date NOT NULL,
  `semestre` int NOT NULL,
  `precio_total` int NOT NULL,
  `Copia_libroid` int NOT NULL,
  `es_venta` tinyint(1) NOT NULL,
  `es_prestamo` tinyint(1) NOT NULL,
  PRIMARY KEY (`id_transaccion`),
  KEY `FKTransacció838335` (`Copia_libroid`),
  KEY `FKTransacció328703` (`Usuarioid`),
  KEY `FKTransacció158880` (`Trabajadorlid`),
  CONSTRAINT `FKTransacció158880` FOREIGN KEY (`Trabajadorlid`) REFERENCES `trabajadorl` (`id`),
  CONSTRAINT `FKTransacció328703` FOREIGN KEY (`Usuarioid`) REFERENCES `usuario` (`id`),
  CONSTRAINT `FKTransacció838335` FOREIGN KEY (`Copia_libroid`) REFERENCES `copia_libro` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `transaccion`
--

LOCK TABLES `transaccion` WRITE;
/*!40000 ALTER TABLE `transaccion` DISABLE KEYS */;
INSERT INTO `transaccion` VALUES (1,1,1,'2026-03-10',1,20111,4,1,0),(2,1,3,'2026-03-12',1,20111,8,1,0),(3,2,1,'2026-04-05',1,16660,6,1,0),(4,1,3,'2025-09-15',2,0,9,0,1),(5,2,1,'2025-10-20',2,0,11,0,1),(6,1,1,'2026-06-07',1,14875,13,1,0);
/*!40000 ALTER TABLE `transaccion` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-06-07 22:02:26
