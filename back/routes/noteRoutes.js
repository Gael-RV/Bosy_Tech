const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.get("/", (req, res) => {
    const sql = `
        SELECT n.*, 
               CONCAT(e.prenom, ' ', e.nom) as etudiant_nom,
               m.nom_matiere,
               s.nom_semestre
        FROM note n
        JOIN etudiant e ON n.id_etudiant = e.id_etudiant
        JOIN matiere m ON n.id_matiere = m.id_matiere
        JOIN semestre s ON n.id_semestre = s.id_semestre
        ORDER BY n.date_note DESC
    `;

    db.query(sql, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

router.post("/", (req, res) => {
    const {
        id_etudiant,
        id_matiere,
        id_semestre,
        note,
        date_note
    } = req.body;

    // Vérifications des existences
    const checks = [
        { table: 'etudiant', id: id_etudiant, field: 'id_etudiant' },
        { table: 'matiere', id: id_matiere, field: 'id_matiere' },
        { table: 'semestre', id: id_semestre, field: 'id_semestre' }
    ];

    let checkIndex = 0;
    const checkNext = () => {
        if (checkIndex >= checks.length) {
            // Toutes les vérifications sont passées
            const sql = `
                INSERT INTO note(id_etudiant, id_matiere, id_semestre, note, date_note) 
                VALUES(?, ?, ?, ?, ?)
            `;

            db.query(
                sql,
                [id_etudiant, id_matiere, id_semestre, note, date_note],
                (err, result) => {
                    if (err) return res.status(500).json(err);

                    // Récupérer la note ajoutée
                    db.query(`
                        SELECT n.*, 
                               CONCAT(e.prenom, ' ', e.nom) as etudiant_nom,
                               m.nom_matiere,
                               s.nom_semestre
                        FROM note n
                        JOIN etudiant e ON n.id_etudiant = e.id_etudiant
                        JOIN matiere m ON n.id_matiere = m.id_matiere
                        JOIN semestre s ON n.id_semestre = s.id_semestre
                        WHERE n.id_note = ?
                    `, [result.insertId], (err2, result2) => {
                        if (err2) return res.status(500).json(err2);
                        
                        res.json({
                            message: "Note ajoutée avec succès",
                            note: result2[0]
                        });
                    });
                }
            );
            return;
        }

        const check = checks[checkIndex];
        const sql = `SELECT * FROM ${check.table} WHERE ${check.field} = ?`;
        db.query(sql, [check.id], (err, result) => {
            if (err) return res.status(500).json(err);
            
            if (result.length === 0) {
                return res.status(400).json({
                    message: `${check.table} non trouvé(e)`
                });
            }
            
            checkIndex++;
            checkNext();
        });
    };

    checkNext();
});

router.delete("/:id", (req, res) => {
    const id = req.params.id;
    
    const sql = "DELETE FROM note WHERE id_note = ?";
    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json(err);
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Note non trouvée" });
        }
        
        res.json({ message: "Note supprimée avec succès" });
    });
});

router.put("/:id", (req, res) => {
    const id = req.params.id;
    const {
        id_etudiant,
        id_matiere,
        id_semestre,
        note,
        date_note
    } = req.body;

    const sql = `
        UPDATE note 
        SET id_etudiant=?, id_matiere=?, id_semestre=?, note=?, date_note=? 
        WHERE id_note=?
    `;

    db.query(
        sql,
        [id_etudiant, id_matiere, id_semestre, note, date_note, id],
        (err, result) => {
            if (err) return res.status(500).json(err);
            
            if (result.affectedRows === 0) {
                return res.status(404).json({ message: "Note non trouvée" });
            }

            res.json({ message: "Note modifiée avec succès" });
        }
    );
});

// Statistiques des notes
router.get("/stats", (req, res) => {
    const sql = `
        SELECT 
            COUNT(*) as total_notes,
            AVG(note) as moyenne_generale,
            MIN(note) as note_min,
            MAX(note) as note_max,
            COUNT(DISTINCT id_etudiant) as etudiants_notes
        FROM note
    `;
    
    db.query(sql, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result[0]);
    });
});

module.exports = router;