function route(venues, target) {
    // Map para almacenar: valor -> índice
    const seen = new Map();

    for (let i = 0; i < venues.length; i++) {
        const current = venues[i];
        const complement = target - current;

        // Si ya vimos el complemento, encontramos la solución
        if (seen.has(complement)) {
            return [seen.get(complement), i];
        }

        // Guardamos el valor actual y su índice
        seen.set(current, i);
    }

    // No se encontró solución
    return [];
}

module.exports = { route };