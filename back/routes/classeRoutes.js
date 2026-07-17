const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.get("/", (req, res) => {
    db.query(`
        SELECT c.*, COUNT(e.id_etudiant) as nb_etudiants,
               AVG(n.note) as moyenne_classe
        FROM classe c
        LEFT JOIN etudiant e ON c.id_classe = e.id_classe
        LEFT JOIN note n ON e.id_etudiant = n.id_etudiant
        GROUP BY c.id_classe
        ORDER BY c.niveau, c.nom_classe
    `, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

router.post("/", (req, res) => {
    const { nom_classe, niveau } = req.body;

    const checkSql = "SELECT * FROM classe WHERE nom_classe=? AND niveau=?";
    db.query(checkSql, [nom_classe, niveau], (err, result) => {
        if (err) return res.status(500).json(err);

        if (result.length > 0) {
            return res.status(400).json({
                message: "Cette classe existe déjà"
            });
        }

        const sql = "INSERT INTO classe(nom_classe, niveau) VALUES(?, ?)";
        db.query(sql, [nom_classe, niveau], (err2, result2) => {
            if (err2) return res.status(500).json(err2);

            res.json({
                message: "Classe ajoutée avec succès",
                id: result2.insertId
            });
        });
    });
});

router.delete("/:id", (req, res) => {
    const id = req.params.id;

    // Vérifier si la classe existe
    const checkSql = "SELECT * FROM classe WHERE id_classe = ?";
    db.query(checkSql, [id], (err, result) => {
        if (err) return res.status(500).json(err);
        
        if (result.length === 0) {
            return res.status(404).json({ message: "Classe non trouvée" });
        }

        // Compter les étudiants qui seront supprimés
        const countSql = "SELECT COUNT(*) as total FROM etudiant WHERE id_classe = ?";
        db.query(countSql, [id], (err, countResult) => {
            if (err) return res.status(500).json(err);
            
            const etudiantsCount = countResult[0].total;

            // Supprimer la classe (CASCADE supprime les étudiants et leurs notes)
            const sql = "DELETE FROM classe WHERE id_classe = ?";
            db.query(sql, [id], (err, result) => {
                if (err) return res.status(500).json(err);
                
                res.json({
                    message: `Classe supprimée avec succès (${etudiantsCount} étudiants et leurs notes supprimés)`,
                    etudiants_supprimes: etudiantsCount
                });
            });
        });
    });
});

router.put("/:id", (req, res) => {
    const id = req.params.id;
    const { nom_classe, niveau } = req.body;
    
    const sql = "UPDATE classe SET nom_classe=?, niveau=? WHERE id_classe=?";
    db.query(sql, [nom_classe, niveau, id], (err, result) => {
        if (err) return res.status(500).json(err);
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Classe non trouvée" });
        }
        
        res.json({ message: "Classe modifiée avec succès" });
    });
});

module.exports = router;