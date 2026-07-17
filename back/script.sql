
CREATE TABLE classe(
    id_classe INT AUTO_INCREMENT PRIMARY KEY,
    nom_classe VARCHAR(50),
    niveau VARCHAR(20),
    CONSTRAINT unique_classe UNIQUE (nom_classe, niveau)
);

CREATE TABLE etudiant(
    id_etudiant INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100),
    prenom VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    date_naissance DATE,
    id_classe INT,
    FOREIGN KEY(id_classe) REFERENCES classe(id_classe) ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE matiere(
    id_matiere INT AUTO_INCREMENT PRIMARY KEY,
    nom_matiere VARCHAR(100) UNIQUE,
    coefficient INT
);

CREATE TABLE enseignant(
    id_enseignant INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100),
    email VARCHAR(100)
);

CREATE TABLE enseigner(
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_enseignant INT,
    id_matiere INT,
    FOREIGN KEY(id_enseignant) REFERENCES enseignant(id_enseignant) ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY(id_matiere) REFERENCES matiere(id_matiere) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT unique_ens_matiere UNIQUE (id_enseignant, id_matiere)
);

CREATE TABLE semestre(
    id_semestre INT AUTO_INCREMENT PRIMARY KEY,
    nom_semestre VARCHAR(30),
    annee INT
);
CREATE TABLE performance_etudiant(
    id_performance INT AUTO_INCREMENT PRIMARY KEY,
    id_etudiant INT NOT NULL,

    taux_absence DECIMAL(5,2) DEFAULT 0,
    taux_retard DECIMAL(5,2) DEFAULT 0,
    taux_devoir DECIMAL(5,2) DEFAULT 0,
    taux_participation DECIMAL(5,2) DEFAULT 0,

    FOREIGN KEY(id_etudiant)
    REFERENCES etudiant(id_etudiant)
    ON DELETE CASCADE
);
ALTER TABLE performance_etudiant
ADD CONSTRAINT unique_performance_etudiant UNIQUE(id_etudiant);
CREATE TABLE note(
    id_note INT AUTO_INCREMENT PRIMARY KEY,
    id_etudiant INT,
    id_matiere INT,
    id_semestre INT,
    note DECIMAL(4,2),
    date_note DATE,
    FOREIGN KEY(id_etudiant) REFERENCES etudiant(id_etudiant) ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY(id_matiere) REFERENCES matiere(id_matiere) ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY(id_semestre) REFERENCES semestre(id_semestre) ON DELETE CASCADE ON UPDATE CASCADE
);