-- DROP DATABASE futbol;

CREATE DATABASE IF NOT EXISTS futbol;

USE futbol;

DROP TABLE IF EXISTS clube;
DROP TABLE IF EXISTS liga;
DROP TABLE IF EXISTS pais;
DROP TABLE IF EXISTS jogador;
DROP TABLE IF EXISTS clube_liga;

DROP TABLE IF EXISTS continente;
CREATE TABLE IF NOT EXISTS continente(
    id INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(50) NOT NULL
);

INSERT INTO continente(nome) VALUES 
("África"),
("América Central"),
("América do Norte"),
("América do Sul"),
("Ásia"),
("Europa"),
("Oceania"); 

SELECT * FROM continente ORDER BY nome;

CREATE TABLE IF NOT EXISTS pais(
    id INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    continente INT UNSIGNED NOT NULL,
    FOREIGN KEY (continente) REFERENCES continente(id)
);

CREATE TABLE IF NOT EXISTS liga(
    id INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    pais INT UNSIGNED NOT NULL,
    FOREIGN KEY (pais) REFERENCES pais(id)
);

CREATE TABLE IF NOT EXISTS clube(
    id INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    fundacao DATE NOT NULL,
    tecnico VARCHAR(100) NOT NULL,
    pais INT UNSIGNED NOT NULL,
    FOREIGN KEY (pais) REFERENCES pais(id)
);

CREATE TABLE IF NOT EXISTS jogador(
    id INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    nascimento DATE NOT NULL,
    altura FLOAT,
    inicio_carreira YEAR NOT NULL,
    primeiro_clube INT UNSIGNED NOT NULL,
    emprestado BOOLEAN DEFAULT FALSE,
    posicao ENUM("ATA", "PD", "PE", "SA", "MD", "ME", "MEI", "MC", "VOL", "ALD", "ALE", "LD", "LE", "ZAG", "GOL") NOT NULL,
    gols INT UNSIGNED NOT NULL DEFAULT 0,
    assist INT UNSIGNED NOT NULL DEFAULT 0,
    clube INT UNSIGNED NOT NULL,
    FOREIGN KEY (primeiro_clube) REFERENCES clube(id),
    FOREIGN KEY (clube) REFERENCES clube(id)
);

CREATE TABLE IF NOT EXISTS clube_liga(
    id INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
    liga INT UNSIGNED NOT NULL,
    clube INT UNSIGNED NOT NULL,
    FOREIGN KEY (liga) REFERENCES liga(id),
    FOREIGN KEY (clube) REFERENCES clube(id)
);  