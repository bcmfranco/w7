window.matchConfig = {
    allowTie: false
};

var tournamentFormats = Object.freeze({
    roundRobin: "round-robin",
    elimination: "elimination",
    roundElimination: "round-elimination"
});

window.tournamentConfig = Object.freeze({
    formats: tournamentFormats,
    formatRules: Object.freeze({
        "round-robin": Object.freeze({
            schedule: "all-play-all",
            matchesPerPair: 1,
            points: Object.freeze({
                win: 3,
                draw: 1,
                loss: 0
            }),
            standings: Object.freeze([
                Object.freeze({ criterion: "points", order: "desc" }),
                Object.freeze({ criterion: "goalDifference", order: "desc" }),
                Object.freeze({ criterion: "goalsFor", order: "desc" }),
                Object.freeze({ criterion: "initialPosition", order: "asc" })
            ]),
            initialPosition: "team-index-at-tournament-start"
        }),
        "elimination": Object.freeze({
            schedule: "single-elimination",
            matchesPerPair: 1,
            advance: "winner",
            extraTime: true,
            penalties: true
        }),
        // grupos + eliminación (Champions Cup de Story): 4 grupos de 4, todos contra todos a una rueda;
        // pasan los 2 primeros y se cruzan 1A-2B, 1B-2A, 1C-2D, 1D-2C, después eliminación directa
        "round-elimination": Object.freeze({
            schedule: "groups-then-single-elimination",
            groupCount: 4,
            teamsPerGroup: 4,
            qualifiersPerGroup: 2,
            groupMatchesPerPair: 1,
            knockoutPairs: Object.freeze([
                Object.freeze(["1A", "2B"]),
                Object.freeze(["1B", "2A"]),
                Object.freeze(["1C", "2D"]),
                Object.freeze(["1D", "2C"])
            ]),
            extraTime: true,
            penalties: true
        })
    }),
    competitions: Object.freeze({
        friendly: Object.freeze({
            id: "friendly",
            name: "Friendly",
            format: null
        }),
        konamiCup: Object.freeze({
            id: "konami-cup",
            name: "Kirin Cup",
            format: tournamentFormats.roundRobin,
            teamCount: 8,
            // solo clubes
            regions: Object.freeze(["argentina", "brasil", "inglaterra", "francia", "alemania", "italia", "espana", "japon"])
        }),
        kirinCup: Object.freeze({
            id: "kirin-cup",
            name: "Konami Cup",
            format: tournamentFormats.elimination,
            teamCount: 8,
            // solo selecciones nacionales (ni clubes ni especiales)
            regions: Object.freeze(["argentina", "brasil", "inglaterra", "francia", "alemania", "italia", "espana", "japon"])
        }),
        // copas continentales: eliminación directa, solo con selecciones de las regiones indicadas
        europeCup: Object.freeze({
            id: "europe-cup",
            name: "Europe Cup",
            format: tournamentFormats.elimination,
            teamCount: 16,
            regions: Object.freeze(["inglaterra", "francia", "alemania", "italia", "espana"])
        }),
        americaCup: Object.freeze({
            id: "america-cup",
            name: "America Cup",
            format: tournamentFormats.elimination,
            teamCount: 16,
            regions: Object.freeze(["argentina", "brasil"])
        }),
        africaCup: Object.freeze({
            id: "africa-cup",
            name: "Africa Cup",
            format: tournamentFormats.elimination,
            teamCount: 8,
            regions: Object.freeze(["francia", "italia"]) // provisorio: no hay equipos africanos
        }),
        asiaCup: Object.freeze({
            id: "asia-cup",
            name: "Asia Cup",
            format: tournamentFormats.elimination,
            teamCount: 8,
            regions: Object.freeze(["japon"])
        })
    })
});

// ---- Story: código de una letra de cada competencia (columna "Comp." del calendario) ----
window.storyCompetitionCodes = Object.freeze({
    friendly: "F",
    league: "L",
    homeCup: "H",
    // Champions Cup y Constellation Cup (copas internacionales) comparten la C
    internationalCup: "C",
    transferMarket: "T"
});

// ---- Story: clasificación a las copas (todavía no se aplica en el motor) ----
// Al terminar la liga de cada país:
//   - 1.º y 2.º -> Champions Cup (fase de grupos)
//   - 3.º       -> Constellation Cup (primera ronda)
// Al terminar la fase de grupos de la Champions Cup:
//   - 1.º y 2.º de cada grupo -> cuartos de la Champions Cup (1A-2B, 1B-2A, 1C-2D, 1D-2C)
//   - 3.º de cada grupo       -> segunda ronda (cuartos) de la Constellation Cup
window.storyQualification = Object.freeze({
    league: Object.freeze({
        championsCup: Object.freeze([1, 2]),
        constellationCupFirstRound: Object.freeze([3])
    }),
    championsCupGroups: Object.freeze({
        championsCupKnockout: Object.freeze([1, 2]),
        constellationCupSecondRound: Object.freeze([3])
    })
});

// Mercado de pases: precio de un jugador en Wen (w) según su energía; se duplica con cada punto (ver ENERGIA.md)
window.storyPlayerPrices = Object.freeze({
    currency: "w",
    byEnergy: Object.freeze({ 4: 5, 5: 10, 6: 20, 7: 40, 8: 80, 9: 160 }),
    // multiplicador por posición (A delantero, Q arquero, M mediocampista, D defensor)
    byPosition: Object.freeze({ A: 1.15, Q: 1.1, M: 1.05, D: 1 })
});

// precio de un jugador: energía x posición, redondeado al Wen entero (ej. delantero de 9 = 184w)
window.getStoryPlayerPrice = function(energy, position) {
    var prices = window.storyPlayerPrices;
    var base = prices.byEnergy[energy] || 0;
    return Math.round(base * (prices.byPosition[position] || 1));
};

// premios en Wen, de peor a mejor resultado (los partidos no dan Wen, solo las competencias; ver ENERGIA.md)
window.storyCompetitionPrizes = Object.freeze({
    // 8.º puesto, 7.º puesto, 6.º puesto, 5.º puesto, 4.º puesto, 3.º puesto, 2.º puesto, Campeón (1.º)
    league: Object.freeze([0, 0, 20, 20, 50, 50, 50, 100]),
    // Afuera en cuartos, Afuera en semis, Finalista, Campeón
    homeCup: Object.freeze([0, 10, 20, 40]),
    // No clasificó, 4.º de grupo, 3.º de grupo (baja a la Constellation), Afuera en cuartos, Afuera en semis, Finalista, Campeón
    championsCup: Object.freeze([0, 0, 0, 25, 50, 100, 200]),
    // No la juega, Afuera en 1.ª ronda, Afuera en cuartos, Afuera en semis, Finalista, Campeón
    constellationCup: Object.freeze([0, 0, 0, 25, 50, 100])
});

// Story: contratos del DT. Cada club tiene un nivel de exigencia (por energía promedio de su plantel de base,
// ver getStoryClubTier en motor.js) con un objetivo a cumplir al menos una vez en las temporadas del contrato.
window.storyContracts = Object.freeze({
    seasons: 2,
    // energía promedio desde la que un club es gigante
    giantAverageEnergy: 7.15,
    // por liga: los mejores N que no son gigantes son grandes y los últimos N son chicos
    bigClubsPerLeague: 2,
    smallClubsPerLeague: 1,
    objectives: Object.freeze({
        giant: "Win the Champions Cup",
        big: "Win the league",
        medium: "Finish in the league top 4",
        small: "Don't finish last in the league"
    }),
    // correcciones a mano: { idDelClub: "giant" | "big" | "medium" | "small" }
    overrides: Object.freeze({})
});
