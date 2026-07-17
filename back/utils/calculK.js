function calculerK(absence, retard, devoir, participation) {

    let k =
        0.3
        + (devoir * 0.002)
        + (participation * 0.002)
        - (absence * 0.0015)
        - (retard * 0.001);

    if (k < 0.05) {
        k = 0.05;
    }

    if (k > 0.8) {
        k = 0.8;
    }

    return Number(k.toFixed(3));
}

module.exports = calculerK;