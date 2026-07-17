const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.get("/", (req, res) => {
    db.query(`
        SELECT m.*, 
               COUNT(DISTINCT n.id_note) as nb_notes,
               AVG(n.note) as moyenne,
               GROUP_CONCAT(DISTINCT e.nom) as enseignants
        FROM matiere m
        LEFT JOIN note n ON m.id_matiere = n.id_matiere
        LEFT JOIN enseigner en ON m.id_matiere = en.id_matiere
        LEFT JOIN enseignant e ON en.id_enseignant = e.id_enseignant
        GROUP BY m.id_matiere
        ORDER BY m.nom_matiere
    `, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

router.post("/", (req, res) => {
    const { nom_matiere, coefficient } = req.body;

    const checkSql = "SELECT * FROM matiere WHERE nom_matiere = ?";
    db.query(checkSql, [nom_matiere], (err, result) => {
        if (err) return res.status(500).json(err);
        
        if (result.length > 0) {
            return res.status(400).json({
                message: "Cette matière existe déjà"
            });
        }

        const sql = "INSERT INTO matiere(nom_matiere, coefficient) VALUES(?, ?)";
        db.query(sql, [nom_matiere, coefficient], (err2, result2) => {
            if (err2) return res.status(500).json(err2);
            
            res.json({ 
                message: "Matière ajoutée avec succès", 
                id: result2.insertId 
            });
        });
    });
});

router.delete("/:id", (req, res) => {
    const id = req.params.id;

    // Vérifier si la matière existe
    const checkSql = "SELECT * FROM matiere WHERE id_matiere = ?";
    db.query(checkSql, [id], (err, result) => {
        if (err) return res.status(500).json(err);
        
        if (result.length === 0) {
            return res.status(404).json({ message: "Matière non trouvée" });
        }

        // Compter les notes qui seront supprimées
        const countSql = "SELECT COUNT(*) as total FROM note WHERE id_matiere = ?";
        db.query(countSql, [id], (err, countResult) => {
            if (err) return res.status(500).json(err);
            
            const notesCount = countResult[0].total;

            // Supprimer la matière (CASCADE supprime les notes et les assignations)
            const sql = "DELETE FROM matiere WHERE id_matiere = ?";
            db.query(sql, [id], (err, result) => {
                if (err) return res.status(500).json(err);
                
                res.json({
                    message: `Matière supprimée avec succès (${notesCount} notes supprimées)`,
                    notes_supprimees: notesCount
                });
            });
        });
    });
});

router.put("/:id", (req, res) => {
    const id = req.params.id;
    const { nom_matiere, coefficient } = req.body;
    
    const sql = "UPDATE matiere SET nom_matiere=?, coefficient=? WHERE id_matiere=?";
    db.query(sql, [nom_matiere, coefficient, id], (err, result) => {
        if (err) return res.status(500).json(err);
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Matière non trouvée" });
        }
        
        res.json({ message: "Matière modifiée avec succès" });
    });
});

module.exports = router;