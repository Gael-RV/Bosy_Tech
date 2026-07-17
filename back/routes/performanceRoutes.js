const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.post("/", (req, res) => {

    const {
        id_etudiant,
        taux_absence,
        taux_retard,
        taux_devoir,
        taux_participation
    } = req.body;

    const checkSql =
        "SELECT * FROM performance_etudiant WHERE id_etudiant=?";

    db.query(checkSql, [id_etudiant], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

      
        if (result.length > 0) {

            const updateSql = `
                UPDATE performance_etudiant
                SET
                    taux_absence=?,
                    taux_retard=?,
                    taux_devoir=?,
                    taux_participation=?
                WHERE id_etudiant=?
            `;

            db.query(
                updateSql,
                [
                    taux_absence,
                    taux_retard,
                    taux_devoir,
                    taux_participation,
                    id_etudiant
                ],
                (err2) => {

                    if (err2) {
                        return res.status(500).json(err2);
                    }

                    res.json({
                        message: "Performance mise à jour"
                    });
                }
            );
        }

        else {

            const insertSql = `
                INSERT INTO performance_etudiant
                (
                    id_etudiant,
                    taux_absence,
                    taux_retard,
                    taux_devoir,
                    taux_participation
                )
                VALUES (?,?,?,?,?)
            `;

            db.query(
                insertSql,
                [
                    id_etudiant,
                    taux_absence,
                    taux_retard,
                    taux_devoir,
                    taux_participation
                ],
                (err3) => {

                    if (err3) {
                        return res.status(500).json(err3);
                    }

                    res.json({
                        message: "Performance enregistrée"
                    });
                }
            );
        }
    });
});

module.exports = router;