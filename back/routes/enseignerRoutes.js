const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET toutes les relations enseigner
router.get("/", (req, res) => {
    const sql = `
        SELECT e.*, 
               ens.nom as enseignant_nom,
               m.nom_matiere
        FROM enseigner e
        JOIN enseignant ens ON e.id_enseignant = ens.id_enseignant
        JOIN matiere m ON e.id_matiere = m.id_matiere
    `;
    db.query(sql, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

router.post("/", (req, res) => {
    const { id_enseignant, id_matiere } = req.body;

    const checkSql =
        "SELECT * FROM enseigner WHERE id_enseignant=? AND id_matiere=?";

    db.query(checkSql, [id_enseignant, id_matiere], (err, result) => {
        if (err) return res.status(500).json(err);

        if (result.length > 0) {
            return res.status(400).json({
                message: "Cette relation existe déjà"
            });
        }

        const sql =
            "INSERT INTO enseigner(id_enseignant, id_matiere) VALUES(?,?)";

        db.query(sql, [id_enseignant, id_matiere], (err2, result2) => {
            if (err2) return res.status(500).json(err2);

            res.json({
                message: "Relation ajoutée",
                id: result2.insertId
            });
        });
    });
});

// DELETE supprimer une relation enseigner
router.delete("/:id", (req, res) => {
    const id = req.params.id;
    db.query("DELETE FROM enseigner WHERE id = ?", [id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Relation enseigner supprimée" });
    });
});

// PUT modifier une relation enseigner
router.put("/:id", (req, res) => {
    const id = req.params.id;
    const { id_enseignant, id_matiere } = req.body;
    const sql = "UPDATE enseigner SET id_enseignant=?, id_matiere=? WHERE id=?";
    db.query(sql, [id_enseignant, id_matiere, id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Relation enseigner modifiée" });
    });
});

module.exports = router;