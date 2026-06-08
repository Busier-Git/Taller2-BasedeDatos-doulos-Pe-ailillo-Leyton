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
-- Table structure for table `libro`
--

DROP TABLE IF EXISTS `libro`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `libro` (
  `id` int NOT NULL AUTO_INCREMENT,
  `Nombre` varchar(120) NOT NULL,
  `Genero` varchar(120) NOT NULL,
  `Autor` varchar(120) NOT NULL,
  `fecha_recepcion` date NOT NULL,
  `cantidad_copias` int DEFAULT NULL,
  `edad_sugerida` varchar(120) NOT NULL,
  `editorial` varchar(120) NOT NULL,
  `precio` int NOT NULL,
  `estado` tinyint(1) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `libro`
--

LOCK TABLES `libro` WRITE;
/*!40000 ALTER TABLE `libro` DISABLE KEYS */;
INSERT INTO `libro` VALUES (1,'Cien años de soledad','Realismo Mágico','Gabriel García Márquez','2026-06-01',3,'14','Sudamericana',12500,1),(2,'Don Quijote de la Mancha','Novela','Miguel de Cervantes','2026-06-01',2,'14','Castalia',15000,1),(3,'El Hobbit','Ficción','J.R.R. Tolkien','2026-06-03',4,'11','George Allen & Unwin',16900,1),(4,'Fundación','Ficción','Isaac Asimov','2026-02-10',3,'12','Gnome Press',14000,1),(5,'Dune','Ficción','Frank Herbert','2026-01-15',2,'14','Chilton Books',18000,1),(6,'Tres en una barca','Comedia','Jerome K. Jerome','2025-08-12',3,'12','J. W. Arrowsmith',9000,1),(7,'El diario de un tonto','Comedia','George Grossmith','2025-09-01',2,'12','Bristol',8500,1),(8,'La conjura de los necios','Comedia','John Kennedy Toole','2025-07-20',2,'15','LSU Press',11000,1),(9,'Drácula','Terror','Bram Stoker','2026-06-05',0,'15','Archibald Constable & Co.',13500,1);
/*!40000 ALTER TABLE `libro` ENABLE KEYS */;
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
