function methodeEuler(y0, h, iterations, k) {

    let y = Number(y0);
    let resultats = [];

    for (let i = 0; i < iterations; i++) {

        y = y + h * (k * (20 - y));

        resultats.push({
            semaine: i + 1,
            moyenne_predite: Number(y.toFixed(2))
        });
    }

    return resultats;
}

module.exports = methodeEuler;