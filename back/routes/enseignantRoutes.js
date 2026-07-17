const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.get("/", (req, res) => {
    db.query(`
        SELECT e.*, 
               GROUP_CONCAT(DISTINCT m.nom_matiere) as matieres,
               COUNT(DISTINCT en.id_matiere) as nb_matieres
        FROM enseignant e
        LEFT JOIN enseigner en ON e.id_enseignant = en.id_enseignant
        LEFT JOIN matiere m ON en.id_matiere = m.id_matiere
        GROUP BY e.id_enseignant
        ORDER BY e.nom
    `, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

router.post("/", (req, res) => {
    const { nom, email } = req.body;

    const checkSql = "SELECT * FROM enseignant WHERE email = ?";
    db.query(checkSql, [email], (err, result) => {
        if (err) return res.status(500).json(err);
        
        if (result.length > 0) {
            return res.status(400).json({
                message: "Cet email est déjà utilisé"
            });
        }

        const sql = "INSERT INTO enseignant(nom, email) VALUES(?, ?)";
        db.query(sql, [nom, email], (err2, result2) => {
            if (err2) return res.status(500).json(err2);
            
            res.json({ 
                message: "Enseignant ajouté avec succès", 
                id: result2.insertId 
            });
        });
    });
});

router.delete("/:id", (req, res) => {
    const id = req.params.id;

    // Vérifier si l'enseignant existe
    const checkSql = "SELECT * FROM enseignant WHERE id_enseignant = ?";
    db.query(checkSql, [id], (err, result) => {
        if (err) return res.status(500).json(err);
        
        if (result.length === 0) {
            return res.status(404).json({ message: "Enseignant non trouvé" });
        }

        // Compter les assignations qui seront supprimées
        const countSql = "SELECT COUNT(*) as total FROM enseigner WHERE id_enseignant = ?";
        db.query(countSql, [id], (err, countResult) => {
            if (err) return res.status(500).json(err);
            
            const assignCount = countResult[0].total;

            // Supprimer l'enseignant (CASCADE supprime les assignations)
            const sql = "DELETE FROM enseignant WHERE id_enseignant = ?";
            db.query(sql, [id], (err, result) => {
                if (err) return res.status(500).json(err);
                
                res.json({
                    message: `Enseignant supprimé avec succès (${assignCount} assignations supprimées)`,
                    assignations_supprimees: assignCount
                });
            });
        });
    });
});

router.put("/:id", (req, res) => {
    const id = req.params.id;
    const { nom, email } = req.body;

    const checkSql = "SELECT * FROM enseignant WHERE email = ? AND id_enseignant != ?";
    db.query(checkSql, [email, id], (err, result) => {
        if (err) return res.status(500).json(err);
        
        if (result.length > 0) {
            return res.status(400).json({
                message: "Cet email est déjà utilisé"
            });
        }

        const sql = "UPDATE enseignant SET nom=?, email=? WHERE id_enseignant=?";
        db.query(sql, [nom, email, id], (err, result) => {
            if (err) return res.status(500).json(err);
            
            if (result.affectedRows === 0) {
                return res.status(404).json({ message: "Enseignant non trouvé" });
            }
            
            res.json({ message: "Enseignant modifié avec succès" });
        });
    });
});

module.exports = router;