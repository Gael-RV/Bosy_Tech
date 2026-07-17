const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.get("/", (req, res) => {
    db.query("SELECT * FROM etudiant", (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

router.post("/", (req, res) => {
    const { nom, prenom, email, date_naissance, id_classe } = req.body;

    const sql =
        "INSERT INTO etudiant(nom,prenom,email,date_naissance,id_classe) VALUES(?,?,?,?,?)";

    db.query(
        sql,
        [nom, prenom, email, date_naissance, id_classe],
        (err, result) => {
            if (err) return res.status(500).json(err);

            res.json({
                message: "Étudiant ajouté"
            });
        }
    );
});
router.delete("/:id", (req, res) => {
    const id = req.params.id;

    const sql = "DELETE FROM etudiant WHERE id_etudiant = ?";

    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json(err);

        res.json({
            message: "Étudiant supprimé"
        });
    });
});
router.put("/:id", (req, res) => {
    const id = req.params.id;

    const { nom, prenom, email } = req.body;

    const sql =
        "UPDATE etudiant SET nom=?, prenom=?, email=? WHERE id_etudiant=?";

    db.query(
        sql,
        [nom, prenom, email, id],
        (err, result) => {
            if (err) return res.status(500).json(err);

            res.json({
                message: "Étudiant modifié"
            });
        }
    );
});
module.exports = router;
