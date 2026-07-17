const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.get("/", (req, res) => {
    db.query(`
        SELECT s.*, 
               COUNT(DISTINCT n.id_note) as nb_notes,
               AVG(n.note) as moyenne_semestre
        FROM semestre s
        LEFT JOIN note n ON s.id_semestre = n.id_semestre
        GROUP BY s.id_semestre
        ORDER BY s.annee DESC, s.nom_semestre
    `, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

router.post("/", (req, res) => {
    const { nom_semestre, annee } = req.body;

    const checkSql = "SELECT * FROM semestre WHERE nom_semestre=? AND annee=?";
    db.query(checkSql, [nom_semestre, annee], (err, result) => {
        if (err) return res.status(500).json(err);
        
        if (result.length > 0) {
            return res.status(400).json({
                message: "Ce semestre existe déjà pour cette année"
            });
        }

        const sql = "INSERT INTO semestre(nom_semestre, annee) VALUES(?, ?)";
        db.query(sql, [nom_semestre, annee], (err2, result2) => {
            if (err2) return res.status(500).json(err2);
            
            res.json({ 
                message: "Semestre ajouté avec succès", 
                id: result2.insertId 
            });
        });
    });
});

router.delete("/:id", (req, res) => {
    const id = req.params.id;

    // Vérifier si le semestre existe
    const checkSql = "SELECT * FROM semestre WHERE id_semestre = ?";
    db.query(checkSql, [id], (err, result) => {
        if (err) return res.status(500).json(err);
        
        if (result.length === 0) {
            return res.status(404).json({ message: "Semestre non trouvé" });
        }

        // Compter les notes qui seront supprimées
        const countSql = "SELECT COUNT(*) as total FROM note WHERE id_semestre = ?";
        db.query(countSql, [id], (err, countResult) => {
            if (err) return res.status(500).json(err);
            
            const notesCount = countResult[0].total;

            // Supprimer le semestre (CASCADE supprime les notes)
            const sql = "DELETE FROM semestre WHERE id_semestre = ?";
            db.query(sql, [id], (err, result) => {
                if (err) return res.status(500).json(err);
                
                res.json({
                    message: `Semestre supprimé avec succès (${notesCount} notes supprimées)`,
                    notes_supprimees: notesCount
                });
            });
        });
    });
});

router.put("/:id", (req, res) => {
    const id = req.params.id;
    const { nom_semestre, annee } = req.body;

    const checkSql = "SELECT * FROM semestre WHERE nom_semestre=? AND annee=? AND id_semestre != ?";
    db.query(checkSql, [nom_semestre, annee, id], (err, result) => {
        if (err) return res.status(500).json(err);
        
        if (result.length > 0) {
            return res.status(400).json({
                message: "Ce semestre existe déjà pour cette année"
            });
        }

        const sql = "UPDATE semestre SET nom_semestre=?, annee=? WHERE id_semestre=?";
        db.query(sql, [nom_semestre, annee, id], (err, result) => {
            if (err) return res.status(500).json(err);
            
            if (result.affectedRows === 0) {
                return res.status(404).json({ message: "Semestre non trouvé" });
            }
            
            res.json({ message: "Semestre modifié avec succès" });
        });
    });
});

module.exports = router;