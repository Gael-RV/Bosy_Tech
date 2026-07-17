const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// Import des routes
const etudiantRoutes = require("./routes/etudiantRoutes");
const noteRoutes = require("./routes/noteRoutes");
const predictionRoutes = require("./routes/predictionRoutes");
const classeRoutes = require("./routes/classeRoutes");
const enseignantRoutes = require("./routes/enseignantRoutes");
const matiereRoutes = require("./routes/matiereRoutes");  
const semestreRoutes = require("./routes/semestreRoutes");
const enseignerRoutes = require("./routes/enseignerRoutes");
const performanceRoutes = require("./routes/performanceRoutes");

app.get("/", (req, res) => {
    res.json({ message: "API fonctionne" });
});

// Utilisation des routes
app.use("/etudiant", etudiantRoutes);
app.use("/notes", noteRoutes);
app.use("/prediction", predictionRoutes);
app.use("/classes", classeRoutes);
app.use("/enseignants", enseignantRoutes);
app.use("/matieres", matiereRoutes);  
app.use("/semestres", semestreRoutes);
app.use("/enseigner", enseignerRoutes);
app.use("/performance", performanceRoutes);

app.listen(5000, () => {
    console.log("Serveur sur port 5000");
});