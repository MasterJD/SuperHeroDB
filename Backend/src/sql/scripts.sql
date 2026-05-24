CREATE TABLE `USUARIOS`(
	`id` int NOT NULL AUTO_INCREMENT,
	`email` varchar(255) NOT NULL,
	`username` varchar(255) NOT NULL,
	`password` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)	
)

CREATE TABLE `HEROE`(
    `id` INTEGER NOT NULL  AUTO_INCREMENT,
    `nombre` VARCHAR(255) NOT NULL,
	`historia` VARCHAR(255) NOT NULL,
	`sexo` INTEGER,
	`priaparicion` varchar(255) NOT NULL,
	`editorial` varchar(255) NOT NULL,
    PRIMARY KEY (`id`)
);

CREATE TABLE `PODERES`(
    `id` INTEGER NOT NULL  AUTO_INCREMENT,
    `heroeid` INTEGER,
    `poder` VARCHAR(255),
    PRIMARY KEY (`id`),
    FOREIGN KEY (`heroeid`) REFERENCES HEROE (`id`) ON DELETE CASCADE
);
CREATE TABLE `PELICULAS`(
    `id` INTEGER NOT NULL  AUTO_INCREMENT,
    `heroeid` INTEGER,
    `peliculas` VARCHAR(255),
    PRIMARY KEY (`id`),
    FOREIGN KEY (`heroeid`) REFERENCES HEROE (`id`) ON DELETE CASCADE
);