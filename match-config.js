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
            regions: Object.freeze(["club"])
        }),
        kirinCup: Object.freeze({
            id: "kirin-cup",
            name: "Konami Cup",
            format: tournamentFormats.elimination,
            teamCount: 8,
            // solo selecciones nacionales (ni clubes ni especiales)
            regions: Object.freeze(["europa1", "europa2", "america1", "america2", "asia", "africa"])
        }),
        // copas continentales: eliminación directa, solo con selecciones de las regiones indicadas
        europeCup: Object.freeze({
            id: "europe-cup",
            name: "Europe Cup",
            format: tournamentFormats.elimination,
            teamCount: 16,
            regions: Object.freeze(["europa1", "europa2"])
        }),
        americaCup: Object.freeze({
            id: "america-cup",
            name: "America Cup",
            format: tournamentFormats.elimination,
            teamCount: 16,
            regions: Object.freeze(["america1", "america2"])
        }),
        africaCup: Object.freeze({
            id: "africa-cup",
            name: "Africa Cup",
            format: tournamentFormats.elimination,
            teamCount: 8,
            regions: Object.freeze(["africa"])
        }),
        asiaCup: Object.freeze({
            id: "asia-cup",
            name: "Asia Cup",
            format: tournamentFormats.elimination,
            teamCount: 8,
            regions: Object.freeze(["asia"])
        })
    })
});
