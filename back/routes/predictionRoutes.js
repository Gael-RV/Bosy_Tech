const express = require("express");
const router = express.Router();
const db = require("../config/db");
const methodeEuler = require("../utils/euler");
const calculerK = require("../utils/calculK");

router.get("/:id", (req, res) => {

    const id = req.params.id;

    const sqlMoyenne =
        "SELECT AVG(note) AS moyenne FROM note WHERE id_etudiant=?";

    const sqlPerformance =
        "SELECT * FROM performance_etudiant WHERE id_etudiant=?";

    db.query(sqlMoyenne, [id], (err, result1) => {

        if (err) {
            return res.status(500).json(err);
        }

        const moyenne = parseFloat(result1[0].moyenne);

        // si l'étudiant n'a pas encore de note
        if (!moyenne) {
            return res.json({
                message: "Aucune note trouvée"
            });
        }

        db.query(sqlPerformance, [id], (err2, result2) => {

            if (err2) {
                return res.status(500).json(err2);
            }

            let k = 0.3;   // valeur par défaut

           
            if (result2.length > 0) {

                const performance = result2[0];

                k = calculerK(
                    performance.taux_absence,
                    performance.taux_retard,
                    performance.taux_devoir,
                    performance.taux_participation
                );
            }

            const prediction = methodeEuler(
                moyenne,
                1,
                6,
                k
            );

            res.json({
                moyenne_actuelle: moyenne,
                coefficient_k: k,
                prediction: prediction
            });
        });
    });
});

module.exports = router;