-- MariaDB dump 10.19  Distrib 10.4.27-MariaDB, for Win64 (AMD64)
--
-- Host: localhost    Database: claudemyr
-- ------------------------------------------------------
-- Server version	10.4.27-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Current Database: `claudemyr`
--

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `claudemyr` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci */;

USE `claudemyr`;

--
-- Table structure for table `agendamento`
--

DROP TABLE IF EXISTS `agendamento`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `agendamento` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `criado_em` datetime(6) NOT NULL,
  `data_hora` datetime(6) NOT NULL,
  `observacao` varchar(500) DEFAULT NULL,
  `status` varchar(20) NOT NULL,
  `id_carro` bigint(20) NOT NULL,
  `id_usuario` bigint(20) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FK97dm2tsq3t5dusx40li2su8nd` (`id_carro`),
  KEY `FKov1ngnu0gdlpt2bc8r3xehega` (`id_usuario`),
  CONSTRAINT `FK97dm2tsq3t5dusx40li2su8nd` FOREIGN KEY (`id_carro`) REFERENCES `carro` (`id`),
  CONSTRAINT `FKov1ngnu0gdlpt2bc8r3xehega` FOREIGN KEY (`id_usuario`) REFERENCES `usuario` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `agendamento`
--

LOCK TABLES `agendamento` WRITE;
/*!40000 ALTER TABLE `agendamento` DISABLE KEYS */;
INSERT INTO `agendamento` VALUES (1,'2026-12-03 22:30:31.000000','2026-12-24 17:30:00.000000',NULL,'PENDENTE',3,4);
/*!40000 ALTER TABLE `agendamento` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `carro`
--

DROP TABLE IF EXISTS `carro`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `carro` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `ano` int(11) NOT NULL,
  `anofabricacao` int(11) NOT NULL,
  `cor` varchar(255) DEFAULT NULL,
  `descricao` varchar(1000) DEFAULT NULL,
  `fotografia_principal` varchar(255) DEFAULT NULL,
  `marca` varchar(255) DEFAULT NULL,
  `modelo` varchar(255) DEFAULT NULL,
  `preco` double NOT NULL,
  `quilometragem` int(11) NOT NULL,
  `situacao` varchar(255) DEFAULT NULL,
  `tipo_combustivel` varchar(255) DEFAULT NULL,
  `tipo_transmissao` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `carro`
--

LOCK TABLES `carro` WRITE;
/*!40000 ALTER TABLE `carro` DISABLE KEYS */;
INSERT INTO `carro` VALUES (3,2021,2020,'AZUL','tetete','http://localhost:8080/uploads/828a2484-a4cb-4bf6-b078-23c66e3e10da_Ativo 1.png','FORD','KA',10000,0,'DISPONIVEL','ETANOL','MANUAL');
/*!40000 ALTER TABLE `carro` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `log`
--

DROP TABLE IF EXISTS `log`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `log` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `horario` datetime(6) DEFAULT NULL,
  `id_carro` bigint(20) DEFAULT NULL,
  `id_usuario` bigint(20) DEFAULT NULL,
  `operacao` varchar(255) DEFAULT NULL,
  `parametros` varchar(1000) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=67 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `log`
--

LOCK TABLES `log` WRITE;
/*!40000 ALTER TABLE `log` DISABLE KEYS */;
INSERT INTO `log` VALUES (2,'2026-12-03 10:40:00.000000',99,1,'CRIAR_CARRO','{\"modelo\":\"Onix\"}'),(5,'2026-12-03 23:11:29.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(6,'2026-12-03 23:11:31.000000',NULL,1,'LOGIN','{\"email\":\"admin@flexdrive.com\"}'),(7,'2026-12-05 09:28:14.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(8,'2026-12-05 09:29:29.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(9,'2026-12-05 09:29:35.000000',NULL,4,'LOGIN','{\"email\":\"claudemyr@flexdrive.com\"}'),(10,'2026-12-05 09:29:38.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(11,'2026-12-05 09:29:40.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(12,'2026-12-05 09:29:46.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(13,'2026-12-05 09:29:50.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(14,'2026-12-05 09:29:52.000000',NULL,3,'ATUALIZAR_USUARIO','{\"nome\":\"Claudemyr\",\"id\":4,\"email\":\"claudemyr@flexdrive.com\"}'),(15,'2026-12-05 09:29:57.000000',NULL,6,'REGISTRAR_USUARIO','{\"nome\":\"Usuario Selenium 1796473795706\",\"email\":\"selenium1796473795697@teste.com\"}'),(16,'2026-12-05 09:29:58.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(17,'2026-12-05 09:30:07.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(18,'2026-12-05 09:30:38.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(19,'2026-12-05 09:30:40.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(20,'2026-12-05 09:30:55.000000',NULL,4,'LOGIN','{\"email\":\"claudemyr@flexdrive.com\"}'),(21,'2026-12-05 09:30:58.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(22,'2026-12-05 09:32:38.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(23,'2026-12-05 09:32:45.000000',NULL,4,'LOGIN','{\"email\":\"claudemyr@flexdrive.com\"}'),(24,'2026-12-05 09:32:48.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(25,'2026-12-05 09:32:52.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(26,'2026-12-05 09:32:57.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(27,'2026-12-05 09:33:01.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(28,'2026-12-05 09:33:03.000000',NULL,3,'ATUALIZAR_USUARIO','{\"nome\":\"Claudemyr\",\"id\":4,\"email\":\"claudemyr@flexdrive.com\"}'),(29,'2026-12-05 09:33:08.000000',NULL,7,'REGISTRAR_USUARIO','{\"nome\":\"Usuario Selenium 1796473987206\",\"email\":\"selenium1796473987187@teste.com\"}'),(30,'2026-12-05 09:33:09.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(31,'2026-12-05 09:34:04.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(32,'2026-12-05 09:34:58.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(33,'2026-12-05 09:35:02.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(34,'2026-12-05 09:35:06.000000',NULL,4,'LOGIN','{\"email\":\"claudemyr@flexdrive.com\"}'),(35,'2026-12-05 09:35:09.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(36,'2026-12-05 09:35:59.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(37,'2026-12-05 09:36:08.000000',NULL,4,'LOGIN','{\"email\":\"claudemyr@flexdrive.com\"}'),(38,'2026-12-05 09:36:12.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(39,'2026-12-05 09:36:17.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(40,'2026-12-05 09:36:24.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(41,'2026-12-05 09:36:31.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(42,'2026-12-05 09:36:32.000000',NULL,3,'ATUALIZAR_USUARIO','{\"nome\":\"Claudemyr\",\"id\":4,\"email\":\"claudemyr@flexdrive.com\"}'),(43,'2026-12-05 09:36:36.000000',NULL,8,'REGISTRAR_USUARIO','{\"nome\":\"Usuario Selenium 1796474195183\",\"email\":\"selenium1796474195128@teste.com\"}'),(44,'2026-12-05 09:36:37.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(45,'2026-12-05 09:36:49.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(46,'2026-12-05 09:37:15.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(47,'2026-12-05 09:37:18.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(48,'2026-12-05 09:37:22.000000',NULL,4,'LOGIN','{\"email\":\"claudemyr@flexdrive.com\"}'),(49,'2026-12-05 09:37:23.000000',NULL,1,'LOGIN','{\"email\":\"admin@flexdrive.com\"}'),(50,'2026-12-05 09:37:25.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(51,'2026-12-05 09:38:16.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(52,'2026-12-05 09:38:57.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(53,'2026-12-05 09:39:11.000000',NULL,4,'LOGIN','{\"email\":\"claudemyr@flexdrive.com\"}'),(54,'2026-12-05 09:39:14.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(55,'2026-12-05 09:39:17.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(56,'2026-12-05 09:39:23.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(57,'2026-12-05 09:39:25.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(58,'2026-12-05 09:39:27.000000',NULL,3,'ATUALIZAR_USUARIO','{\"nome\":\"Claudemyr\",\"id\":4,\"email\":\"claudemyr@flexdrive.com\"}'),(59,'2026-12-05 09:39:29.000000',NULL,9,'REGISTRAR_USUARIO','{\"nome\":\"Usuario Selenium 1796474369041\",\"email\":\"selenium1796474369004@teste.com\"}'),(60,'2026-12-05 09:39:31.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(61,'2026-12-05 09:39:38.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(62,'2026-12-05 09:39:58.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(63,'2026-12-05 09:40:08.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(64,'2026-12-05 09:40:17.000000',NULL,4,'LOGIN','{\"email\":\"claudemyr@flexdrive.com\"}'),(65,'2026-12-05 09:40:21.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}'),(66,'2026-12-05 09:47:46.000000',NULL,3,'LOGIN','{\"email\":\"teste1@flexdrive.com\"}');
/*!40000 ALTER TABLE `log` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `usuario`
--

DROP TABLE IF EXISTS `usuario`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `usuario` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `cargo` varchar(255) DEFAULT NULL,
  `email` varchar(255) NOT NULL,
  `nome` varchar(255) NOT NULL,
  `perfil` varchar(255) NOT NULL,
  `salario` double NOT NULL,
  `senha` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK5171l57faosmj8myawaucatdw` (`email`),
  UNIQUE KEY `UKplwlwihgql09syg15ux4p1kgo` (`nome`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuario`
--

LOCK TABLES `usuario` WRITE;
/*!40000 ALTER TABLE `usuario` DISABLE KEYS */;
INSERT INTO `usuario` VALUES (1,NULL,'admin@flexdrive.com','Administrador','ADMIN',0,'$2a$10$/RKl533L2RzofsaGNUbTeeoFRpit0qF9XD7Js/9dLYGAHoooWB55i'),(2,NULL,'cliente@flexdrive.com','Cliente Demo','CLIENTE',0,'$2a$10$/7VYBcoYZjcP5ATK1UV7GOKYZV78yHdCPkvu/3xEgE/OhK47hBKum'),(3,NULL,'teste1@flexdrive.com','Teste 1','ADMIN',0,'$2a$10$uNpLKAp3JFJKY68sU4jzDOeKAjH.263uCog7Q.0LAO94hQ.HX4SgK'),(4,NULL,'claudemyr@flexdrive.com','Claudemyr','CLIENTE',0,'$2a$10$7.TdvMhXayBZemi7gY.ccesMJwCnLkKQ9HCE8DTTxEra9EIl5W.a6'),(5,NULL,'asdddd@flexdrive.com','Asdddd','CLIENTE',0,'$2a$10$zFDtWF3KIybqSY5DRtrNA.Fn0d5mlpn0J8KhxjZD9Wx7wWjQ/yw0e');
/*!40000 ALTER TABLE `usuario` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping routines for database 'claudemyr'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-05 10:05:20
