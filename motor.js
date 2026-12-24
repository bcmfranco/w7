// motor.js
var teams = window.gameTeams;
if (!Array.isArray(teams) || teams.length < 2 || teams.some(function(team) {
    return !team || !team.id || !team.name || !Array.isArray(team.lineup) || !team.lineup.length ||
        !team.jersey || ["home-kit", "away-kit"].some(function(kitName) {
            return !Array.isArray(team.jersey[kitName]) || team.jersey[kitName].length !== 2 ||
                !team.jersey[kitName].every(function(color) {
                    // colores de camiseta en hsl ("hsl(209, 40%, 74%)") o en hex ("#a1bdd7")
                    return typeof color === "string" &&
                        (/^hsl\(\s*\d{1,3}(\.\d+)?\s*,\s*\d{1,3}(\.\d+)?%\s*,\s*\d{1,3}(\.\d+)?%\s*\)$/i.test(color) ||
                            /^#[0-9a-f]{6}$/i.test(color));
                });
        }) ||
        team.lineup.some(function(player) {
            return !player || !player.key || !player.name || !player.position;
        });
}) || teams.some(function(team, index) {
    return teams.slice(index + 1).some(function(otherTeam) {
        return team.id === otherTeam.id;
    });
})) {
    throw new Error("The teams file must define at least two valid teams, with unique ids, a lineup and home/away kits in hsl or hex colors.");
}
var tournamentTeams = teams.slice();

var homeTeam = teams[0];
var awayTeam = teams[1];
var selectedTeamIds = [null, null];
var matchController = window.matchController;
if (!matchController) {
    throw new Error("match.js must be loaded before motor.js.");
}
var tournamentConfig = window.tournamentConfig;
if (!tournamentConfig || !tournamentConfig.formats ||
    !tournamentConfig.formats.roundRobin || !tournamentConfig.formats.elimination ||
    !tournamentConfig.formats.roundElimination || !tournamentConfig.competitions ||
    !tournamentConfig.formatRules ||
    !tournamentConfig.formatRules[tournamentConfig.formats.roundRobin] ||
    !tournamentConfig.formatRules[tournamentConfig.formats.elimination] ||
    !tournamentConfig.competitions.friendly || !tournamentConfig.competitions.konamiCup ||
    !tournamentConfig.competitions.kirinCup ||
    !Number.isInteger(tournamentConfig.competitions.konamiCup.teamCount) ||
    tournamentConfig.competitions.konamiCup.teamCount < 1 ||
    tournamentConfig.competitions.konamiCup.format !== tournamentConfig.formats.roundRobin ||
    !Number.isInteger(tournamentConfig.competitions.kirinCup.teamCount) ||
    tournamentConfig.competitions.kirinCup.teamCount < 2 ||
    (tournamentConfig.competitions.kirinCup.teamCount &
        (tournamentConfig.competitions.kirinCup.teamCount - 1)) !== 0 ||
    tournamentConfig.competitions.kirinCup.format !== tournamentConfig.formats.elimination) {
    throw new Error("match-config.js must define the formats and teams of the Konami Cup and Kirin Cup.");
}
// copas continentales: eliminación directa, equipos potencia de 2 y suficientes selecciones en sus regiones
["europeCup", "americaCup", "africaCup", "asiaCup"].forEach(function(cupKey) {
    var cup = tournamentConfig.competitions[cupKey];
    var regionTeamCount = cup && Array.isArray(cup.regions)
        ? window.gameTeams.filter(function(team) {
            return cup.regions.indexOf(team.region) !== -1;
        }).length
        : 0;
    if (!cup || cup.format !== tournamentConfig.formats.elimination ||
        !Number.isInteger(cup.teamCount) || cup.teamCount < 2 ||
        (cup.teamCount & (cup.teamCount - 1)) !== 0 || regionTeamCount < cup.teamCount) {
        throw new Error("match-config.js debe definir " + cupKey + " as knockout, with a power-of-2 team count and enough teams in its regions.");
    }
});
var selectedKitTypes = {};
var selectedSquads = {};
var pendingLineupSwap = null;
var lineupSelectionMessage = "";
// mobile: pestaña de alineación abierta (0 = local, 1 = visitante) y jugadores recién intercambiados
var lineupActiveSide = 0;
// pantalla previa al partido (paso 3): null = la pantalla en sí; "kits" u "options" = panel abierto.
// Las alineaciones siguen siendo el paso 4 y vuelven acá.
var preMatchPanel = null;
var lastLineupChange = null;
var teamGridPage = 0;
var teamsPerPage = 16;
var teamGridRegionOrder = [
    "argentina",
    "brasil",
    "inglaterra",
    "francia",
    "alemania",
    "italia",
    "espana",
    "japon",
    "especial"
];
var wizardStep = 0;
var selectedCompetitionId = null;
var cupTeamSlots = [];
var cupPlayerTeamId = null;
// Story: el único equipo que maneja P1 (todavía no se guarda ni se juega)
var storyTeamId = null;
// Story: pestaña abierta del panel (se recuerda al volver)
var storyActiveTab = "my-team";
// League: puntos de cada equipo de la liga (todos contra todos, ida y vuelta; todavía no se juega)
var storyLeague = null; // { teamIds, rounds: [[partido]] } de la liga de P1 (ver createStoryLeague)
// liga de P1 ordenada al cerrar la temporada anterior (para clasificar a las copas)
var storyPreviousLeagueOrder = null;
// orden final simulado de cada liga en la temporada anterior { region: [ids] } (ver simulateStoryLeagueOrder)
var storyLeagueOrders = {};
// liga que se ve en la pestaña League (null = la de P1)
var storyLeagueView = null;
// temporada en la que se simularon storyLeagueOrders (día 31) y en la que se cerró la liga de P1
var storyLeagueOrdersSeason = 0;
var storyLeaguesClosedSeason = 0;
// sorteo de la temporada siguiente (día 32): { league, homeCup, champions, letdown }; null hasta entonces
var storyNextSeason = null;
// Calendar: 32 días { competition: "L", opponentId, result: "W" | "T" | "L" }; null = fecha sin asignar
var storyCalendar = [];
// temporada y día en curso de la historia: arrancan en 1 y avanzan con advanceStoryDay()
var storyCurrentSeason = 1;
var storyCurrentDay = 1;
// fecha del calendario que se está jugando (null fuera de un partido de Story)
var storyCurrentFixture = null;
// el DT está eligiendo club nuevo en el mercado (días 31-32): el picker de Story cambia de equipo sin reiniciar la historia
var storyChangingClub = false;
// Home Cup: los 8 equipos de la liga en eliminación directa a partido único (cuadro de la copa)
var storyHomeCupRounds = [];
// Champions Cup: grupos { name: "A", teamIds: [4] } (filas fijas), points por equipo + cuadro de eliminación; sin equipos hasta definir la clasificación
var storyChampionsCup = null;
// Letdown Cup: eliminación directa con una ronda extra donde entran los que vienen de la Champions Cup
var storyLetdownCupRounds = [];
var STORY_TABS = [
    { id: "my-team", label: "My Team" },
    { id: "calendar", label: "Calendar" },
    { id: "league", label: "League" },
    { id: "home-cup", label: "Home Cup" },
    { id: "champions-cup", label: "Champions Cup" },
    { id: "constelation-cup", label: "Constelation Cup" },
    { id: "transfers", label: "Transfers" }
];
var cupStarted = false;
var cupActiveTab = "standings";
var cupMatches = [];
var kirinRounds = [];
var cupCurrentMatch = null;
var cupShootoutWinnerTeamId = null;
var previewTeamId = null;
var teamSelectionSide = 0;
var matchSubstitutionTeam = null;
var pendingMatchSubstitution = null;
var retiredSubstituteIds = {};
var wizardContent = document.getElementById("wizard-step-content");
var wizardSubtitle = document.getElementById("pre-match-subtitle");
var wizardBackButton = document.getElementById("wizard-back");
var wizardNextButton = document.getElementById("wizard-next");
var themeToggleButton = document.getElementById("theme-toggle");
var wizardProgress = document.getElementById("pre-match-progress");
var wizardProgressFill = document.getElementById("pre-match-progress-fill");
var recieverPlayer = null;
var pitchPositions = [];
window.pitchPositions = pitchPositions;
var penaltyAreaRowsByTeam = {};
var penaltyAreasInitialized = false;
var foulFromCorner = false;
var crossOrigin = null;
var ballState = {
    status: "not_started",
    positionIndex: null,
    position: null,
    holder: null,
    contestants: [],
    locationPlayer: null,
    action: null
};
window.ballState = ballState;
var bypassedDribbleOpponent = null;
var bypassedDribbleOwner = null;
var kickoffReceiver = null;
var chronicle = []; // Donde se va haciendo append de las cosas que ocurren en el partido
var chronicleButton = document.getElementById("chronicle-button");

// estadísticas del partido, por id de equipo: tiros, córners y faltas a favor (tiros libres y penales)
var matchStatTypes = [
    { id: "shots", label: "Shots" },
    { id: "corners", label: "Corners" },
    { id: "fouls", label: "Fouls" }
];
var matchStats = { shots: {}, corners: {}, fouls: {} };

function resetMatchStats() {
    matchStats = { shots: {}, corners: {}, fouls: {} };
}

// suma 1 a la estadística del equipo (se puede pasar el equipo o un jugador del equipo)
function addMatchStat(type, teamOrPlayer) {
    var team = teamOrPlayer && teamOrPlayer.lineup ? teamOrPlayer : getTeamForPlayer(teamOrPlayer);
    if (!team || !matchStats[type]) {
        return;
    }
    matchStats[type][team.id] = (matchStats[type][team.id] || 0) + 1;
}

function getMatchStat(type, team) {
    return team && matchStats[type] ? matchStats[type][team.id] || 0 : 0;
}

function setDarkMode(isDark) {
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    themeToggleButton.setAttribute("aria-pressed", isDark ? "true" : "false");
    themeToggleButton.textContent = isDark ? "Day mode" : "Night mode";
}

themeToggleButton.addEventListener("click", function() {
    setDarkMode(themeToggleButton.getAttribute("aria-pressed") !== "true");
    writeProfile();
});
setDarkMode(readProfile().theme !== "light");

// posición del jugador para mostrar (los datos siguen usando Q, D, M y A)
var positionLabels = { Q: "GK", D: "DEF", M: "MID", A: "FWD" };

function getPositionLabel(position) {
    return positionLabels[position] || position || "—";
}

function getSelectedKit(team) {
    return team.jersey[selectedKitTypes[team.id] || "home-kit"];
}

function getTeamEnergy(team) {
    var groups = {
        defense: { label: "Defense", total: 0, count: 0 },
        midfield: { label: "Midfield", total: 0, count: 0 },
        attack: { label: "Attack", total: 0, count: 0 }
    };
    var positionGroups = { D: "defense", Q: "defense", M: "midfield", A: "attack" };

    team.lineup.forEach(function(player) {
        var group = groups[positionGroups[player.position]];
        var energy = Number(getNaturalEnergy(player));
        if (group && Number.isFinite(energy)) {
            group.total += energy;
            group.count += 1;
        }
    });

    return Object.keys(groups).map(function(groupName) {
        var group = groups[groupName];
        return {
            label: group.label,
            value: group.count ? Math.ceil(group.total / group.count * 10) : 40
        };
    });
}

// barras de energía de un equipo. Sin equipo, quedan las pistas vacías (para reservar el lugar);
// ghostTeam dibuja detrás, en un tono apenas más claro que la pista, la energía de otro equipo
function createTeamEnergy(team, ghostTeam) {
    var energy = document.createElement("div");
    energy.className = "wizard-team-energy";
    energy.setAttribute("aria-label", team ? "Energy of " + team.name : "Energy");
    var toWidth = function(groupValue) {
        var value = Math.max(40, Math.min(groupValue, 100));
        return ((value - 40) / 60 * 100) + "%";
    };
    var ghostGroups = ghostTeam ? getTeamEnergy(ghostTeam) : null;
    var groups = team ? getTeamEnergy(team) : getTeamEnergy({ lineup: [] }).map(function(group) {
        return { label: group.label, value: null };
    });

    groups.forEach(function(group, groupIndex) {
        var row = document.createElement("div");
        row.className = "wizard-energy-row";
        var label = document.createElement("span");
        label.textContent = group.label;
        var track = document.createElement("div");
        track.className = "wizard-energy-track";
        track.setAttribute("role", "meter");
        track.setAttribute("aria-label", group.label);
        if (ghostGroups) {
            var ghost = document.createElement("div");
            ghost.className = "wizard-energy-ghost";
            ghost.style.width = toWidth(ghostGroups[groupIndex].value);
            track.appendChild(ghost);
        }
        if (group.value !== null) {
            var value = Math.max(40, Math.min(group.value, 100));
            track.setAttribute("aria-valuemin", "40");
            track.setAttribute("aria-valuemax", "100");
            track.setAttribute("aria-valuenow", String(value));
            var fill = document.createElement("div");
            fill.className = "wizard-energy-fill";
            fill.style.width = toWidth(group.value);
            track.appendChild(fill);
        }
        row.appendChild(label);
        row.appendChild(track);
        energy.appendChild(row);
    });

    return energy;
}

function advanceTeamSelection() {
    var previewTeam = tournamentTeams.find(function(team) {
        return team.id === previewTeamId;
    });
    if (!previewTeam) {
        return;
    }

    if (teamSelectionSide === 1 && selectedTeamIds[0] === previewTeam.id) {
        return;
    }

    var replacedTeamId = selectedTeamIds[teamSelectionSide];
    selectedTeamIds[teamSelectionSide] = previewTeam.id;

    if (replacedTeamId && replacedTeamId !== previewTeam.id &&
        selectedTeamIds.indexOf(replacedTeamId) === -1) {
        delete selectedKitTypes[replacedTeamId];
        delete selectedSquads[replacedTeamId];
    }

    teamSelectionSide = teamSelectionSide === 0 ? 1 : 2;
    previewTeamId = null;
    // confirmado el segundo equipo, se pasa directo a elegir camisetas
    if (teamSelectionSide === 2 && selectedTeamIds[0] && selectedTeamIds[1]) {
        wizardStep = 3;
        preMatchPanel = null;
    }
    renderPreMatchWizard();
}

function addCupTeam(teamId) {
    if (cupTeamSlots.indexOf(teamId) !== -1) {
        return false;
    }

    var emptySlots = [];
    cupTeamSlots.forEach(function(slotTeamId, index) {
        if (!slotTeamId) {
            emptySlots.push(index);
        }
    });
    if (!emptySlots.length) {
        return false;
    }

    var randomSlot = emptySlots[Math.floor(Math.random() * emptySlots.length)];
    cupTeamSlots[randomSlot] = teamId;
    return true;
}

function createCupSchedule() {
    var rotatingTeams = cupTeamSlots.slice();
    var matches = [];
    var rounds = rotatingTeams.length - 1;
    var matchesPerRound = rotatingTeams.length / 2;

    for (var round = 0; round < rounds; round++) {
        for (var pair = 0; pair < matchesPerRound; pair++) {
            matches.push({
                id: "round-" + (round + 1) + "-match-" + (pair + 1),
                round: round + 1,
                homeTeamId: rotatingTeams[pair],
                awayTeamId: rotatingTeams[rotatingTeams.length - 1 - pair],
                result: null
            });
        }

        rotatingTeams = [
            rotatingTeams[0],
            rotatingTeams[rotatingTeams.length - 1]
        ].concat(rotatingTeams.slice(1, rotatingTeams.length - 1));
    }

    return matches;
}

// copas disponibles en el apartado Copa, en el orden en que se muestran
function getCupCompetitions() {
    var competitions = tournamentConfig.competitions;
    return [
        competitions.konamiCup, competitions.kirinCup, competitions.europeCup,
        competitions.americaCup, competitions.africaCup, competitions.asiaCup
    ].filter(Boolean);
}

// la Kirin Cup (clubes) es la copa final: va última en la lista y se destraba
// recién cuando P1 ganó todas las demás copas
function isFinalCup(cup) {
    return Boolean(cup) && cup === tournamentConfig.competitions.konamiCup;
}

function isFinalCupUnlocked() {
    return getCupCompetitions().every(function(cup) {
        return isFinalCup(cup) || Boolean(vaultUnlockedCups[cup.id]);
    });
}

// equipos especiales (region "especial"): ocultos hasta que P1 gane todas las copas, Kirin incluida
function areSpecialTeamsUnlocked() {
    return getCupCompetitions().every(function(cup) {
        return Boolean(vaultUnlockedCups[cup.id]);
    });
}

function isLockedSpecialTeam(team) {
    return Boolean(team) && team.region === "especial" && !areSpecialTeamsUnlocked();
}

function getSelectedCup() {
    return getCupCompetitions().find(function(cup) {
        return cup.id === selectedCompetitionId;
    }) || null;
}

// true si la copa elegida es de eliminación directa (Kirin y las continentales)
function isEliminationCupSelected() {
    var cup = getSelectedCup();
    return Boolean(cup) && cup.format === tournamentConfig.formats.elimination;
}

// equipos que pueden jugar la copa: si define regiones, solo los de esas regiones
function getCupTeamPool(cup) {
    return tournamentTeams.filter(function(team) {
        return !cup || !cup.regions || cup.regions.indexOf(team.region) !== -1;
    });
}

function startCupSelection(cup) {
    selectedCompetitionId = cup.id;
    cupTeamSlots = [];
    for (var slotIndex = 0; slotIndex < cup.teamCount; slotIndex++) {
        cupTeamSlots.push(null);
    }
    cupPlayerTeamId = null;
    cupStarted = false;
    teamGridPage = 0;
    previewTeamId = null;
    wizardStep = 5;
    renderPreMatchWizard();
}

// slots y playerTeamId opcionales: sin argumentos usa la copa; Story pasa los suyos (Home Cup)
function createKirinBracket(slots, playerTeamId) {
    var cupTeamSlots = slots || window.cupTeamSlots;
    var cupPlayerTeamId = slots ? playerTeamId : window.cupPlayerTeamId;
    var roundCount = Math.log2(cupTeamSlots.length);
    var rounds = [];
    var roundNames = ["Round of 16", "Quarter-finals", "Semi-finals", "Final"];
    // los nombres se cuentan desde la final: con 8 equipos arranca en cuartos, con 16 en octavos
    var roundNameOffset = roundNames.length - roundCount;

    for (var roundIndex = 0; roundIndex < roundCount; roundIndex++) {
        var matchesInRound = cupTeamSlots.length / Math.pow(2, roundIndex + 1);
        var round = {
            name: roundNames[roundIndex + roundNameOffset] || "Round " + (roundIndex + 1),
            matches: []
        };
        for (var matchIndex = 0; matchIndex < matchesInRound; matchIndex++) {
            var homeTeamId = null;
            var awayTeamId = null;
            if (roundIndex === 0) {
                homeTeamId = cupTeamSlots[matchIndex * 2];
                awayTeamId = cupTeamSlots[matchIndex * 2 + 1];
                if (awayTeamId === cupPlayerTeamId) {
                    var swapTeamId = homeTeamId;
                    homeTeamId = awayTeamId;
                    awayTeamId = swapTeamId;
                }
            }
            round.matches.push({
                id: "round-" + (roundIndex + 1) + "-match-" + (matchIndex + 1),
                round: roundIndex + 1,
                homeTeamId: homeTeamId,
                awayTeamId: awayTeamId,
                sourceMatchIndexes: roundIndex === 0
                    ? null
                    : [matchIndex * 2, matchIndex * 2 + 1],
                result: null
            });
        }
        rounds.push(round);
    }

    return rounds;
}

function getKirinTeam(teamId) {
    return tournamentTeams.find(function(team) {
        return team.id === teamId;
    });
}

function simulateKirinMatch(match) {
    var homeGoalRoll = Math.random();
    var awayGoalRoll = Math.random();
    var homeGoals = homeGoalRoll < 0.3 ? 0
        : homeGoalRoll < 0.7 ? 1
            : homeGoalRoll < 0.9 ? 2 : 3;
    var awayGoals = awayGoalRoll < 0.3 ? 0
        : awayGoalRoll < 0.7 ? 1
            : awayGoalRoll < 0.9 ? 2 : 3;
    var tied = homeGoals === awayGoals;
    var winnerTeamId = tied
        ? Math.random() < 0.5 ? match.homeTeamId : match.awayTeamId
        : homeGoals > awayGoals ? match.homeTeamId : match.awayTeamId;
    match.result = {
        homeGoals: homeGoals,
        awayGoals: awayGoals,
        winnerTeamId: winnerTeamId,
        shootout: tied,
        simulated: true
    };
}

function advanceKirinBracket() {
    for (var roundIndex = 0; roundIndex < kirinRounds.length; roundIndex++) {
        var round = kirinRounds[roundIndex];
        if (roundIndex > 0) {
            var previousRound = kirinRounds[roundIndex - 1];
            round.matches.forEach(function(match) {
                if (match.homeTeamId && match.awayTeamId) {
                    return;
                }
                var homeSource = previousRound.matches[match.sourceMatchIndexes[0]];
                var awaySource = previousRound.matches[match.sourceMatchIndexes[1]];
                if (homeSource.result && awaySource.result) {
                    match.homeTeamId = homeSource.result.winnerTeamId;
                    match.awayTeamId = awaySource.result.winnerTeamId;
                    if (match.awayTeamId === cupPlayerTeamId) {
                        var swapTeamId = match.homeTeamId;
                        match.homeTeamId = match.awayTeamId;
                        match.awayTeamId = swapTeamId;
                    }
                }
            });
        }

        var unresolvedPlayerMatch = false;
        round.matches.forEach(function(match) {
            if (match.result || !match.homeTeamId || !match.awayTeamId) {
                return;
            }
            if (match.homeTeamId === cupPlayerTeamId ||
                match.awayTeamId === cupPlayerTeamId) {
                unresolvedPlayerMatch = true;
                return;
            }
            simulateKirinMatch(match);
        });

        if (unresolvedPlayerMatch || round.matches.some(function(match) {
            return !match.result;
        })) {
            return;
        }
    }
}

function getCupStandings() {
    var standingsByTeamId = {};
    cupTeamSlots.forEach(function(teamId, index) {
        var team = tournamentTeams.find(function(candidate) {
            return candidate.id === teamId;
        });
        if (!team) {
            return;
        }

        standingsByTeamId[teamId] = {
            team: team,
            initialPosition: index,
            played: 0,
            won: 0,
            drawn: 0,
            lost: 0,
            goalsFor: 0,
            goalsAgainst: 0,
            goalDifference: 0,
            points: 0
        };
    });

    cupMatches.forEach(function(match) {
        if (!match.result) {
            return;
        }

        var home = standingsByTeamId[match.homeTeamId];
        var away = standingsByTeamId[match.awayTeamId];
        var homeGoals = Number(match.result.homeGoals);
        var awayGoals = Number(match.result.awayGoals);
        if (!home || !away || !Number.isInteger(homeGoals) ||
            !Number.isInteger(awayGoals) || homeGoals < 0 || awayGoals < 0) {
            return;
        }

        home.played += 1;
        away.played += 1;
        home.goalsFor += homeGoals;
        home.goalsAgainst += awayGoals;
        away.goalsFor += awayGoals;
        away.goalsAgainst += homeGoals;
        if (homeGoals > awayGoals) {
            home.won += 1;
            away.lost += 1;
            home.points += tournamentConfig.formatRules[
                tournamentConfig.formats.roundRobin
            ].points.win;
            away.points += tournamentConfig.formatRules[
                tournamentConfig.formats.roundRobin
            ].points.loss;
        } else if (homeGoals < awayGoals) {
            away.won += 1;
            home.lost += 1;
            away.points += tournamentConfig.formatRules[
                tournamentConfig.formats.roundRobin
            ].points.win;
            home.points += tournamentConfig.formatRules[
                tournamentConfig.formats.roundRobin
            ].points.loss;
        } else {
            home.drawn += 1;
            away.drawn += 1;
            home.points += tournamentConfig.formatRules[
                tournamentConfig.formats.roundRobin
            ].points.draw;
            away.points += tournamentConfig.formatRules[
                tournamentConfig.formats.roundRobin
            ].points.draw;
        }
    });

    return Object.keys(standingsByTeamId).map(function(teamId) {
        var standing = standingsByTeamId[teamId];
        standing.goalDifference = standing.goalsFor - standing.goalsAgainst;
        return standing;
    }).sort(function(first, second) {
        return second.points - first.points ||
            second.goalDifference - first.goalDifference ||
            second.goalsFor - first.goalsFor ||
            first.initialPosition - second.initialPosition;
    });
}

// ---- Vault: una tarjeta por copa, oculta hasta que P1 la gana ----
// por ahora solo en memoria (se pierde al recargar); el guardado se define después
var vaultUnlockedCups = readProfile().vault.reduce(function(unlocked, cupId) {
    unlocked[cupId] = true;
    return unlocked;
}, {});

// campeón de la copa actual, o null si todavía no terminó
function getCupChampionId() {
    if (isEliminationCupSelected()) {
        var finalRound = kirinRounds.length ? kirinRounds[kirinRounds.length - 1] : null;
        var finalMatch = finalRound && finalRound.matches[0];
        return finalMatch && finalMatch.result ? finalMatch.result.winnerTeamId || null : null;
    }
    if (!cupMatches.length || cupMatches.some(function(match) {
        return !match.result;
    })) {
        return null;
    }
    var leader = getCupStandings()[0];
    return leader && leader.team ? leader.team.id : null;
}

// si P1 ganó la copa actual, su tarjeta del Vault queda descubierta para siempre
function checkVaultUnlock() {
    var cup = getSelectedCup();
    if (cup && cupPlayerTeamId && getCupChampionId() === cupPlayerTeamId && !vaultUnlockedCups[cup.id]) {
        vaultUnlockedCups[cup.id] = true;
        writeProfile();
    }
}

function renderSaveLoad(list) {
    var status = document.createElement("p");
    status.className = "wizard-save-status";
    status.setAttribute("aria-live", "polite");
    var savedCupName = getProfileCupName();
    var wonCount = Object.keys(vaultUnlockedCups).length;
    status.textContent = (savedCupName ? "Saved cup: " + savedCupName : "No cup in progress") +
        " · " + wonCount + " of " + getCupCompetitions().length + " cups won.";

    // guardar: copiar el código del perfil
    var copyButton = document.createElement("button");
    copyButton.type = "button";
    copyButton.className = "wizard-nav-button primary wizard-save-button";
    copyButton.textContent = "Copy save code";
    var codeBox = document.createElement("textarea");
    codeBox.className = "wizard-save-code hidden";
    codeBox.readOnly = true;
    codeBox.rows = 3;
    codeBox.setAttribute("aria-label", "Save code");
    copyButton.addEventListener("click", function() {
        writeProfile();
        var code = createProfileCode();
        if (!code) {
            status.textContent = "The save code couldn't be generated.";
            return;
        }
        codeBox.value = code;
        codeBox.classList.remove("hidden");
        copyTextToClipboard(code, function(copied) {
            status.textContent = copied
                ? "✓ Save code copied. Paste it in Load to continue in another session."
                : "Couldn't copy: select the code and copy it manually.";
            if (!copied) {
                codeBox.focus();
                codeBox.select();
            }
        });
    });

    // cargar: pegar un código (de perfil, o un código de copa de los anteriores)
    var loadInput = document.createElement("textarea");
    loadInput.className = "wizard-save-code";
    loadInput.rows = 3;
    loadInput.placeholder = "Paste a save code here";
    loadInput.setAttribute("aria-label", "Save code to load");
    loadInput.spellcheck = false;
    loadInput.autocomplete = "off";
    var loadButton = document.createElement("button");
    loadButton.type = "button";
    loadButton.className = "wizard-nav-button wizard-save-button";
    loadButton.textContent = "Load";
    loadButton.addEventListener("click", function() {
        var profile = decodeProfileCode(loadInput.value);
        if (!profile) {
            // compatibilidad: un código de copa suelto (W62 / W63) carga solo la copa
            var legacyCup = decodeTournamentCode(loadInput.value);
            if (legacyCup) {
                var current = readProfile();
                profile = { theme: current.theme, vault: current.vault, cup: legacyCup };
            }
        }
        if (!profile || !applyProfile(profile)) {
            status.textContent = "This code isn't valid. Check that it's complete and copied correctly.";
            return;
        }
        renderPreMatchWizard();
    });

    list.appendChild(copyButton);
    list.appendChild(codeBox);
    list.appendChild(loadInput);
    list.appendChild(loadButton);
    list.appendChild(status);
}

// Story: elegir el único equipo de P1, con la misma grilla y vista previa que la copa.
// "Start story" todavía no arranca nada: el modo está sin armar.
// panel de la historia: pestañas arriba; al tocar una, el contenido cambia abajo sin salir de la pantalla
function renderStoryPanel() {
    saveStoryProgress();
    var dashboard = document.createElement("section");
    dashboard.className = "wizard-cup-dashboard story-dashboard";
    dashboard.setAttribute("aria-label", "Story");

    var tabs = document.createElement("div");
    tabs.className = "wizard-cup-tabs story-tabs";
    tabs.setAttribute("role", "tablist");
    tabs.setAttribute("aria-label", "Sections of the story");
    var activeButton = null;
    STORY_TABS.forEach(function(tab) {
        var isActive = storyActiveTab === tab.id;
        var button = document.createElement("button");
        button.type = "button";
        button.className = "wizard-cup-tab";
        button.id = "story-tab-" + tab.id;
        button.setAttribute("role", "tab");
        button.setAttribute("aria-selected", isActive ? "true" : "false");
        button.setAttribute("aria-controls", "story-tab-panel");
        button.tabIndex = isActive ? 0 : -1;
        button.textContent = tab.label;
        button.addEventListener("click", function() {
            storyActiveTab = tab.id;
            renderPreMatchWizard();
        });
        if (isActive) {
            activeButton = button;
        }
        tabs.appendChild(button);
    });
    dashboard.appendChild(tabs);

    var panel = document.createElement("div");
    panel.id = "story-tab-panel";
    panel.className = "wizard-cup-tab-panel";
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", "story-tab-" + storyActiveTab);
    // contrato del DT arriba de cada pestaña; al cerrarse, el aviso de renovación o despido
    if (storyContract) {
        var contractNote = document.createElement("p");
        contractNote.className = "story-contract";
        contractNote.textContent = storyContractFired
            ? "You're fired: the objective wasn't met. Choose a new club."
            : storyContractNotice === "renewed"
                ? "Objective met: contract renewed for " + window.storyContracts.seasons + " seasons. You can also change club."
                : "Contract: " + getStoryContractLabel();
        contractNote.classList.toggle("is-alert", storyContractFired);
        panel.appendChild(contractNote);
    }
    // contenido de cada apartado: por ahora solo My Team tiene algo
    if (storyActiveTab === "my-team") {
        renderStoryMyTeam(panel);
    } else if (storyActiveTab === "calendar") {
        renderStoryCalendar(panel);
    } else if (storyActiveTab === "league") {
        renderStoryLeague(panel);
    } else if (storyActiveTab === "home-cup") {
        renderStoryHomeCup(panel);
    } else if (storyActiveTab === "champions-cup") {
        renderStoryChampionsCup(panel);
    } else if (storyActiveTab === "constelation-cup") {
        appendStoryNextSeasonNote(panel);
        renderKirinBracket(panel, storyNextSeason ? storyNextSeason.letdown : storyLetdownCupRounds,
            storyTeamId, "Constelation Cup");
    } else if (storyActiveTab === "transfers") {
        renderStoryTransfers(panel);
    }
    dashboard.appendChild(panel);
    dashboard.appendChild(createStoryNextMatchBar());
    wizardContent.appendChild(dashboard);

    // en mobile la fila se desliza: centrar la pestaña activa
    if (activeButton) {
        tabs.scrollLeft = activeButton.offsetLeft - (tabs.clientWidth - activeButton.offsetWidth) / 2;
    }
}

// My Team: la plantilla (titulares y suplentes) y abajo Stats, vacío por ahora
// Transfers: buscador de jugadores de los otros clubes, con filtros por posición, energía y nombre
// (el nombre filtra desde la 4.ª letra). Los filtros se recuerdan al cambiar de pestaña.
var storyTransferFilters = { position: "", energy: 0, name: "" };
var STORY_TRANSFER_MIN_CHARS = 4;
var STORY_TRANSFER_MAX_RESULTS = 50;
var STORY_TRANSFER_ENERGY_STEPS = [0, 4, 5, 6, 7, 8, 9];

function normalizeStorySearch(text) {
    return String(text || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

function getStoryTransferPrice(player) {
    return window.getStoryPlayerPrice(getNaturalEnergy(player), player.position);
}

// jugadores que cumplen los filtros, del más caro al más barato
function findStoryTransferPlayers(filters) {
    var name = normalizeStorySearch(filters.name);
    var useName = name.length >= STORY_TRANSFER_MIN_CHARS;
    var results = [];
    tournamentTeams.forEach(function(team) {
        if (team.id === storyTeamId || team.region === "especial") {
            return;
        }
        (team.lineup || []).concat(team.substitutes || []).forEach(function(player) {
            var price = getStoryTransferPrice(player);
            if ((filters.position && player.position !== filters.position) ||
                (filters.energy && getNaturalEnergy(player) !== filters.energy) ||
                (useName && normalizeStorySearch(player.name).indexOf(name) === -1)) {
                return;
            }
            results.push({ player: player, team: team, price: price });
        });
    });
    results.sort(function(a, b) {
        return b.price - a.price || a.player.name.localeCompare(b.player.name);
    });
    return results;
}

function renderStoryTransferResults(container) {
    container.textContent = "";
    var filters = storyTransferFilters;
    var typed = normalizeStorySearch(filters.name).length;
    var results = findStoryTransferPlayers(filters);
    var note = document.createElement("p");
    note.className = "story-league-note";
    note.textContent = typed > 0 && typed < STORY_TRANSFER_MIN_CHARS
        ? "Type at least " + STORY_TRANSFER_MIN_CHARS + " letters to search by name."
        : results.length + (results.length === 1 ? " player" : " players") +
            (results.length > STORY_TRANSFER_MAX_RESULTS ? " · showing the first " + STORY_TRANSFER_MAX_RESULTS : "");
    container.appendChild(note);
    if (!results.length) {
        return;
    }
    var table = document.createElement("table");
    table.className = "wizard-cup-table story-squad-table story-transfer-table";
    var header = document.createElement("thead");
    var headerRow = document.createElement("tr");
    ["Pos.", "Player", "Club", "Energy", "Price"].forEach(function(label) {
        var cell = document.createElement("th");
        cell.scope = "col";
        cell.textContent = label;
        headerRow.appendChild(cell);
    });
    header.appendChild(headerRow);
    table.appendChild(header);
    var body = document.createElement("tbody");
    results.slice(0, STORY_TRANSFER_MAX_RESULTS).forEach(function(item) {
        var row = document.createElement("tr");
        [getPositionLabel(item.player.position), item.player.name, item.team.name,
            getNaturalEnergy(item.player), item.price + window.storyPlayerPrices.currency].forEach(function(value, columnIndex) {
            var cell = document.createElement("td");
            cell.textContent = String(value);
            if (columnIndex === 1) {
                cell.className = "wizard-cup-team-name";
            }
            row.appendChild(cell);
        });
        body.appendChild(row);
    });
    table.appendChild(body);
    container.appendChild(table);
}

// fila de botones de filtro (se recorren con flechas / cruz como cualquier botón)
function createStoryTransferChips(label, options, selectedValue, onPick) {
    var group = document.createElement("div");
    group.className = "story-transfer-filter";
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", label);
    var title = document.createElement("span");
    title.className = "story-transfer-filter-label";
    title.textContent = label;
    group.appendChild(title);
    options.forEach(function(option) {
        var chip = document.createElement("button");
        chip.type = "button";
        chip.className = "wizard-choice story-transfer-chip";
        chip.textContent = option.label;
        chip.setAttribute("aria-pressed", option.value === selectedValue ? "true" : "false");
        chip.addEventListener("click", function() {
            onPick(option.value);
            renderPreMatchWizard();
        });
        group.appendChild(chip);
    });
    return group;
}

function renderStoryTransfers(panel) {
    renderStoryTransferRound(panel);
    var filters = storyTransferFilters;
    var search = document.createElement("input");
    search.type = "search";
    search.className = "story-transfer-search";
    search.placeholder = "Search players by name";
    search.setAttribute("aria-label", "Search players by name");
    search.autocomplete = "off";
    search.value = filters.name;
    panel.appendChild(search);

    panel.appendChild(createStoryTransferChips("Position",
        [{ label: "All", value: "" }].concat(["Q", "D", "M", "A"].map(function(code) {
            return { label: getPositionLabel(code), value: code };
        })),
        filters.position,
        function(value) {
            filters.position = value;
        }));
    panel.appendChild(createStoryTransferChips("Energy",
        STORY_TRANSFER_ENERGY_STEPS.map(function(step) {
            return { label: step ? String(step) : "All", value: step };
        }),
        filters.energy,
        function(value) {
            filters.energy = value;
        }));

    var results = document.createElement("div");
    results.className = "story-transfer-results";
    results.setAttribute("aria-live", "polite");
    panel.appendChild(results);
    renderStoryTransferResults(results);
    // el nombre solo redibuja la lista, así no se pierde el foco del campo
    search.addEventListener("input", function() {
        filters.name = search.value;
        renderStoryTransferResults(results);
    });
}

function renderStoryMyTeam(panel) {
    var team = tournamentTeams.find(function(candidate) {
        return candidate.id === storyTeamId;
    });
    if (!team) {
        return;
    }

    var squadHeading = document.createElement("h3");
    squadHeading.className = "story-section-heading";
    squadHeading.textContent = "Squad";
    panel.appendChild(squadHeading);

    var table = document.createElement("table");
    table.className = "wizard-cup-table story-squad-table";
    var header = document.createElement("thead");
    var headerRow = document.createElement("tr");
    ["Pos.", "Player", "Energy"].forEach(function(label) {
        var cell = document.createElement("th");
        cell.scope = "col";
        cell.textContent = label;
        headerRow.appendChild(cell);
    });
    header.appendChild(headerRow);
    table.appendChild(header);

    var body = document.createElement("tbody");
    var groups = [
        { label: "Starters", players: team.lineup || [] },
        { label: "Substitutes", players: team.substitutes || [] }
    ];
    groups.forEach(function(group) {
        if (!group.players.length) {
            return;
        }
        var groupRow = document.createElement("tr");
        groupRow.className = "story-squad-group";
        var groupCell = document.createElement("th");
        groupCell.scope = "colgroup";
        groupCell.colSpan = 3;
        groupCell.textContent = group.label;
        groupRow.appendChild(groupCell);
        body.appendChild(groupRow);

        group.players.forEach(function(player) {
            var row = document.createElement("tr");
            [getPositionLabel(player.position), player.name, player.energy].forEach(function(value, columnIndex) {
                var cell = document.createElement("td");
                cell.textContent = String(value);
                if (columnIndex === 1) {
                    cell.className = "wizard-cup-team-name";
                }
                row.appendChild(cell);
            });
            body.appendChild(row);
        });
    });
    table.appendChild(body);
    panel.appendChild(table);

    var statsHeading = document.createElement("h3");
    statsHeading.className = "story-section-heading";
    statsHeading.textContent = "Stats";
    panel.appendChild(statsHeading);
    // Stats: vacío por ahora
}

// Calendar: 32 días. Columnas: día, competencia (ej. "L" liga), rival y resultado (W / T / L).
// Por ahora solo los números: el resto se llena cuando exista el calendario de la historia.
var STORY_CALENDAR_SLOTS = 32;

// días fijos del calendario (32 días por temporada, sin rival todavía):
//   F amistosos: 1, 2
//   H Home Cup: 3, 13, 23 (cuartos, semis, final)
//   L liga: 4, 6, 8 ... 30, día por medio sin cortes (14 fechas)
//   C copa internacional (Champions y Constellation el mismo día): 7, 9, 11 grupos (la primera
//     ronda de la Constellation cae en uno de estos), 17 cuartos, 21 semis, 27 final
//   T mercado de pases: 31, 32
//   libres: 5, 15, 19, 25, 29
var STORY_FRIENDLY_DAYS = [1, 2];
var STORY_HOME_CUP_DAYS = [3, 13, 23];
var STORY_LEAGUE_DAYS = [4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30];
var STORY_CONTINENTAL_CUP_DAYS = [7, 9, 11, 17, 21, 27];
var STORY_TRANSFER_DAYS = [31, 32];

function getStoryDayCompetition(day) {
    var codes = storyCompetitionCodes;
    if (STORY_FRIENDLY_DAYS.indexOf(day) !== -1) {
        return codes.friendly;
    }
    if (STORY_HOME_CUP_DAYS.indexOf(day) !== -1) {
        return codes.homeCup;
    }
    if (STORY_LEAGUE_DAYS.indexOf(day) !== -1) {
        return codes.league;
    }
    if (STORY_CONTINENTAL_CUP_DAYS.indexOf(day) !== -1) {
        return codes.internationalCup;
    }
    if (STORY_TRANSFER_DAYS.indexOf(day) !== -1) {
        return codes.transferMarket;
    }
    return null;
}

function createStoryCalendar() {
    var calendar = [];
    for (var day = 1; day <= STORY_CALENDAR_SLOTS; day++) {
        var competition = getStoryDayCompetition(day);
        calendar.push(competition
            ? { competition: competition, opponentId: null, result: null }
            : null);
    }
    return calendar;
}

function renderStoryCalendar(panel) {
    var table = document.createElement("table");
    table.className = "wizard-cup-table story-calendar-table";
    var header = document.createElement("thead");
    var headerRow = document.createElement("tr");
    ["Day", "Comp.", "Opponent", "Res."].forEach(function(label) {
        var cell = document.createElement("th");
        cell.scope = "col";
        cell.textContent = label;
        headerRow.appendChild(cell);
    });
    header.appendChild(headerRow);
    table.appendChild(header);

    var body = document.createElement("tbody");
    for (var slot = 1; slot <= STORY_CALENDAR_SLOTS; slot++) {
        var row = document.createElement("tr");
        var fixture = storyCalendar[slot - 1] || null;
        var opponent = fixture && getStoryTeam(fixture.opponentId);
        // día reservado para una competencia en la que P1 no juega (no clasificó o quedó eliminado):
        // se muestra la letra igual, atenuada
        var reservedCompetition = fixture ? null : getStoryDayCompetition(slot);
        if (reservedCompetition) {
            row.className = "is-reserved-day";
        }
        [
            String(slot),
            fixture ? fixture.competition || "" : reservedCompetition || "",
            opponent ? opponent.name : "",
            fixture ? fixture.result || "" : ""
        ].forEach(function(value, columnIndex) {
            var cell = document.createElement("td");
            cell.textContent = value;
            if (columnIndex === 2) {
                cell.className = "wizard-cup-team-name";
            }
            // resultado W / T / L como dato, para pintarlo desde el CSS
            if (columnIndex === 3 && value) {
                cell.setAttribute("data-result", value);
            }
            row.appendChild(cell);
        });
        body.appendChild(row);
    }
    table.appendChild(body);
    panel.appendChild(table);
}

// League: tabla de la liga del país del equipo de P1 (misma region), ordenada por puntos.
// Solo posición, equipo y puntos a la vista; a igual puntaje desempatan (ocultos) la diferencia de gol,
// los goles a favor y el orden de teams.js.
function renderStoryLeague(panel) {
    var storyTeam = getStoryTeam(storyTeamId);
    if (!storyTeam) {
        return;
    }
    // solo la liga que juega P1 (las demás ligas no se muestran), con su nombre arriba
    var leagueHeading = document.createElement("h3");
    leagueHeading.className = "story-section-heading";
    // la liga en juego (tras un cambio de club en el mercado, sigue siendo la del club anterior hasta el sorteo)
    var leagueTeam = storyLeague && storyLeague.teamIds && getStoryTeam(storyLeague.teamIds[0]);
    leagueHeading.textContent = getStoryLeagueName((leagueTeam || storyTeam).region);
    panel.appendChild(leagueHeading);
    var standings = getStoryLeagueStandings();
    // desde el día 31 la tabla es final: se marca a qué copa va cada uno
    var isClosed = storyLeaguesClosedSeason === storyCurrentSeason;
    var qualification = window.storyQualification;
    if (isClosed) {
        var closedNote = document.createElement("p");
        closedNote.className = "story-league-note";
        closedNote.textContent = "Final standings · this season";
        panel.appendChild(closedNote);
    }

    var table = document.createElement("table");
    table.className = "wizard-cup-table story-league-table";
    var header = document.createElement("thead");
    var headerRow = document.createElement("tr");
    (isClosed ? ["Pos.", "Team", "Pts", "Cup"] : ["Pos.", "Team", "Pts"]).forEach(function(label) {
        var cell = document.createElement("th");
        cell.scope = "col";
        cell.textContent = label;
        headerRow.appendChild(cell);
    });
    header.appendChild(headerRow);
    table.appendChild(header);

    var body = document.createElement("tbody");
    standings.forEach(function(standing, position) {
        var row = document.createElement("tr");
        if (standing.team.id === storyTeam.id) {
            row.className = "is-story-team";
        }
        var values = [position + 1, standing.team.name, standing.points];
        if (isClosed) {
            values.push(qualification.league.championsCup.indexOf(position + 1) !== -1
                ? "Champions"
                : qualification.league.constellationCupFirstRound.indexOf(position + 1) !== -1
                    ? "Constellation"
                    : "");
        }
        values.forEach(function(value, columnIndex) {
            var cell = document.createElement("td");
            cell.textContent = String(value);
            if (columnIndex === 1) {
                cell.className = "wizard-cup-team-name";
            }
            row.appendChild(cell);
        });
        body.appendChild(row);
    });
    table.appendChild(body);
    panel.appendChild(table);
}

// Home Cup: los equipos de la liga de P1 en orden aleatorio, así P1 cae en un lugar al azar del cuadro.
// Necesita 8 equipos (potencia de 2); si la liga no los tiene (ej. un especial), no hay copa.
var STORY_HOME_CUP_TEAMS = 8;

function createStoryHomeCup() {
    var storyTeam = getStoryTeam(storyTeamId);
    if (!storyTeam) {
        return [];
    }
    var slots = tournamentTeams.filter(function(team) {
        return team.region === storyTeam.region;
    }).map(function(team) {
        return team.id;
    });
    if (slots.length !== STORY_HOME_CUP_TEAMS) {
        return [];
    }
    for (var index = slots.length - 1; index > 0; index--) {
        var swapIndex = Math.floor(Math.random() * (index + 1));
        var swapTeamId = slots[index];
        slots[index] = slots[swapIndex];
        slots[swapIndex] = swapTeamId;
    }
    return createKirinBracket(slots, storyTeam.id);
}

// desde el día 32 las pestañas de copa muestran el sorteo de la temporada siguiente
function appendStoryNextSeasonNote(panel) {
    if (!storyNextSeason) {
        return;
    }
    var note = document.createElement("p");
    note.className = "story-league-note";
    note.textContent = "Next season draw · season " + (storyCurrentSeason + 1);
    panel.appendChild(note);
}

function renderStoryHomeCup(panel) {
    appendStoryNextSeasonNote(panel);
    var rounds = storyNextSeason ? storyNextSeason.homeCup : storyHomeCupRounds;
    if (!rounds.length) {
        var empty = document.createElement("p");
        empty.className = "wizard-cup-empty-state";
        empty.textContent = "No Home Cup for this team.";
        panel.appendChild(empty);
        return;
    }
    renderKirinBracket(panel, rounds, storyTeamId, "Home Cup");
}

// Champions Cup: formato "round-elimination" de match-config.js. teamIds: los 16 clasificados (en el
// orden del sorteo) o null para dejarla vacía. Grupos de 4 a una rueda (3 fechas); los cuartos se arman
// con los cruces 1A-2B, 1B-2A... al terminar los grupos (completeStoryGroupStage).
function createStoryChampionsCup(teamIds) {
    var rules = tournamentConfig.formatRules[tournamentConfig.formats.roundElimination];
    var groups = [];
    for (var groupIndex = 0; groupIndex < rules.groupCount; groupIndex++) {
        var groupTeamIds = [];
        for (var slot = 0; slot < rules.teamsPerGroup; slot++) {
            groupTeamIds.push(teamIds ? teamIds[groupIndex * rules.teamsPerGroup + slot] || null : null);
        }
        groups.push({ name: String.fromCharCode(65 + groupIndex), teamIds: groupTeamIds });
    }
    // fechas de grupo: todos contra todos a una rueda entre los 4 del grupo
    var groupPairings = [[[0, 1], [2, 3]], [[0, 2], [1, 3]], [[0, 3], [1, 2]]];
    var groupRounds = groupPairings.map(function(pairs, roundIndex) {
        var matches = [];
        groups.forEach(function(group, groupIndex) {
            pairs.forEach(function(pair) {
                if (group.teamIds[pair[0]] && group.teamIds[pair[1]]) {
                    matches.push({
                        id: "group-" + group.name + "-round-" + (roundIndex + 1) + "-" + pair.join(""),
                        group: groupIndex,
                        homeTeamId: group.teamIds[pair[0]],
                        awayTeamId: group.teamIds[pair[1]],
                        result: null
                    });
                }
            });
        });
        return matches;
    });
    var knockoutSlots = [];
    rules.knockoutPairs.forEach(function() {
        knockoutSlots.push(null, null);
    });
    var rounds = createKirinBracket(knockoutSlots, storyTeamId);
    rounds[0].matches.forEach(function(match, matchIndex) {
        match.seedLabels = rules.knockoutPairs[matchIndex].slice();
    });
    return { groups: groups, groupRounds: groupRounds, points: {}, groupStageComplete: false, rounds: rounds };
}

function renderStoryChampionsCup(panel) {
    appendStoryNextSeasonNote(panel);
    var cup = storyNextSeason ? storyNextSeason.champions : storyChampionsCup;
    if (!cup) {
        return;
    }
    var groupsHeading = document.createElement("h3");
    groupsHeading.className = "story-section-heading";
    groupsHeading.textContent = "Group stage";
    panel.appendChild(groupsHeading);

    var groupGrid = document.createElement("div");
    groupGrid.className = "story-group-grid";
    cup.groups.forEach(function(group) {
        var table = document.createElement("table");
        table.className = "wizard-cup-table story-group-table";
        // encabezado: solo el nombre del grupo (sin "Team" / "Pts"); cada equipo queda fijo en su fila
        // (orden del sorteo) y suma puntos ahí, así se ve claro quién jugó con quién
        var header = document.createElement("thead");
        var headerRow = document.createElement("tr");
        var groupCell = document.createElement("th");
        groupCell.scope = "colgroup";
        groupCell.colSpan = 2;
        groupCell.className = "story-group-name";
        groupCell.textContent = "Group " + group.name;
        headerRow.appendChild(groupCell);
        header.appendChild(headerRow);
        table.appendChild(header);
        var body = document.createElement("tbody");
        group.teamIds.forEach(function(teamId) {
            var team = teamId ? getStoryTeam(teamId) : null;
            var row = document.createElement("tr");
            if (team && team.id === storyTeamId) {
                row.className = "is-story-team";
            }
            var points = team ? cup.points[team.id] || 0 : "";
            [team ? team.name : "", String(points)].forEach(function(value, columnIndex) {
                var cell = document.createElement("td");
                cell.textContent = value;
                if (columnIndex === 0) {
                    cell.className = "wizard-cup-team-name";
                }
                row.appendChild(cell);
            });
            body.appendChild(row);
        });
        table.appendChild(body);
        groupGrid.appendChild(table);
    });
    panel.appendChild(groupGrid);

    var knockoutHeading = document.createElement("h3");
    knockoutHeading.className = "story-section-heading";
    knockoutHeading.textContent = "Knockout stage";
    panel.appendChild(knockoutHeading);
    renderKirinBracket(panel, cup.rounds, storyTeamId, "Champions Cup");
}

// Letdown Cup: 8 equipos en la primera ronda (quedan 4); a esos 4 se suman los 4 terceros de grupo
// de la Champions Cup y se juegan cuartos; después semis y final. Todo a partido único.
// Mismo formato de rondas que createKirinBracket, así lo dibuja renderKirinBracket.
// teamIds: los 8 de la primera ronda (en el orden del sorteo) o null para dejarla vacía.
var STORY_LETDOWN_FIRST_ROUND_TEAMS = 8;
var STORY_LETDOWN_CHAMPIONS_ENTRANTS = 4;

function createStoryLetdownCup(teamIds) {
    var rounds = [];
    var firstRound = { name: "First round", matches: [] };
    for (var index = 0; index < STORY_LETDOWN_FIRST_ROUND_TEAMS / 2; index++) {
        firstRound.matches.push({
            id: "round-1-match-" + (index + 1), round: 1,
            homeTeamId: teamIds ? teamIds[index * 2] || null : null,
            awayTeamId: teamIds ? teamIds[index * 2 + 1] || null : null,
            sourceMatchIndexes: null, result: null
        });
    }
    rounds.push(firstRound);

    // segunda ronda: ganador de cada cruce de la primera contra un equipo que viene de la Champions
    var secondRound = { name: "Quarter-finals", matches: [] };
    for (var entrant = 0; entrant < STORY_LETDOWN_CHAMPIONS_ENTRANTS; entrant++) {
        secondRound.matches.push({
            id: "round-2-match-" + (entrant + 1), round: 2,
            homeTeamId: null, awayTeamId: null,
            sourceMatchIndexes: [entrant, null],
            seedLabels: [
                "Winner first round " + (entrant + 1),
                "3rd Group " + String.fromCharCode(65 + entrant)
            ],
            result: null
        });
    }
    rounds.push(secondRound);

    ["Semi-finals", "Final"].forEach(function(name) {
        var previous = rounds[rounds.length - 1];
        var round = { name: name, matches: [] };
        for (var matchIndex = 0; matchIndex < previous.matches.length / 2; matchIndex++) {
            round.matches.push({
                id: "round-" + (rounds.length + 1) + "-match-" + (matchIndex + 1),
                round: rounds.length + 1,
                homeTeamId: null, awayTeamId: null,
                sourceMatchIndexes: [matchIndex * 2, matchIndex * 2 + 1],
                result: null
            });
        }
        rounds.push(round);
    });
    return rounds;
}

// ===== Story: temporada =====
// Días de cada copa internacional (ver el calendario): Champions 3 fechas de grupo + cuartos, semis y final;
// Constellation primera ronda + cuartos, semis y final.
var STORY_CHAMPIONS_DAYS = [7, 9, 11, 17, 21, 27];
var STORY_CONSTELLATION_DAYS = [7, 17, 21, 27];
var STORY_CHAMPIONS_TEAMS = 16;
var STORY_POINTS = { win: 3, draw: 1, loss: 0 };

function shuffleStoryIds(ids) {
    var shuffled = ids.slice();
    for (var index = shuffled.length - 1; index > 0; index--) {
        var swapIndex = Math.floor(Math.random() * (index + 1));
        var swapId = shuffled[index];
        shuffled[index] = shuffled[swapIndex];
        shuffled[swapIndex] = swapId;
    }
    return shuffled;
}

function isStoryPlayerMatch(match) {
    return Boolean(match) && (match.homeTeamId === storyTeamId || match.awayTeamId === storyTeamId);
}

// partido de la computadora contra la computadora: goles al azar (mismo reparto que la copa);
// sin empate posible, un empate se define por penales
function rollStoryGoals() {
    var roll = Math.random();
    return roll < 0.3 ? 0 : roll < 0.7 ? 1 : roll < 0.9 ? 2 : 3;
}

function simulateStoryMatch(match, allowTie) {
    var homeGoals = rollStoryGoals();
    var awayGoals = rollStoryGoals();
    var tied = homeGoals === awayGoals;
    match.result = {
        homeGoals: homeGoals,
        awayGoals: awayGoals,
        winnerTeamId: tied
            ? allowTie ? null : Math.random() < 0.5 ? match.homeTeamId : match.awayTeamId
            : homeGoals > awayGoals ? match.homeTeamId : match.awayTeamId,
        shootout: tied && !allowTie,
        simulated: true
    };
}

// Liga de P1: todos contra todos, ida y vuelta (14 fechas con 8 equipos), en orden aleatorio.
// Los partidos internos de las otras ligas no se simulan.
function createStoryLeague() {
    var storyTeam = getStoryTeam(storyTeamId);
    var teamIds = tournamentTeams.filter(function(team) {
        return storyTeam && team.region === storyTeam.region;
    }).map(function(team) {
        return team.id;
    });
    if (teamIds.length < 2 || teamIds.length % 2 !== 0) {
        return { teamIds: teamIds, rounds: [] };
    }
    var rotating = shuffleStoryIds(teamIds);
    var firstLeg = [];
    for (var round = 0; round < rotating.length - 1; round++) {
        var matches = [];
        for (var pair = 0; pair < rotating.length / 2; pair++) {
            var homeTeamId = rotating[pair];
            var awayTeamId = rotating[rotating.length - 1 - pair];
            // el equipo fijo de la rotación alterna local y visitante
            if (pair === 0 && round % 2 === 1) {
                homeTeamId = rotating[rotating.length - 1];
                awayTeamId = rotating[0];
            }
            matches.push({ id: "league-" + (round + 1) + "-" + pair, homeTeamId: homeTeamId, awayTeamId: awayTeamId, result: null });
        }
        firstLeg.push(matches);
        rotating = [rotating[0], rotating[rotating.length - 1]].concat(rotating.slice(1, rotating.length - 1));
    }
    var secondLeg = firstLeg.map(function(matches, roundIndex) {
        return matches.map(function(match, pair) {
            return {
                id: "league-" + (firstLeg.length + roundIndex + 1) + "-" + pair,
                homeTeamId: match.awayTeamId,
                awayTeamId: match.homeTeamId,
                result: null
            };
        });
    });
    return { teamIds: teamIds, rounds: firstLeg.concat(secondLeg) };
}

// tabla: puntos, diferencia de gol, goles a favor y orden de teams.js
function getStandingsFromMatches(teamIds, matches) {
    var byId = {};
    var standings = teamIds.map(function(teamId, index) {
        byId[teamId] = { team: getStoryTeam(teamId), points: 0, goalDifference: 0, goalsFor: 0, index: index };
        return byId[teamId];
    });
    matches.forEach(function(match) {
        var home = byId[match.homeTeamId];
        var away = byId[match.awayTeamId];
        if (!match.result || !home || !away) {
            return;
        }
        var homeGoals = match.result.homeGoals;
        var awayGoals = match.result.awayGoals;
        home.goalsFor += homeGoals;
        away.goalsFor += awayGoals;
        home.goalDifference += homeGoals - awayGoals;
        away.goalDifference += awayGoals - homeGoals;
        if (homeGoals > awayGoals) {
            home.points += STORY_POINTS.win;
            away.points += STORY_POINTS.loss;
        } else if (awayGoals > homeGoals) {
            away.points += STORY_POINTS.win;
            home.points += STORY_POINTS.loss;
        } else {
            home.points += STORY_POINTS.draw;
            away.points += STORY_POINTS.draw;
        }
    });
    return standings.filter(function(standing) {
        return standing.team;
    }).sort(function(first, second) {
        return second.points - first.points ||
            second.goalDifference - first.goalDifference ||
            second.goalsFor - first.goalsFor ||
            first.index - second.index;
    });
}

function getStoryLeagueStandings() {
    if (!storyLeague) {
        return [];
    }
    return getStandingsFromMatches(storyLeague.teamIds, storyLeague.rounds.reduce(function(all, round) {
        return all.concat(round);
    }, []));
}

function getStoryGroupStandings(groupIndex) {
    var group = storyChampionsCup.groups[groupIndex];
    var matches = storyChampionsCup.groupRounds.reduce(function(all, round) {
        return all.concat(round.filter(function(match) {
            return match.group === groupIndex;
        }));
    }, []);
    return getStandingsFromMatches(group.teamIds.filter(Boolean), matches);
}

function refreshStoryChampionsPoints() {
    if (!storyChampionsCup) {
        return;
    }
    var points = {};
    storyChampionsCup.groups.forEach(function(group, groupIndex) {
        getStoryGroupStandings(groupIndex).forEach(function(standing) {
            points[standing.team.id] = standing.points;
        });
    });
    storyChampionsCup.points = points;
}

// fin de los grupos: 1.º y 2.º a los cuartos de la Champions (1A-2B...), 3.º a los cuartos de la Constellation
function completeStoryGroupStage() {
    var cup = storyChampionsCup;
    if (!cup || cup.groupStageComplete) {
        return;
    }
    var allPlayed = cup.groupRounds.every(function(round) {
        return round.every(function(match) {
            return match.result;
        });
    });
    if (!allPlayed || !cup.groupRounds[0].length) {
        return;
    }
    var placed = cup.groups.map(function(group, groupIndex) {
        return getStoryGroupStandings(groupIndex).map(function(standing) {
            return standing.team.id;
        });
    });
    var rules = tournamentConfig.formatRules[tournamentConfig.formats.roundElimination];
    rules.knockoutPairs.forEach(function(pair, matchIndex) {
        var match = cup.rounds[0].matches[matchIndex];
        var seeds = pair.map(function(seed) {
            return placed[seed.charCodeAt(1) - 65][Number(seed.charAt(0)) - 1] || null;
        });
        match.homeTeamId = seeds[0];
        match.awayTeamId = seeds[1];
    });
    placed.forEach(function(groupOrder, groupIndex) {
        var constellationMatch = storyLetdownCupRounds[1] && storyLetdownCupRounds[1].matches[groupIndex];
        if (constellationMatch) {
            constellationMatch.awayTeamId = groupOrder[2] || null;
        }
    });
    cup.groupStageComplete = true;
}

// cuadros: cada lado de un cruce se llena con el ganador del cruce de origen, apenas se conoce
function advanceStoryBracket(rounds) {
    for (var roundIndex = 1; roundIndex < rounds.length; roundIndex++) {
        var previousRound = rounds[roundIndex - 1];
        rounds[roundIndex].matches.forEach(function(match) {
            if (!match.sourceMatchIndexes) {
                return;
            }
            ["homeTeamId", "awayTeamId"].forEach(function(side, sideIndex) {
                var sourceIndex = match.sourceMatchIndexes[sideIndex];
                var source = sourceIndex === null || sourceIndex === undefined
                    ? null
                    : previousRound.matches[sourceIndex];
                if (!match[side] && source && source.result) {
                    match[side] = source.result.winnerTeamId;
                }
            });
        });
    }
}

// simula los cruces de una ronda que no juega P1 (sin empate)
function resolveStoryBracketRound(rounds, roundIndex) {
    if (!rounds || !rounds[roundIndex]) {
        return;
    }
    advanceStoryBracket(rounds);
    rounds[roundIndex].matches.forEach(function(match) {
        if (!match.result && match.homeTeamId && match.awayTeamId && !isStoryPlayerMatch(match)) {
            simulateStoryMatch(match, false);
        }
    });
    advanceStoryBracket(rounds);
}

function isStoryInBracket(rounds) {
    return Boolean(rounds) && rounds.some(function(round) {
        return round.matches.some(isStoryPlayerMatch);
    });
}

function isStoryEliminatedInBracket(rounds) {
    return Boolean(rounds) && rounds.some(function(round) {
        return round.matches.some(function(match) {
            return isStoryPlayerMatch(match) && match.result && match.result.winnerTeamId !== storyTeamId;
        });
    });
}

// el partido de P1 en una ronda de un cuadro: { match }, { pending } (sigue vivo, rival por definirse) o null
function getStoryBracketSlot(rounds, roundIndex) {
    var round = rounds && rounds[roundIndex];
    var match = round && round.matches.find(isStoryPlayerMatch);
    if (match) {
        return { match: match };
    }
    return isStoryInBracket(rounds) && !isStoryEliminatedInBracket(rounds) ? { pending: true } : null;
}

// qué juega P1 en un día: { competition, match, allowTie } / { competition, pending } / null (no juega)
function getStoryPlayerSlotForDay(day) {
    var codes = storyCompetitionCodes;
    var leagueIndex = STORY_LEAGUE_DAYS.indexOf(day);
    if (leagueIndex !== -1) {
        var leagueRound = storyLeague && storyLeague.rounds[leagueIndex];
        var leagueMatch = leagueRound && leagueRound.find(isStoryPlayerMatch);
        return leagueMatch ? { competition: codes.league, match: leagueMatch, allowTie: true } : null;
    }
    var homeCupIndex = STORY_HOME_CUP_DAYS.indexOf(day);
    if (homeCupIndex !== -1) {
        var homeSlot = getStoryBracketSlot(storyHomeCupRounds, homeCupIndex);
        return homeSlot ? Object.assign({ competition: codes.homeCup, allowTie: false }, homeSlot) : null;
    }
    var championsIndex = STORY_CHAMPIONS_DAYS.indexOf(day);
    var constellationIndex = STORY_CONSTELLATION_DAYS.indexOf(day);
    if (championsIndex === -1 && constellationIndex === -1) {
        return null;
    }
    var cup = storyChampionsCup;
    var inChampions = Boolean(cup) && cup.groups.some(function(group) {
        return group.teamIds.indexOf(storyTeamId) !== -1;
    });
    if (inChampions && championsIndex !== -1) {
        if (championsIndex < cup.groupRounds.length) {
            var groupMatch = cup.groupRounds[championsIndex].find(isStoryPlayerMatch);
            return groupMatch ? { competition: codes.internationalCup, match: groupMatch, allowTie: true } : null;
        }
        if (!cup.groupStageComplete) {
            return { competition: codes.internationalCup, pending: true };
        }
        if (isStoryInBracket(cup.rounds)) {
            var championsSlot = getStoryBracketSlot(cup.rounds, championsIndex - cup.groupRounds.length);
            return championsSlot ? Object.assign({ competition: codes.internationalCup, allowTie: false }, championsSlot) : null;
        }
    }
    if (constellationIndex !== -1 && isStoryInBracket(storyLetdownCupRounds)) {
        var constellationSlot = getStoryBracketSlot(storyLetdownCupRounds, constellationIndex);
        return constellationSlot ? Object.assign({ competition: codes.internationalCup, allowTie: false }, constellationSlot) : null;
    }
    return null;
}

// pone en el calendario el rival de cada día según las competencias; los días que P1 no juega quedan vacíos
function syncStoryCalendar() {
    advanceStoryBracket(storyHomeCupRounds);
    if (storyChampionsCup) {
        advanceStoryBracket(storyChampionsCup.rounds);
    }
    advanceStoryBracket(storyLetdownCupRounds);
    refreshStoryChampionsPoints();
    for (var day = 1; day <= STORY_CALENDAR_SLOTS; day++) {
        var entry = storyCalendar[day - 1];
        if (entry && entry.result) {
            continue;
        }
        if (STORY_FRIENDLY_DAYS.indexOf(day) !== -1 || STORY_TRANSFER_DAYS.indexOf(day) !== -1) {
            continue;
        }
        var slot = getStoryPlayerSlotForDay(day);
        if (!slot) {
            storyCalendar[day - 1] = null;
            continue;
        }
        var match = slot.match || null;
        storyCalendar[day - 1] = {
            competition: slot.competition,
            match: match,
            opponentId: match ? (match.homeTeamId === storyTeamId ? match.awayTeamId : match.homeTeamId) : null,
            allowTie: slot.allowTie !== false,
            result: null
        };
    }
}

// cierra un día: simula todo lo que no juega P1 en la liga de P1 y en las copas
function resolveStoryDay(day) {
    var leagueIndex = STORY_LEAGUE_DAYS.indexOf(day);
    if (leagueIndex !== -1 && storyLeague && storyLeague.rounds[leagueIndex]) {
        storyLeague.rounds[leagueIndex].forEach(function(match) {
            if (!match.result && !isStoryPlayerMatch(match)) {
                simulateStoryMatch(match, true);
            }
        });
    }
    var homeCupIndex = STORY_HOME_CUP_DAYS.indexOf(day);
    if (homeCupIndex !== -1) {
        resolveStoryBracketRound(storyHomeCupRounds, homeCupIndex);
    }
    var championsIndex = STORY_CHAMPIONS_DAYS.indexOf(day);
    if (championsIndex !== -1 && storyChampionsCup) {
        var groupRoundCount = storyChampionsCup.groupRounds.length;
        if (championsIndex < groupRoundCount) {
            storyChampionsCup.groupRounds[championsIndex].forEach(function(match) {
                if (!match.result && !isStoryPlayerMatch(match)) {
                    simulateStoryMatch(match, true);
                }
            });
            if (championsIndex === groupRoundCount - 1) {
                completeStoryGroupStage();
            }
        } else {
            resolveStoryBracketRound(storyChampionsCup.rounds, championsIndex - groupRoundCount);
        }
    }
    var constellationIndex = STORY_CONSTELLATION_DAYS.indexOf(day);
    if (constellationIndex !== -1) {
        resolveStoryBracketRound(storyLetdownCupRounds, constellationIndex);
    }
    refreshStoryChampionsPoints();
}

// Otras ligas: no se juegan partido por partido. Al cerrar cada temporada (y al empezar la historia) se
// simula su orden final: cada equipo suma la energía de toda la plantilla (titulares y suplentes) más una
// tirada de dado por jugador (STORY_LEAGUE_ORDER_DIE_SIDES caras). Con dados de 12, el peor de cada liga
// sale campeón entre el 1 % (España, la liga más despareja) y el 5 % de las veces.
// De ese orden salen los clasificados a las copas, igual que en la liga de P1 (storyQualification).
var STORY_LEAGUE_ORDER_DIE_SIDES = 12;
var STORY_LEAGUE_NAMES = {
    argentina: "Argentina", brasil: "Brazil", inglaterra: "England", francia: "France",
    alemania: "Germany", italia: "Italy", espana: "Spain", japon: "Japan"
};

function getStoryLeagueRegions() {
    var regions = [];
    tournamentTeams.forEach(function(team) {
        if (team.region !== "especial" && regions.indexOf(team.region) === -1) {
            regions.push(team.region);
        }
    });
    return regions;
}

function getStoryLeagueName(region) {
    return STORY_LEAGUE_NAMES[region] || region.charAt(0).toUpperCase() + region.slice(1);
}

function getStoryTeamSquad(team) {
    return (team.lineup || []).concat(team.substitutes || []);
}

function simulateStoryLeagueOrder(region) {
    return tournamentTeams.filter(function(team) {
        return team.region === region;
    }).map(function(team) {
        var score = 0;
        getStoryTeamSquad(team).forEach(function(player) {
            var energy = Number(getNaturalEnergy(player));
            score += (Number.isFinite(energy) ? energy : 0) +
                1 + Math.floor(Math.random() * STORY_LEAGUE_ORDER_DIE_SIDES);
        });
        return { id: team.id, score: score };
    }).sort(function(first, second) {
        return second.score - first.score;
    }).map(function(entry) {
        return entry.id;
    });
}

// la liga de P1 usa su tabla real de la temporada anterior; en la temporada 1, el orden simulado
function getStoryQualifyingOrder(region) {
    var storyTeam = getStoryTeam(storyTeamId);
    // la tabla jugada vale para su propia liga (si el DT cambió de club, la de su liga anterior)
    var playedTeam = storyPreviousLeagueOrder && getStoryTeam(storyPreviousLeagueOrder[0]);
    if (storyTeam && playedTeam && region === playedTeam.region) {
        return storyPreviousLeagueOrder;
    }
    return storyLeagueOrders[region] || [];
}

function createStoryInternationalEntrants() {
    var qualification = window.storyQualification;
    var champions = [];
    var constellation = [];
    getStoryLeagueRegions().forEach(function(region) {
        var order = getStoryQualifyingOrder(region);
        qualification.league.championsCup.forEach(function(position) {
            if (order[position - 1]) {
                champions.push(order[position - 1]);
            }
        });
        qualification.league.constellationCupFirstRound.forEach(function(position) {
            if (order[position - 1]) {
                constellation.push(order[position - 1]);
            }
        });
    });
    // menos de 8 ligas: los lugares libres se completan al azar con equipos de liga que no clasificaron;
    // más de 8: entran los primeros de la lista
    var fill = function(list, count) {
        var taken = champions.concat(constellation);
        var pool = tournamentTeams.filter(function(team) {
            return team.region !== "especial" && taken.indexOf(team.id) === -1;
        }).map(function(team) {
            return team.id;
        });
        return list.concat(shuffleStoryIds(pool).slice(0, Math.max(0, count - list.length))).slice(0, count);
    };
    champions = fill(champions, STORY_CHAMPIONS_TEAMS);
    constellation = fill(constellation, STORY_LETDOWN_FIRST_ROUND_TEAMS);
    return { champions: shuffleStoryIds(champions), constellation: shuffleStoryIds(constellation) };
}

// arma una temporada nueva: liga, Home Cup, copas internacionales y calendario
function startStorySeason() {
    // temporada 1: no hay temporada previa, así que el orden de todas las ligas (también la de P1) se simula ya
    if (!storyLeague) {
        simulateStoryOtherLeagues(null);
    }
    var season = storyNextSeason || buildStorySeason();
    storyNextSeason = null;
    storyLeague = season.league;
    storyHomeCupRounds = season.homeCup;
    storyChampionsCup = season.champions;
    storyLetdownCupRounds = season.letdown;
    storyCalendar = createStoryCalendar();
    syncStoryCalendar();
}

// sorteo de una temporada: fixture de la liga de P1, Home Cup y copas internacionales con los clasificados
// que salen de storyLeagueOrders / storyPreviousLeagueOrder
function buildStorySeason() {
    var entrants = createStoryInternationalEntrants();
    return {
        league: createStoryLeague(),
        homeCup: createStoryHomeCup(),
        champions: createStoryChampionsCup(entrants.champions),
        letdown: createStoryLetdownCup(entrants.constellation)
    };
}

// simula el orden final de todas las ligas menos la indicada (la de P1, que se juega)
function simulateStoryOtherLeagues(exceptRegion) {
    storyLeagueOrders = {};
    getStoryLeagueRegions().forEach(function(region) {
        if (region !== exceptRegion) {
            storyLeagueOrders[region] = simulateStoryLeagueOrder(region);
        }
    });
    storyLeagueOrdersSeason = storyCurrentSeason;
}

// día 31 (mercado): cierra la liga de P1 con su tabla final y simula las otras; de ahí salen los clasificados
function closeStorySeasonLeagues() {
    if (storyLeaguesClosedSeason === storyCurrentSeason) {
        return;
    }
    var storyTeam = getStoryTeam(storyTeamId);
    storyPreviousLeagueOrder = getStoryLeagueStandings().map(function(standing) {
        return standing.team.id;
    });
    simulateStoryOtherLeagues(storyTeam ? storyTeam.region : null);
    if (storyTeam) {
        storyLeagueOrders[storyTeam.region] = storyPreviousLeagueOrder.slice();
    }
    storyLeaguesClosedSeason = storyCurrentSeason;
    evaluateStoryContract(storyPreviousLeagueOrder);
}

// lo que pasa al llegar a un día: 31 cierre de ligas, 32 sorteo de la temporada siguiente
function onStoryDayStart(day) {
    if (day === STORY_TRANSFER_DAYS[0]) {
        closeStorySeasonLeagues();
        rollStoryTransferRound();
    } else if (day === STORY_TRANSFER_DAYS[1]) {
        closeStorySeasonLeagues();
        storyNextSeason = buildStorySeason();
    }
}

// otra liga: su orden final simulado (de esta temporada desde el día 31) y a qué copa va cada uno
function renderStoryOtherLeague(panel, region) {
    var note = document.createElement("p");
    note.className = "story-league-note";
    note.textContent = storyLeagueOrdersSeason === storyCurrentSeason && storyLeaguesClosedSeason === storyCurrentSeason
        ? "Final standings · this season"
        : "Final standings · last season";
    panel.appendChild(note);

    var qualification = window.storyQualification;
    var table = document.createElement("table");
    table.className = "wizard-cup-table story-league-table";
    var header = document.createElement("thead");
    var headerRow = document.createElement("tr");
    ["Pos.", "Team", "Cup"].forEach(function(label) {
        var cell = document.createElement("th");
        cell.scope = "col";
        cell.textContent = label;
        headerRow.appendChild(cell);
    });
    header.appendChild(headerRow);
    table.appendChild(header);
    var body = document.createElement("tbody");
    (storyLeagueOrders[region] || []).forEach(function(teamId, index) {
        var team = getStoryTeam(teamId);
        var position = index + 1;
        var cup = qualification.league.championsCup.indexOf(position) !== -1
            ? "Champions"
            : qualification.league.constellationCupFirstRound.indexOf(position) !== -1
                ? "Constellation"
                : "";
        var row = document.createElement("tr");
        [String(position), team ? team.name : "", cup].forEach(function(value, columnIndex) {
            var cell = document.createElement("td");
            cell.textContent = value;
            if (columnIndex === 1) {
                cell.className = "wizard-cup-team-name";
            }
            row.appendChild(cell);
        });
        body.appendChild(row);
    });
    table.appendChild(body);
    panel.appendChild(table);
}

function getStoryTeam(teamId) {
    return tournamentTeams.find(function(candidate) {
        return candidate.id === teamId;
    }) || null;
}

// próximo partido: la fecha del día en curso (los días libres se saltean al avanzar)
function getStoryNextFixture() {
    var fixture = storyCalendar[storyCurrentDay - 1] || null;
    return fixture && !fixture.result && !fixture.done ? fixture : null;
}

function isStoryFriendlyFixture(fixture) {
    return Boolean(fixture) && fixture.competition === storyCompetitionCodes.friendly;
}

// barra fija abajo del panel: el próximo rival a la izquierda y "Next match" a la derecha
function createStoryNextMatchBar() {
    var bar = document.createElement("div");
    bar.className = "story-next-match";
    var fixture = getStoryNextFixture();
    var opponent = fixture && getStoryTeam(fixture.opponentId);

    // amistoso sin rival: el rival lo elige P1 al tocar Next match
    var picksOpponent = isStoryFriendlyFixture(fixture) && !opponent;
    // mercado de pases: todavía sin armar, el botón pasa el día
    var isMarketDay = Boolean(fixture) && fixture.competition === storyCompetitionCodes.transferMarket;

    var info = document.createElement("p");
    info.className = "story-next-match-info";
    var prefix = fixture && fixture.competition ? fixture.competition + " · " : "";
    info.textContent = opponent
        ? prefix + "vs " + opponent.name
        : isMarketDay
            ? prefix + "Transfer market"
        : picksOpponent
            ? prefix + "Friendly: choose your opponent"
            : fixture
                ? prefix + "Opponent to be decided"
                : "No matches scheduled";
    bar.appendChild(info);

    var button = document.createElement("button");
    button.type = "button";
    button.className = "wizard-nav-button primary";
    // despedido: no hay Continue, solo elegir club nuevo
    var mustChooseClub = storyContractFired;
    button.textContent = mustChooseClub ? "Choose a new club" : isMarketDay ? "Continue" : "Next match";
    button.disabled = !mustChooseClub && !opponent && !picksOpponent && !isMarketDay;
    button.addEventListener("click", function() {
        if (mustChooseClub) {
            storyChangingClub = true;
            previewTeamId = null;
            teamGridPage = 0;
            wizardStep = 9;
            renderPreMatchWizard();
        } else if (isMarketDay) {
            if (storyCurrentDay === STORY_TRANSFER_DAYS[STORY_TRANSFER_DAYS.length - 1]) {
                autoSignStoryRoundPlayer();
            }
            fixture.done = true;
            advanceStoryToNextFixtureDay();
            renderPreMatchWizard();
        } else if (picksOpponent) {
            previewTeamId = null;
            teamGridPage = 0;
            wizardStep = 11;
            renderPreMatchWizard();
        } else if (opponent) {
            startStoryMatch(fixture);
        }
    });
    // mercado de pases: el DT puede irse a otro club (sigue la misma temporada y el mismo día)
    if (isMarketDay && !storyContractFired) {
        var changeClubButton = document.createElement("button");
        changeClubButton.type = "button";
        changeClubButton.className = "wizard-nav-button";
        changeClubButton.textContent = "Change club";
        changeClubButton.addEventListener("click", function() {
            storyChangingClub = true;
            previewTeamId = null;
            teamGridPage = 0;
            wizardStep = 9;
            renderPreMatchWizard();
        });
        bar.appendChild(changeClubButton);
    }
    bar.appendChild(button);
    return bar;
}

// el DT se va a otro club en el mercado: misma temporada y mismo día; la temporada siguiente se sortea
// con la liga del club nuevo (si el sorteo del día 32 ya estaba hecho, se rehace)
function changeStoryClub(teamId) {
    if (!getStoryTeam(teamId) || teamId === storyTeamId) {
        return;
    }
    storyTeamId = teamId;
    storyLeagueView = null;
    signStoryContract(teamId, storyCurrentSeason + 1);
    storyContractNotice = null;
    if (storyNextSeason) {
        storyNextSeason = buildStorySeason();
    }
}

// Story: temporada y día en curso para el subtítulo, debajo del nombre del club ("season 1, day 2")
function getStorySeasonDayLabel() {
    return "season " + storyCurrentSeason + ", day " + storyCurrentDay;
}

// pasa al día siguiente; después del último del calendario empieza otra temporada
function advanceStoryDay() {
    storyCurrentDay++;
    if (storyCurrentDay > STORY_CALENDAR_SLOTS) {
        storyCurrentDay = 1;
        storyContractNotice = null;
        storyCurrentSeason++;
    }
}

// después de un partido: cierra el día (simula lo demás), pasa al siguiente y saltea los días en que
// P1 no juega, simulándolos; después del día 32 arranca otra temporada
function advanceStoryToNextFixtureDay() {
    resolveStoryDay(storyCurrentDay);
    for (var step = 0; step < STORY_CALENDAR_SLOTS * 2; step++) {
        var previousSeason = storyCurrentSeason;
        advanceStoryDay();
        if (storyCurrentSeason !== previousSeason) {
            startStorySeason();
        }
        onStoryDayStart(storyCurrentDay);
        syncStoryCalendar();
        var entry = storyCalendar[storyCurrentDay - 1];
        if (entry && !entry.result && !entry.done) {
            return;
        }
        resolveStoryDay(storyCurrentDay);
    }
}

// picker de rival para un amistoso: la grilla de Story, con el equipo de P1 bloqueado
function renderStoryOpponentPicker(list) {
    var previewTeam = previewTeamId && previewTeamId !== storyTeamId ? getStoryTeam(previewTeamId) : null;
    var preview = document.createElement("section");
    preview.className = "wizard-team-slot wizard-cup-preview" + (previewTeam ? "" : " is-empty");
    var previewName = document.createElement("strong");
    previewName.textContent = previewTeam ? previewTeam.name : "Pick a team";
    preview.appendChild(previewName);
    preview.appendChild(createTeamEnergy(previewTeam || null));
    var playButton = document.createElement("button");
    playButton.type = "button";
    playButton.className = "wizard-nav-button primary";
    playButton.textContent = "Play friendly";
    playButton.disabled = !previewTeam;
    playButton.classList.toggle("is-reserved", !previewTeam);
    playButton.setAttribute("aria-hidden", previewTeam ? "false" : "true");
    playButton.tabIndex = previewTeam ? 0 : -1;
    playButton.addEventListener("click", function() {
        var fixture = getStoryNextFixture();
        if (!previewTeam || !isStoryFriendlyFixture(fixture)) {
            return;
        }
        fixture.opponentId = previewTeam.id;
        previewTeamId = null;
        startStoryMatch(fixture);
    });
    preview.appendChild(playButton);
    wizardContent.appendChild(preview);

    list.className = "wizard-team-list";
    wizardContent.appendChild(list);
    renderWizardTeamGrid(
        list,
        function(team) {
            return team.id === previewTeamId;
        },
        function(team) {
            return team.id === storyTeamId;
        },
        function(team) {
            previewTeamId = team.id;
            renderPreMatchWizard();
        }
    );
}

// arranca el partido de una fecha de Story con el mismo circuito que la copa (startCupMatch):
// P1 contra la computadora; el resultado vuelve con returnToStory()
function startStoryMatch(fixture) {
    var opponent = fixture && getStoryTeam(fixture.opponentId);
    if (!opponent || !getStoryTeam(storyTeamId)) {
        return;
    }
    storyCurrentFixture = fixture;
    // startCupMatch valida contra el equipo de P1 de la copa: en Story es el equipo de la historia
    cupPlayerTeamId = storyTeamId;
    // liga y copas: la localía del partido; amistoso: P1 de local
    startCupMatch({
        id: "story-day-" + storyCurrentDay,
        homeTeamId: fixture.match ? fixture.match.homeTeamId : storyTeamId,
        awayTeamId: fixture.match ? fixture.match.awayTeamId : opponent.id,
        result: null
    });
    // amistoso, liga y grupos admiten empate; los cruces de copa no (alargue y penales)
    matchController.setAllowTie(fixture.allowTie !== false);
}

// sale del partido o del previo sin jugar: vuelve al panel de Story
function leaveStoryMatch() {
    cupCurrentMatch = null;
    storyCurrentFixture = null;
    document.getElementById("cup-return-button").classList.add("hidden");
    document.getElementById("app").classList.add("hidden");
    document.getElementById("pre-match").classList.remove("hidden");
    wizardStep = 10;
    preMatchPanel = null;
    renderPreMatchWizard();
}

// fin del partido: anota W / T / L y los goles en el calendario, avanza el día y vuelve a Story
function returnToStory() {
    var fixture = storyCurrentFixture;
    var result = cupCurrentMatch && cupCurrentMatch.result;
    if (fixture && result) {
        var playedHome = !fixture.match || fixture.match.homeTeamId === storyTeamId;
        var ownGoals = playedHome ? result.homeGoals : result.awayGoals;
        var opponentGoals = playedHome ? result.awayGoals : result.homeGoals;
        if (fixture.match) {
            fixture.match.result = {
                homeGoals: result.homeGoals,
                awayGoals: result.awayGoals,
                winnerTeamId: result.winnerTeamId,
                shootout: result.shootout
            };
        }
        fixture.goalsFor = ownGoals;
        fixture.goalsAgainst = opponentGoals;
        fixture.result = result.winnerTeamId === storyTeamId
            ? "W"
            : result.winnerTeamId
                ? "L"
                : "T";
        advanceStoryToNextFixtureDay();
    }
    leaveStoryMatch();
}

// ---- contratos del DT: 2 temporadas con un objetivo según el nivel del club ----
// storyContract: { teamId, tier, startSeason, achieved }. Se evalúa al cerrar cada temporada (día 31).
// Al terminar: si lo cumplió, renueva solo (y puede irse con Change club); si no, lo echan y tiene que elegir club.
var storyContract = null;
var storyContractFired = false;
// aviso del último cierre de contrato para mostrar en el panel ("renewed" | "fired"), de la temporada en curso
var storyContractNotice = null;
var storyClubTiers = null;

function getStoryTeamAverageEnergy(team) {
    var players = (storyBaseSquads && storyBaseSquads[team.id])
        ? storyBaseSquads[team.id].lineup.concat(storyBaseSquads[team.id].substitutes)
        : (team.lineup || []).concat(team.substitutes || []);
    return players.length ? players.reduce(function(sum, player) {
        return sum + (getNaturalEnergy(player) || 0);
    }, 0) / players.length : 0;
}

// nivel de cada club: gigante por energía promedio; en cada liga, los 2 mejores que no son gigantes son
// grandes y el último es chico; el resto, medio. A igual promedio decide el orden de teams.js.
function getStoryClubTier(teamId) {
    var rules = window.storyContracts;
    if (rules.overrides[teamId]) {
        return rules.overrides[teamId];
    }
    if (!storyClubTiers) {
        captureStoryBaseSquads();
        storyClubTiers = {};
        getStoryLeagueRegions().forEach(function(region) {
            var ranked = tournamentTeams.filter(function(team) {
                return team.region === region;
            }).map(function(team, index) {
                return { team: team, average: getStoryTeamAverageEnergy(team), index: index };
            }).sort(function(a, b) {
                return b.average - a.average || a.index - b.index;
            });
            var bigCount = 0;
            ranked.forEach(function(item, position) {
                var tier = "medium";
                if (item.average >= rules.giantAverageEnergy) {
                    tier = "giant";
                } else if (position >= ranked.length - rules.smallClubsPerLeague) {
                    tier = "small";
                } else if (bigCount < rules.bigClubsPerLeague) {
                    tier = "big";
                    bigCount++;
                }
                storyClubTiers[item.team.id] = tier;
            });
        });
    }
    return storyClubTiers[teamId] || "medium";
}

function getStoryClubObjective(teamId) {
    return window.storyContracts.objectives[getStoryClubTier(teamId)];
}

// contrato nuevo: arranca esta temporada (inicio de la historia) o la próxima (firmado en el mercado)
function signStoryContract(teamId, startSeason) {
    storyContract = { teamId: teamId, tier: getStoryClubTier(teamId), startSeason: startSeason, achieved: false };
    storyContractFired = false;
}

function getStoryContractSeasonsLeft() {
    if (!storyContract) {
        return 0;
    }
    var lastSeason = storyContract.startSeason + window.storyContracts.seasons - 1;
    return Math.max(0, lastSeason - Math.max(storyCurrentSeason, storyContract.startSeason) + 1);
}

// campeón de la Champions Cup de la temporada (null si la final no se jugó)
function getStoryChampionsWinner() {
    var rounds = storyChampionsCup && storyChampionsCup.rounds;
    var finalRound = rounds && rounds[rounds.length - 1];
    var finalMatch = finalRound && finalRound.matches && finalRound.matches[0];
    return finalMatch && finalMatch.result ? finalMatch.result.winnerTeamId || null : null;
}

// ¿cumplió el objetivo esta temporada? order = tabla final de su liga (ids)
function isStoryObjectiveMet(tier, teamId, order) {
    var position = order.indexOf(teamId) + 1;
    if (tier === "giant") {
        return getStoryChampionsWinner() === teamId;
    }
    if (tier === "big") {
        return position === 1;
    }
    if (tier === "medium") {
        return position >= 1 && position <= 4;
    }
    return position >= 1 && position < order.length;
}

// cierre de temporada (día 31): anota si cumplió; en la última temporada del contrato renueva o lo echan
function evaluateStoryContract(order) {
    storyContractNotice = null;
    if (!storyContract || storyContract.teamId !== storyTeamId || storyCurrentSeason < storyContract.startSeason) {
        return;
    }
    if (isStoryObjectiveMet(storyContract.tier, storyTeamId, order)) {
        storyContract.achieved = true;
    }
    var lastSeason = storyContract.startSeason + window.storyContracts.seasons - 1;
    if (storyCurrentSeason < lastSeason) {
        return;
    }
    if (storyContract.achieved) {
        signStoryContract(storyTeamId, storyCurrentSeason + 1);
        storyContractNotice = "renewed";
    } else {
        storyContractFired = true;
        storyContractNotice = "fired";
    }
}

// texto del contrato: "Win the league · 2 seasons left"
function getStoryContractLabel() {
    if (!storyContract) {
        return "";
    }
    var left = getStoryContractSeasonsLeft();
    return getStoryClubObjective(storyContract.teamId) + " · " + left + (left === 1 ? " season left" : " seasons left") +
        (storyContract.achieved ? " · objective met" : "");
}

// ---- pases: club actual de cada jugador sin reescribir teams.js ----
// teams.js queda como base. La partida guarda solo los jugadores que cambiaron de club
// (storyPlayerClubs: id del jugador -> id del club donde está esta temporada, sin historial).
// El id de un jugador es "club de origen/key", porque hay keys repetidas entre clubes.
var storyPlayerClubs = {};
// planteles de teams.js tal como vienen (se toman una sola vez, antes de cualquier pase)
var storyBaseSquads = null;

function captureStoryBaseSquads() {
    if (storyBaseSquads) {
        return;
    }
    storyBaseSquads = {};
    tournamentTeams.forEach(function(team) {
        var lineup = (team.lineup || []).slice();
        var substitutes = (team.substitutes || []).slice();
        lineup.concat(substitutes).forEach(function(player) {
            player.storyId = team.id + "/" + player.key;
            player.storyOriginTeamId = team.id;
        });
        storyBaseSquads[team.id] = { lineup: lineup, substitutes: substitutes };
    });
}

function findStoryPlayer(playerId) {
    captureStoryBaseSquads();
    var originTeamId = String(playerId).split("/")[0];
    var base = storyBaseSquads[originTeamId];
    return base ? base.lineup.concat(base.substitutes).find(function(player) {
        return player.storyId === playerId;
    }) || null : null;
}

// saca a un jugador de su club: si era titular, entra el primer suplente de su misma posición (o el primero)
function removeStoryPlayerFromTeam(team, player) {
    var lineupIndex = team.lineup.indexOf(player);
    if (lineupIndex !== -1) {
        var replacement = team.substitutes.find(function(candidate) {
            return candidate.position === player.position;
        }) || team.substitutes[0] || null;
        if (replacement) {
            team.substitutes.splice(team.substitutes.indexOf(replacement), 1);
            team.lineup[lineupIndex] = replacement;
        } else {
            team.lineup.splice(lineupIndex, 1);
        }
        return;
    }
    var substituteIndex = team.substitutes.indexOf(player);
    if (substituteIndex !== -1) {
        team.substitutes.splice(substituteIndex, 1);
    }
}

// arma los planteles en memoria: base de teams.js + pases guardados (el que llega va al banco)
function applyStoryPlayerClubs() {
    captureStoryBaseSquads();
    tournamentTeams.forEach(function(team) {
        var base = storyBaseSquads[team.id];
        if (base) {
            team.lineup = base.lineup.slice();
            team.substitutes = base.substitutes.slice();
        }
    });
    Object.keys(storyPlayerClubs).forEach(function(playerId) {
        var player = findStoryPlayer(playerId);
        var fromTeam = player && getStoryTeam(player.storyOriginTeamId);
        var toTeam = getStoryTeam(storyPlayerClubs[playerId]);
        if (!player || !fromTeam || !toTeam) {
            delete storyPlayerClubs[playerId];
            return;
        }
        removeStoryPlayerFromTeam(fromTeam, player);
        toTeam.substitutes.push(player);
    });
}

// fuera de la Story (amistoso) se juega con los planteles originales de teams.js
function restoreBaseSquads() {
    if (!storyBaseSquads) {
        return;
    }
    tournamentTeams.forEach(function(team) {
        var base = storyBaseSquads[team.id];
        if (base) {
            team.lineup = base.lineup.slice();
            team.substitutes = base.substitutes.slice();
        }
    });
}

// un pase: el jugador deja su club actual y entra al banco del nuevo; si vuelve a su club de origen,
// se borra su entrada del mapa
function moveStoryPlayer(playerId, toTeamId) {
    var player = findStoryPlayer(playerId);
    var toTeam = getStoryTeam(toTeamId);
    if (!player || !toTeam) {
        return false;
    }
    var currentTeam = getStoryTeam(storyPlayerClubs[playerId] || player.storyOriginTeamId);
    if (currentTeam === toTeam) {
        return false;
    }
    removeStoryPlayerFromTeam(currentTeam, player);
    toTeam.substitutes.push(player);
    if (toTeamId === player.storyOriginTeamId) {
        delete storyPlayerClubs[playerId];
    } else {
        storyPlayerClubs[playerId] = toTeamId;
    }
    return true;
}

// ---- ronda de pases de fin de temporada (día 31) ----
// Todos los clubes en una ronda, en el orden del selector (el último de una liga pegado al primero de la
// siguiente; el último del todo con el primero). Una tirada de dado (1-6) y una posición al azar para toda
// la ronda: cada club se lleva al mejor de esa posición del club que tiene N lugares a la derecha.
// P1 elige a mano del club que le toca; el que tiene N lugares a su izquierda se lleva al mejor de P1.
// storyTransferRound: { season, die, position, sourceTeamId, options: [ids], userPick, moves: [{ playerId, from, to }] }
var storyTransferRound = null;
var STORY_TRANSFER_POSITIONS = ["Q", "D", "M", "A"];

function getStoryTransferRing() {
    return tournamentTeams.filter(function(team) {
        return HIDDEN_PICKER_REGIONS.indexOf(team.region) === -1 && team.region !== "especial";
    }).map(function(team, index) {
        return { team: team, index: index };
    }).sort(function(first, second) {
        var a = teamGridRegionOrder.indexOf(first.team.region);
        var b = teamGridRegionOrder.indexOf(second.team.region);
        a = a === -1 ? teamGridRegionOrder.length : a;
        b = b === -1 ? teamGridRegionOrder.length : b;
        return a - b || first.index - second.index;
    }).map(function(entry) {
        return entry.team;
    });
}

// jugadores de una posición en un club, del mejor al peor (a igual energía, el orden del plantel)
function getStoryPlayersByPosition(team, position) {
    return team.lineup.concat(team.substitutes).filter(function(player) {
        return player.position === position;
    }).map(function(player, index) {
        return { player: player, index: index };
    }).sort(function(a, b) {
        return (getNaturalEnergy(b.player) || 0) - (getNaturalEnergy(a.player) || 0) || a.index - b.index;
    }).map(function(entry) {
        return entry.player;
    });
}

// tira la ronda: los NPC eligen y se mueven todos a la vez (se elige con los planteles de antes de mover)
function rollStoryTransferRound() {
    if (storyTransferRound && storyTransferRound.season === storyCurrentSeason) {
        return;
    }
    captureStoryBaseSquads();
    var ring = getStoryTransferRing();
    var die = Math.floor(Math.random() * 6) + 1;
    var position = STORY_TRANSFER_POSITIONS[Math.floor(Math.random() * STORY_TRANSFER_POSITIONS.length)];
    var userIndex = ring.findIndex(function(team) {
        return team.id === storyTeamId;
    });
    var picks = [];
    var options = [];
    var sourceTeamId = null;
    ring.forEach(function(team, index) {
        var source = ring[(index + die) % ring.length];
        if (source === team) {
            return;
        }
        var candidates = getStoryPlayersByPosition(source, position);
        if (index === userIndex) {
            sourceTeamId = source.id;
            options = candidates.map(function(player) {
                return player.storyId;
            });
            return;
        }
        if (candidates[0]) {
            picks.push({ playerId: candidates[0].storyId, from: source.id, to: team.id });
        }
    });
    picks.forEach(function(pick) {
        moveStoryPlayer(pick.playerId, pick.to);
    });
    storyTransferRound = {
        season: storyCurrentSeason,
        die: die,
        position: position,
        sourceTeamId: sourceTeamId,
        options: options,
        userPick: null,
        moves: picks
    };
}

// P1 se lleva a un jugador del club que le tocó (una sola vez por ronda)
function signStoryRoundPlayer(playerId) {
    var round = storyTransferRound;
    if (!round || round.userPick || round.options.indexOf(playerId) === -1) {
        return false;
    }
    if (!moveStoryPlayer(playerId, storyTeamId)) {
        return false;
    }
    round.userPick = playerId;
    round.moves.push({ playerId: playerId, from: round.sourceTeamId, to: storyTeamId });
    return true;
}

// si P1 no eligió antes de terminar el mercado, se lleva al mejor
function autoSignStoryRoundPlayer() {
    var round = storyTransferRound;
    if (round && round.season === storyCurrentSeason && !round.userPick && round.options.length) {
        signStoryRoundPlayer(round.options[0]);
    }
}

function renderStoryTransferRound(panel) {
    var round = storyTransferRound;
    if (!round || round.season !== storyCurrentSeason) {
        return;
    }
    var heading = document.createElement("h3");
    heading.className = "story-section-heading";
    heading.textContent = "Transfer round · die " + round.die + " · " + getPositionLabel(round.position);
    panel.appendChild(heading);
    var source = getStoryTeam(round.sourceTeamId);
    var note = document.createElement("p");
    note.className = "story-league-note";
    if (round.userPick) {
        var picked = findStoryPlayer(round.userPick);
        note.textContent = "You signed " + (picked ? picked.name : "") + " from " + (source ? source.name : "") + ".";
        panel.appendChild(note);
    } else if (source && round.options.length) {
        note.textContent = "Pick one " + getPositionLabel(round.position) + " from " + source.name +
            " (" + round.die + " clubs to your right). If you don't, you get the best one.";
        panel.appendChild(note);
        var list = document.createElement("div");
        list.className = "story-transfer-filter";
        round.options.forEach(function(playerId) {
            var player = findStoryPlayer(playerId);
            if (!player) {
                return;
            }
            var button = document.createElement("button");
            button.type = "button";
            button.className = "wizard-choice story-transfer-chip";
            button.textContent = player.name + " · " + getNaturalEnergy(player) + " · " +
                getStoryTransferPrice(player) + window.storyPlayerPrices.currency;
            button.addEventListener("click", function() {
                signStoryRoundPlayer(playerId);
                renderPreMatchWizard();
            });
            list.appendChild(button);
        });
        panel.appendChild(list);
    }
    // todos los movimientos de la ronda; arriba los que tocan a P1
    var details = document.createElement("details");
    details.className = "story-transfer-moves";
    var summary = document.createElement("summary");
    summary.textContent = "All moves (" + round.moves.length + ")";
    details.appendChild(summary);
    var moves = round.moves.slice().sort(function(a, b) {
        var aMine = a.to === storyTeamId || a.from === storyTeamId ? 0 : 1;
        var bMine = b.to === storyTeamId || b.from === storyTeamId ? 0 : 1;
        return aMine - bMine;
    });
    moves.forEach(function(move) {
        var player = findStoryPlayer(move.playerId);
        var from = getStoryTeam(move.from);
        var to = getStoryTeam(move.to);
        var row = document.createElement("p");
        row.className = "story-league-note";
        row.textContent = (player ? player.name : move.playerId) + ": " + (from ? from.name : "") + " → " + (to ? to.name : "");
        details.appendChild(row);
    });
    panel.appendChild(details);
}

// ---- guardado de la Story: JSON versionado en localStorage (caché offline); cloud-save.js lo sube a Supabase ----
var STORY_SAVE_KEY = "w7.story";
var STORY_SAVE_VERSION = 1;
// contenido del último guardado (sin savedAt), para no reescribir ni subir lo mismo en cada render
var lastStorySaveContent = null;

function createStorySnapshot() {
    if (!storyTeamId) {
        return null;
    }
    return {
        version: STORY_SAVE_VERSION,
        savedAt: Date.now(),
        teamId: storyTeamId,
        season: storyCurrentSeason,
        day: storyCurrentDay,
        activeTab: storyActiveTab,
        league: storyLeague,
        previousLeagueOrder: storyPreviousLeagueOrder,
        leagueOrders: storyLeagueOrders,
        leagueOrdersSeason: storyLeagueOrdersSeason,
        leaguesClosedSeason: storyLeaguesClosedSeason,
        nextSeason: storyNextSeason,
        calendar: storyCalendar,
        homeCup: storyHomeCupRounds,
        champions: storyChampionsCup,
        letdown: storyLetdownCupRounds,
        playerClubs: storyPlayerClubs,
        contract: storyContract,
        contractFired: storyContractFired,
        contractNotice: storyContractNotice,
        transferRound: storyTransferRound
    };
}

function getStorySnapshotContent(snapshot) {
    var copy = Object.assign({}, snapshot);
    delete copy.savedAt;
    return JSON.stringify(copy);
}

function isValidStorySnapshot(snapshot) {
    return !!snapshot && snapshot.version === STORY_SAVE_VERSION && !!getStoryTeam(snapshot.teamId) &&
        Array.isArray(snapshot.calendar) && !!snapshot.league;
}

function readStorySave() {
    try {
        var snapshot = JSON.parse(window.localStorage.getItem(STORY_SAVE_KEY) || "null");
        return isValidStorySnapshot(snapshot) ? snapshot : null;
    } catch (error) {
        return null;
    }
}

// guarda una Story ya armada (también la que baja de la nube) sin tocar el estado en memoria
function storeStorySaveLocally(snapshot) {
    try {
        window.localStorage.setItem(STORY_SAVE_KEY, JSON.stringify(snapshot));
        lastStorySaveContent = getStorySnapshotContent(snapshot);
        return true;
    } catch (error) {
        return false;
    }
}

// guarda la Story en curso si cambió desde el último guardado y avisa a la nube
function saveStoryProgress() {
    var snapshot = createStorySnapshot();
    if (!snapshot || storyCurrentFixture) {
        return;
    }
    var content = getStorySnapshotContent(snapshot);
    if (content === lastStorySaveContent) {
        return;
    }
    if (storeStorySaveLocally(snapshot) && window.cloudSave) {
        window.cloudSave.onStorySaved(snapshot);
    }
}

// carga una Story guardada en el estado del motor; las fechas sin jugar se vuelven a enlazar con syncStoryCalendar
function applyStorySnapshot(snapshot) {
    if (!isValidStorySnapshot(snapshot)) {
        return false;
    }
    storyTeamId = snapshot.teamId;
    storyCurrentSeason = snapshot.season;
    storyCurrentDay = snapshot.day;
    storyActiveTab = snapshot.activeTab || "my-team";
    storyLeague = snapshot.league;
    storyPreviousLeagueOrder = snapshot.previousLeagueOrder || null;
    storyLeagueOrders = snapshot.leagueOrders || {};
    storyLeagueOrdersSeason = snapshot.leagueOrdersSeason || 0;
    storyLeaguesClosedSeason = snapshot.leaguesClosedSeason || 0;
    storyNextSeason = snapshot.nextSeason || null;
    storyCalendar = snapshot.calendar;
    storyHomeCupRounds = snapshot.homeCup || [];
    storyChampionsCup = snapshot.champions || null;
    storyLetdownCupRounds = snapshot.letdown || [];
    storyPlayerClubs = Object.assign({}, snapshot.playerClubs || {});
    applyStoryPlayerClubs();
    // partidas de antes de los contratos: arranca uno con el club actual desde esta temporada
    storyContract = snapshot.contract || null;
    storyContractFired = Boolean(snapshot.contractFired);
    storyContractNotice = snapshot.contractNotice || null;
    storyTransferRound = snapshot.transferRound || null;
    if (!storyContract) {
        signStoryContract(storyTeamId, storyCurrentSeason);
    }
    storyLeagueView = null;
    storyCurrentFixture = null;
    syncStoryCalendar();
    lastStorySaveContent = getStorySnapshotContent(snapshot);
    return true;
}

// estética v2: posición de la foto de fondo de los menús (panorama) y tinte del club en Story
var MENU_PANO_BY_STEP = { 0: "0%", 1: "20%", 2: "30%", 5: "30%", 6: "30%", 9: "40%", 3: "55%", 4: "55%", 7: "45%", 8: "45%", 10: "90%", 11: "90%" };

function setMenuBackdrop(panoX, teamId) {
    var section = document.getElementById("pre-match");
    if (!section) {
        return;
    }
    section.style.setProperty("--menu-pano-x", panoX);
    var team = teamId ? getStoryTeam(teamId) : null;
    var kit = team && team.jersey && team.jersey["home-kit"];
    var teamProps = ["--menu-tint", "--menu-team", "--menu-team-ink", "--menu-team2", "--menu-team2-ink"];
    if (kit && kit[0]) {
        // el color con más saturación manda (camisetas negras o blancas con un detalle de color)
        var primary = kit[0];
        var secondary = kit[1] || kit[0];
        if (getColorSaturation(secondary) > getColorSaturation(primary) + 0.15) {
            primary = kit[1];
            secondary = kit[0];
        }
        section.style.setProperty("--menu-tint", primary);
        section.style.setProperty("--menu-team", primary);
        section.style.setProperty("--menu-team-ink", getReadableInk(primary));
        section.style.setProperty("--menu-team2", secondary);
        section.style.setProperty("--menu-team2-ink", getReadableInk(secondary));
    } else {
        teamProps.forEach(function(name) {
            section.style.removeProperty(name);
        });
    }
}

// saturación (0 a 1) de un color #rrggbb, para elegir el color principal del club
function getColorSaturation(color) {
    var rgb = parseCssColor(color);
    if (!rgb) {
        return 0;
    }
    var values = rgb.map(function(part) {
        return part / 255;
    });
    var max = Math.max.apply(null, values);
    var min = Math.min.apply(null, values);
    return max === 0 ? 0 : (max - min) / max;
}

// cualquier color CSS (hsl, #hex, rgb, nombre) a [r, g, b] de 0 a 255; null si no se entiende
function parseCssColor(color) {
    if (!color) {
        return null;
    }
    var probe = document.createElement("span");
    probe.style.color = "";
    probe.style.color = color;
    if (!probe.style.color) {
        return null;
    }
    document.body.appendChild(probe);
    var computed = getComputedStyle(probe).color;
    probe.remove();
    var parts = computed.match(/[\d.]+/g);
    return parts && parts.length >= 3 ? [Number(parts[0]), Number(parts[1]), Number(parts[2])] : null;
}

// texto negro o blanco según qué tan claro es el color (cualquier color CSS)
function getReadableInk(hex) {
    var rgb = parseCssColor(hex);
    if (!rgb) {
        return "#ffffff";
    }
    // luminancia relativa (WCAG): gana la tinta con más contraste
    var channels = rgb.map(function(part) {
        var value = part / 255;
        return value <= 0.03928 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
    });
    var luminance = 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
    var contrastWithWhite = 1.05 / (luminance + 0.05);
    var contrastWithBlack = (luminance + 0.05) / (0.0067 + 0.05);
    return contrastWithBlack > contrastWithWhite ? "#111111" : "#ffffff";
}

// Story: navegar las pestañas sin pad: flechas a los lados (pestaña anterior / siguiente),
// rueda del mouse en horizontal, teclas ← → y deslizar el dedo sobre el panel en mobile
function enhanceStoryTabs() {
    var strip = document.querySelector("#pre-match .story-tabs:not(.story-league-tabs)");
    if (!strip || strip.parentElement.classList.contains("story-tabs-nav")) {
        return;
    }
    var tabs = Array.prototype.slice.call(strip.querySelectorAll(".wizard-cup-tab"));
    var activeIndex = tabs.findIndex(function(tab) {
        return tab.getAttribute("aria-selected") === "true";
    });
    function goTo(index) {
        if (index >= 0 && index < tabs.length && index !== activeIndex) {
            tabs[index].click();
        }
    }
    var nav = document.createElement("div");
    nav.className = "story-tabs-nav";
    strip.parentElement.insertBefore(nav, strip);
    [["prev", "Previous section", "\u2039", -1], ["next", "Next section", "\u203A", 1]].forEach(function(spec) {
        var arrow = document.createElement("button");
        arrow.type = "button";
        arrow.className = "story-tabs-arrow story-tabs-" + spec[0];
        arrow.setAttribute("aria-label", spec[1]);
        arrow.textContent = spec[2];
        arrow.disabled = activeIndex + spec[3] < 0 || activeIndex + spec[3] >= tabs.length;
        arrow.addEventListener("click", function() {
            goTo(activeIndex + spec[3]);
        });
        if (spec[0] === "prev") {
            nav.appendChild(arrow);
            nav.appendChild(strip);
        } else {
            nav.appendChild(arrow);
        }
    });
    // rueda vertical del mouse: desliza la fila de costado
    strip.addEventListener("wheel", function(event) {
        if (Math.abs(event.deltaY) > Math.abs(event.deltaX) && strip.scrollWidth > strip.clientWidth) {
            strip.scrollLeft += event.deltaY;
            event.preventDefault();
        }
    }, { passive: false });
    // teclado: ← → cambian de pestaña
    strip.addEventListener("keydown", function(event) {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            goTo(activeIndex + (event.key === "ArrowRight" ? 1 : -1));
            requestAnimationFrame(function() {
                var focused = document.querySelector("#pre-match .story-tabs:not(.story-league-tabs) .wizard-cup-tab[aria-selected=\"true\"]");
                if (focused) {
                    focused.focus();
                }
            });
        }
    });
    // mobile: deslizar el dedo sobre el panel pasa a la pestaña de al lado (como el pivot de Metro)
    var panel = document.getElementById("story-tab-panel");
    if (panel) {
        var touchStart = null;
        panel.addEventListener("touchstart", function(event) {
            var touch = event.touches[0];
            touchStart = { x: touch.clientX, y: touch.clientY };
        }, { passive: true });
        panel.addEventListener("touchend", function(event) {
            if (!touchStart) {
                return;
            }
            var touch = event.changedTouches[0];
            var dx = touch.clientX - touchStart.x;
            var dy = touch.clientY - touchStart.y;
            touchStart = null;
            // solo gestos claramente horizontales, y no sobre una tabla que se desliza sola
            if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 2 && !event.target.closest(".wizard-cup-tab-panel table")) {
                goTo(activeIndex + (dx < 0 ? 1 : -1));
            }
        }, { passive: true });
    }
}

// tile de la pantalla de elegir competencia: rótulo chico, nombre grande y fino, una línea de qué hace
function createCompetitionTile(label, name, description) {
    var button = document.createElement("button");
    button.type = "button";
    button.className = "wizard-choice wizard-match-type competition-tile";
    [["competition-tile-label", label], ["competition-tile-name", name], ["competition-tile-text", description]].forEach(function(part) {
        var span = document.createElement("span");
        span.className = part[0];
        span.textContent = part[1];
        button.appendChild(span);
    });
    return button;
}

// marca el botón principal visible de la pantalla para mostrarlo como columna lima (como "start" en la pantalla 0)
function markActionColumn(enabled) {
    var section = document.getElementById("pre-match");
    if (!section) {
        return;
    }
    Array.prototype.forEach.call(section.querySelectorAll(".action-column"), function(element) {
        element.classList.remove("action-column");
    });
    section.classList.remove("has-action-button");
    if (!enabled) {
        return;
    }
    var candidates = section.querySelectorAll(".competition-tile.is-featured, #wizard-step-content .wizard-nav-button.primary, #wizard-step-content .wizard-team-slot .wizard-nav-button, #wizard-start, #wizard-next");
    // se muestra aunque esté deshabilitado (todavía no elegiste equipo): así el botón siempre está a la vista
    var action = Array.prototype.find.call(candidates, function(element) {
        return !element.classList.contains("hidden") && element.getClientRects().length > 0;
    });
    if (action) {
        action.classList.add("action-column");
        section.classList.add("has-action-button");
        // un botón reservado (Start story sin equipo) queda visible pero deshabilitado
        if (action.classList.contains("is-reserved")) {
            action.removeAttribute("aria-hidden");
        }
    }
    // si el contenido cambia sin volver a dibujar la pantalla (elegir equipo, confirmar), se vuelve a marcar
    if (!section.dataset.actionObserver) {
        section.dataset.actionObserver = "true";
        var pending = false;
        new MutationObserver(function() {
            if (pending || !section.classList.contains("has-action-column")) {
                return;
            }
            pending = true;
            requestAnimationFrame(function() {
                pending = false;
                var current = section.querySelector(".action-column");
                if (!current || current.classList.contains("hidden") || !current.isConnected) {
                    markActionColumn(true);
                }
            });
        }).observe(section, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "disabled"] });
    }
}

function getStoryTeamName() {
    var team = tournamentTeams.find(function(candidate) {
        return candidate.id === storyTeamId;
    });
    return team ? team.name : "";
}

function renderStorySelection(list) {
    var previewTeam = tournamentTeams.find(function(team) {
        return team.id === previewTeamId;
    });
    var preview = document.createElement("section");
    preview.className = "wizard-team-slot wizard-cup-preview" + (previewTeam ? "" : " is-empty");
    var previewName = document.createElement("strong");
    previewName.textContent = previewTeam ? previewTeam.name : "Pick a team";
    preview.appendChild(previewName);
    preview.appendChild(createTeamEnergy(previewTeam || null));
    if (previewTeam) {
        var objective = document.createElement("p");
        objective.className = "story-contract";
        objective.textContent = "Objective: " + getStoryClubObjective(previewTeam.id) + " · " +
            window.storyContracts.seasons + "-season contract";
        preview.appendChild(objective);
    }
    var startStoryButton = document.createElement("button");
    startStoryButton.type = "button";
    startStoryButton.className = "wizard-nav-button primary";
    startStoryButton.textContent = storyChangingClub ? "Join club" : "Start story";
    startStoryButton.disabled = !previewTeam;
    startStoryButton.classList.toggle("is-reserved", !previewTeam);
    startStoryButton.setAttribute("aria-hidden", previewTeam ? "false" : "true");
    startStoryButton.tabIndex = previewTeam ? 0 : -1;
    startStoryButton.addEventListener("click", function() {
        if (previewTeam && storyChangingClub) {
            changeStoryClub(previewTeam.id);
            storyChangingClub = false;
            previewTeamId = null;
            wizardStep = 10;
            renderPreMatchWizard();
        } else if (previewTeam) {
            storyTeamId = previewTeam.id;
            storyPlayerClubs = {};
            storyTransferRound = null;
            applyStoryPlayerClubs();
            signStoryContract(previewTeam.id, 1);
            storyContractNotice = null;
            storyCurrentSeason = 1;
            storyCurrentDay = 1;
            storyLeague = null;
            storyPreviousLeagueOrder = null;
            storyLeagueView = null;
            storyNextSeason = null;
            storyLeaguesClosedSeason = 0;
            startStorySeason();
            previewTeamId = null;
            wizardStep = 10;
            renderPreMatchWizard();
        }
    });
    preview.appendChild(startStoryButton);
    wizardContent.appendChild(preview);

    var storyWarning = document.createElement("div");
    storyWarning.className = "wizard-cup-warning";
    var warningText = document.createElement("p");
    warningText.textContent = storyChangingClub
        ? "You keep the season and the day. Next season you play in your new club's league."
        : "Starting a new story may overwrite your saved story.";
    storyWarning.appendChild(warningText);
    wizardContent.appendChild(storyWarning);

    list.className = "wizard-team-list";
    wizardContent.appendChild(list);
    renderWizardTeamGrid(
        list,
        function(team) {
            return team.id === previewTeamId;
        },
        function(team) {
            // cambio de club: el club actual no se puede elegir
            return storyChangingClub && team.id === storyTeamId;
        },
        function(team) {
            previewTeamId = team.id;
            renderPreMatchWizard();
        }
    );
}

function renderVault(list) {
    // versión 2: el Vault queda vacío hasta definir qué va adentro
}

function renderCupStandings(panel) {
    var table = document.createElement("table");
    table.className = "wizard-cup-table";
    var header = document.createElement("thead");
    var headerRow = document.createElement("tr");
    [
        "Pos.",
        "Team",
        "Pts",
        "GD"
    ].forEach(function(label) {
        var cell = document.createElement("th");
        cell.scope = "col";
        cell.textContent = label;
        headerRow.appendChild(cell);
    });
    header.appendChild(headerRow);
    table.appendChild(header);

    var body = document.createElement("tbody");
    getCupStandings().forEach(function(standing, index) {
        var row = document.createElement("tr");
        [
            index + 1,
            standing.team.name,
            standing.points,
            standing.goalDifference
        ].forEach(function(value, columnIndex) {
            var cell = document.createElement("td");
            cell.textContent = String(value);
            if (columnIndex === 1) {
                cell.className = "wizard-cup-team-name";
            }
            row.appendChild(cell);
        });
        body.appendChild(row);
    });
    table.appendChild(body);
    panel.appendChild(table);
}

// rounds, playerTeamId y cupName opcionales: sin ellos dibuja la copa; Story pasa la Home Cup
function renderKirinBracket(panel, rounds, playerTeamId, cupName) {
    var kirinRounds = rounds || window.kirinRounds;
    var cupPlayerTeamId = rounds ? playerTeamId : window.cupPlayerTeamId;
    var bracketName = cupName || (getSelectedCup() ? getSelectedCup().name : "the cup");
    var bracket = document.createElement("div");
    bracket.className = "wizard-kirin-bracket";
    // cantidad de columnas según las rondas: 3 con 8 equipos, 4 con 16
    bracket.style.gridTemplateColumns = "repeat(" + kirinRounds.length + ", minmax(200px, 1fr))";
    bracket.style.minWidth = (kirinRounds.length * 215) + "px";
    bracket.setAttribute("aria-label", "Knockout bracket of " + bracketName);

    kirinRounds.forEach(function(round, roundIndex) {
        var roundColumn = document.createElement("section");
        roundColumn.className = "wizard-kirin-round";
        var heading = document.createElement("h3");
        heading.textContent = round.name;
        roundColumn.appendChild(heading);

        round.matches.forEach(function(match, matchIndex) {
            var matchCard = document.createElement("div");
            matchCard.className = "wizard-kirin-match";
            var sourceMatches = match.sourceMatchIndexes && kirinRounds[roundIndex - 1]
                ? match.sourceMatchIndexes.map(function(sourceIndex) {
                    return kirinRounds[roundIndex - 1].matches[sourceIndex];
                })
                : null;
            [0, 1].forEach(function(teamIndex) {
                var teamId = teamIndex === 0 ? match.homeTeamId : match.awayTeamId;
                var team = teamId ? getKirinTeam(teamId) : null;
                var teamRow = document.createElement("div");
                teamRow.className = "wizard-kirin-team";
                if (match.result && match.result.winnerTeamId === teamId) {
                    teamRow.classList.add("is-winner");
                } else if (match.result && teamId) {
                    teamRow.classList.add("is-eliminated");
                }
                var teamName = document.createElement("span");
                if (team) {
                    teamName.textContent = team.name +
                        (team.id === cupPlayerTeamId ? " · P1" : " · COM");
                } else if (match.seedLabels) {
                    teamName.textContent = match.seedLabels[teamIndex];
                } else if (sourceMatches) {
                    teamName.textContent = "Winner " +
                        (kirinRounds[roundIndex - 1].name.toLowerCase()) +
                        " " + (match.sourceMatchIndexes[teamIndex] + 1);
                } else {
                    teamName.textContent = "TBD";
                }
                var score = document.createElement("strong");
                if (match.result) {
                    var isWinner = match.result.winnerTeamId === teamId;
                    score.textContent = String(
                        teamIndex === 0 ? match.result.homeGoals : match.result.awayGoals
                    ) + (match.result.shootout && isWinner ? "p" : "");
                }
                teamRow.appendChild(teamName);
                teamRow.appendChild(score);
                matchCard.appendChild(teamRow);
            });

            var matchStatus = document.createElement("span");
            matchStatus.className = "wizard-kirin-match-status";
            matchStatus.textContent = match.result
                ? match.result.shootout
                    ? "Final · penalties"
                    : "Final"
                : match.homeTeamId && match.awayTeamId
                    ? "Pending"
                    : "Tie " + (matchIndex + 1);
            matchCard.appendChild(matchStatus);
            roundColumn.appendChild(matchCard);
        });
        bracket.appendChild(roundColumn);
    });

    panel.appendChild(bracket);
    if (kirinRounds.length && kirinRounds[kirinRounds.length - 1].matches[0].result) {
        var championTeam = getKirinTeam(
            kirinRounds[kirinRounds.length - 1].matches[0].result.winnerTeamId
        );
        var champion = document.createElement("p");
        champion.className = "wizard-kirin-champion";
        champion.textContent = championTeam
            ? "Champion: " + championTeam.name
            : bracketName + " finished.";
        panel.appendChild(champion);
    }
}

function renderCupFixture(panel) {
    var isKirinCup = isEliminationCupSelected();
    var allMatches = isKirinCup
        ? kirinRounds.reduce(function(matches, round) {
            return matches.concat(round.matches);
        }, [])
        : cupMatches;
    var playerMatches = allMatches.filter(function(match) {
        return match.homeTeamId === cupPlayerTeamId ||
            match.awayTeamId === cupPlayerTeamId;
    }).sort(function(first, second) {
        return first.round - second.round;
    });

    var table = document.createElement("table");
    table.className = "wizard-cup-table wizard-cup-fixture";
    var header = document.createElement("thead");
    var headerRow = document.createElement("tr");
    [isKirinCup ? "Round" : "Matchday", "Home", "Result", "Away"].forEach(function(label) {
        var cell = document.createElement("th");
        cell.scope = "col";
        cell.textContent = label;
        headerRow.appendChild(cell);
    });
    header.appendChild(headerRow);
    table.appendChild(header);

    var body = document.createElement("tbody");
    playerMatches.forEach(function(match) {
        var homeTeam = tournamentTeams.find(function(team) {
            return team.id === match.homeTeamId;
        });
        var awayTeam = tournamentTeams.find(function(team) {
            return team.id === match.awayTeamId;
        });
        var row = document.createElement("tr");
        [
            isKirinCup ? (kirinRounds[match.round - 1].name) : "Matchday " + match.round,
            homeTeam
                ? homeTeam.name + (homeTeam.id === cupPlayerTeamId ? " · P1" : " · COM")
                : "",
            match.result
                ? match.result.homeGoals +
                    (match.result.shootout && match.result.winnerTeamId === match.homeTeamId ? "p" : "") +
                    " - " + match.result.awayGoals +
                    (match.result.shootout && match.result.winnerTeamId === match.awayTeamId ? "p" : "") +
                    (match.result.shootout ? " · Penalties" : " · Completed")
                : "",
            awayTeam
                ? awayTeam.name + (awayTeam.id === cupPlayerTeamId ? " · P1" : " · COM")
                : ""
        ].forEach(function(value) {
            var cell = document.createElement("td");
            cell.textContent = String(value);
            row.appendChild(cell);
        });
        body.appendChild(row);
    });
    table.appendChild(body);
    panel.appendChild(table);
    if (isKirinCup && !playerMatches.some(function(match) {
        return !match.result;
    })) {
        var status = document.createElement("p");
        status.className = "wizard-cup-empty-state";
        status.textContent = playerMatches.some(function(match) {
            return match.result && match.result.winnerTeamId !== cupPlayerTeamId;
        }) ? "P1 was knocked out." : "No matches left.";
        panel.appendChild(status);
    }
}

// ---- guardado de la copa (un solo slot en localStorage, formato compacto de texto) ----
// formato: version|idCopa|idEquipoP1|id1,id2,...|r1,r2,...
// cada resultado, en el orden del fixture (o de las rondas del cuadro), es "" si falta jugar o
// "golesLocal.golesVisitante.ganador[p][s]": ganador = índice del lugar en base 36 ("-" si empate),
// p = definido por penales, s = simulado. El fixture y el cuadro se regeneran al cargar.
var TOURNAMENT_SAVE_KEY = "w6.save";
var TOURNAMENT_SAVE_VERSION = "1";

function getCupFlatMatches() {
    return isEliminationCupSelected()
        ? kirinRounds.reduce(function(matches, round) {
            return matches.concat(round.matches);
        }, [])
        : cupMatches;
}

function encodeTournament() {
    var cup = getSelectedCup();
    if (!cup || !cupPlayerTeamId) {
        return null;
    }
    var results = getCupFlatMatches().map(function(match) {
        var result = match.result;
        if (!result) {
            return "";
        }
        var winnerIndex = result.winnerTeamId ? cupTeamSlots.indexOf(result.winnerTeamId) : -1;
        return result.homeGoals + "." + result.awayGoals + "." +
            (winnerIndex < 0 ? "-" : winnerIndex.toString(36)) +
            (result.shootout ? "p" : "") + (result.simulated ? "s" : "");
    });
    return [TOURNAMENT_SAVE_VERSION, cup.id, cupPlayerTeamId, cupTeamSlots.join(","), results.join(",")].join("|");
}

// ---- código de partida para copiar y pegar (mismo contenido que el guardado, compactado) ----
// formato: "W6" + versión + copa + lugar de P1 + equipos + resultados + control
// - copa: índice en la lista de copas; P1: índice de su lugar; equipos: índice en tournamentTeams
// - cada resultado ocupa 4 caracteres: goles local, goles visitante, ganador (índice del lugar, o
//   la cantidad de lugares si es empate) y marcas (1 = penales, 2 = simulado); "." = sin jugar.
//   Los "." del final se omiten.
// - control: 2 caracteres para detectar códigos incompletos o mal copiados.
// Todos los números van en una base de 64 símbolos, un carácter por número.
var SAVE_CODE_PREFIX = "W6";
var SAVE_CODE_VERSION = "3";
// versión 3: la copa y cada equipo viajan como una huella de 2 caracteres de su id, así el código
// no depende del orden de teams.js (agregar o reordenar equipos no rompe códigos viejos).
// La versión 2 (por posición en la lista) se sigue pudiendo cargar.

function getSaveCodeIdToken(id) {
    var hash = 0;
    for (var index = 0; index < id.length; index++) {
        hash = (hash * 31 + id.charCodeAt(index)) % 4096;
    }
    return encodeSaveCodeNumber(hash, 2);
}

// huella -> elemento; si dos ids comparten huella, esa huella no se puede usar (queda ambigua)
function findByIdToken(items, token) {
    var matches = items.filter(function(item) {
        return getSaveCodeIdToken(item.id) === token;
    });
    return matches.length === 1 ? matches[0] : null;
}
var SAVE_CODE_ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_";

function getSaveCodeTeamWidth() {
    return tournamentTeams.length <= SAVE_CODE_ALPHABET.length ? 1 : 2;
}

function encodeSaveCodeNumber(value, width) {
    var size = SAVE_CODE_ALPHABET.length;
    var text = "";
    for (var digit = 0; digit < (width || 1); digit++) {
        text = SAVE_CODE_ALPHABET.charAt(value % size) + text;
        value = Math.floor(value / size);
    }
    if (value > 0) {
        throw new Error("Number out of range for the game code.");
    }
    return text;
}

function decodeSaveCodeNumber(text) {
    var value = 0;
    for (var index = 0; index < text.length; index++) {
        var digit = SAVE_CODE_ALPHABET.indexOf(text.charAt(index));
        if (digit === -1) {
            return NaN;
        }
        value = value * SAVE_CODE_ALPHABET.length + digit;
    }
    return value;
}

function getSaveCodeChecksum(text) {
    var sum = 0;
    for (var index = 0; index < text.length; index++) {
        sum = (sum + text.charCodeAt(index) * (index + 1)) % 4096;
    }
    return encodeSaveCodeNumber(sum, 2);
}

// a partir del guardado de texto (formato versión 1) arma el código compacto
function createTournamentCode(rawSave) {
    var raw = rawSave || encodeTournament();
    if (!raw) {
        return null;
    }
    var parts = raw.split("|");
    var cups = getCupCompetitions();
    var cupIndex = cups.findIndex(function(cup) {
        return cup.id === parts[1];
    });
    var slots = parts[3].split(",");
    var teamWidth = getSaveCodeTeamWidth();

    try {
        var ambiguous = [parts[1]].concat(slots).some(function(id, index) {
            var pool = index === 0 ? cups : tournamentTeams;
            return !findByIdToken(pool, getSaveCodeIdToken(id));
        });
        if (cupIndex === -1 || ambiguous) {
            return null;
        }
        var body = getSaveCodeIdToken(parts[1]) +
            encodeSaveCodeNumber(slots.indexOf(parts[2])) +
            slots.map(getSaveCodeIdToken).join("");

        var results = parts[4].split(",").map(function(token) {
            if (token === "") {
                return ".";
            }
            var fields = /^(\d+)\.(\d+)\.([0-9a-z-])(p?)(s?)$/.exec(token);
            var winner = fields[3] === "-" ? slots.length : parseInt(fields[3], 36);
            var flags = (fields[4] ? 1 : 0) + (fields[5] ? 2 : 0);
            return encodeSaveCodeNumber(Number(fields[1])) + encodeSaveCodeNumber(Number(fields[2])) +
                encodeSaveCodeNumber(winner) + encodeSaveCodeNumber(flags);
        }).join("").replace(/\.+$/, "");

        var code = SAVE_CODE_PREFIX + SAVE_CODE_VERSION + body + results;
        return code + getSaveCodeChecksum(code);
    } catch (error) {
        return null;
    }
}

// del código compacto vuelve al guardado de texto (formato versión 1); null si el código no sirve
function decodeTournamentCode(input) {
    var code = String(input || "").replace(/\s+/g, "");
    var version = code.charAt(SAVE_CODE_PREFIX.length);
    var header = SAVE_CODE_PREFIX + version;
    if (code.length < header.length + 4 || code.indexOf(SAVE_CODE_PREFIX) !== 0 ||
        (version !== "2" && version !== "3")) {
        return null;
    }
    var byId = version === "3";
    var content = code.slice(0, -2);
    if (getSaveCodeChecksum(content) !== code.slice(-2)) {
        return null;
    }

    var cursor = header.length;
    function read(width) {
        var value = decodeSaveCodeNumber(content.substr(cursor, width));
        cursor += width;
        return value;
    }

    function readToken() {
        var token = content.substr(cursor, 2);
        cursor += 2;
        return token;
    }

    var cup = byId
        ? findByIdToken(getCupCompetitions(), readToken())
        : getCupCompetitions()[read(1)];
    if (!cup) {
        return null;
    }
    var playerSlot = read(1);
    var teamWidth = getSaveCodeTeamWidth();
    var slots = [];
    for (var slotIndex = 0; slotIndex < cup.teamCount; slotIndex++) {
        var team = byId
            ? findByIdToken(tournamentTeams, readToken())
            : tournamentTeams[read(teamWidth)];
        if (!team) {
            return null;
        }
        slots.push(team.id);
    }
    if (!slots[playerSlot]) {
        return null;
    }

    var results = [];
    while (cursor < content.length) {
        if (content.charAt(cursor) === ".") {
            results.push("");
            cursor += 1;
            continue;
        }
        var homeGoals = read(1);
        var awayGoals = read(1);
        var winner = read(1);
        var flags = read(1);
        if ([homeGoals, awayGoals, winner, flags].some(isNaN) || winner > slots.length || flags > 3) {
            return null;
        }
        results.push(homeGoals + "." + awayGoals + "." +
            (winner === slots.length ? "-" : winner.toString(36)) +
            (flags & 1 ? "p" : "") + (flags & 2 ? "s" : ""));
    }

    // los partidos sin jugar del final no viajan en el código: se completan según el fixture
    var matchCount = getTournamentMatchCount(cup, slots);
    if (results.length > matchCount) {
        return null;
    }
    while (results.length < matchCount) {
        results.push("");
    }

    return [TOURNAMENT_SAVE_VERSION, cup.id, slots[playerSlot], slots.join(","), results.join(",")].join("|");
}

// cantidad de partidos de la copa, armando el fixture sin tocar el estado actual
function getTournamentMatchCount(cup, slots) {
    var previous = {
        competitionId: selectedCompetitionId, slots: cupTeamSlots,
        rounds: kirinRounds, matches: cupMatches
    };
    selectedCompetitionId = cup.id;
    cupTeamSlots = slots;
    var count;
    try {
        count = cup.format === tournamentConfig.formats.elimination
            ? createKirinBracket().reduce(function(total, round) {
                return total + round.matches.length;
            }, 0)
            : createCupSchedule().length;
    } finally {
        selectedCompetitionId = previous.competitionId;
        cupTeamSlots = previous.slots;
        kirinRounds = previous.rounds;
        cupMatches = previous.matches;
    }
    return count;
}

// ---- perfil guardado (localStorage): la última copa comenzada, el Vault y el modo día / noche ----
// las claves van escritas en las funciones: el perfil se lee al arrancar, antes de que se ejecute
// esta parte del archivo
var PROFILE_KEY = "w6.profile";

function readProfile() {
    var profile = null;
    try {
        profile = JSON.parse(window.localStorage.getItem("w6.profile") || "null");
    } catch (error) {
        profile = null;
    }
    if (!profile || typeof profile !== "object") {
        // primera vez: se toma la copa del guardado anterior, si había
        var legacyCup = null;
        try {
            legacyCup = window.localStorage.getItem("w6.save");
        } catch (error) {
            legacyCup = null;
        }
        profile = { cup: legacyCup, vault: [], theme: "dark" };
    }
    return {
        cup: typeof profile.cup === "string" && profile.cup ? profile.cup : null,
        vault: Array.isArray(profile.vault) ? profile.vault.slice() : [],
        theme: profile.theme === "light" ? "light" : "dark"
    };
}

// guarda el estado actual: si hay una copa abierta, esa; si no, la que ya estaba guardada
function writeProfile() {
    var stored = readProfile();
    var profile = {
        cup: cupStarted && cupPlayerTeamId ? (encodeTournament() || stored.cup) : stored.cup,
        vault: Object.keys(typeof vaultUnlockedCups === "object" && vaultUnlockedCups ? vaultUnlockedCups : {}),
        theme: document.documentElement.dataset.theme === "light" ? "light" : "dark"
    };
    try {
        window.localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
        return window.localStorage.getItem(PROFILE_KEY) === JSON.stringify(profile);
    } catch (error) {
        return false;
    }
}

function getProfileCupName() {
    var raw = readProfile().cup;
    var parts = raw ? raw.split("|") : [];
    var cup = parts.length === 5 ? getCupCompetitions().find(function(candidate) {
        return candidate.id === parts[1];
    }) : null;
    return cup ? cup.name : null;
}

// ---- código del perfil (para llevarlo a otro navegador): "W64" + tema + Vault + copa + control ----
// tema: "d" / "l" · Vault: 2 caracteres con un bit por copa (en el orden de la lista de copas) ·
// copa: "0" si no hay; "1" + el código de copa (versión 3) sin su prefijo ni su control
var PROFILE_CODE_HEADER = "W64";

function createProfileCode() {
    var profile = readProfile();
    var mask = 0;
    getCupCompetitions().forEach(function(cup, index) {
        if (profile.vault.indexOf(cup.id) !== -1) {
            mask |= 1 << index;
        }
    });
    var cupPart = "0";
    if (profile.cup) {
        var cupCode = createTournamentCode(profile.cup);
        if (!cupCode) {
            return null;
        }
        cupPart = "1" + cupCode.slice(SAVE_CODE_PREFIX.length + 1, -2);
    }
    var body = PROFILE_CODE_HEADER + (profile.theme === "light" ? "l" : "d") +
        encodeSaveCodeNumber(mask, 2) + cupPart;
    return body + getSaveCodeChecksum(body);
}

// devuelve { theme, vault, cup } o null si el código no sirve
function decodeProfileCode(input) {
    var code = String(input || "").replace(/\s+/g, "");
    if (code.indexOf(PROFILE_CODE_HEADER) !== 0 || code.length < PROFILE_CODE_HEADER.length + 6) {
        return null;
    }
    var content = code.slice(0, -2);
    if (getSaveCodeChecksum(content) !== code.slice(-2)) {
        return null;
    }
    var cursor = PROFILE_CODE_HEADER.length;
    var themeChar = content.charAt(cursor);
    if (themeChar !== "d" && themeChar !== "l") {
        return null;
    }
    var mask = decodeSaveCodeNumber(content.substr(cursor + 1, 2));
    if (isNaN(mask)) {
        return null;
    }
    var vault = getCupCompetitions().filter(function(cup, index) {
        return (mask >> index) & 1;
    }).map(function(cup) {
        return cup.id;
    });
    var cupFlag = content.charAt(cursor + 3);
    var cup = null;
    if (cupFlag === "1") {
        var cupBody = SAVE_CODE_PREFIX + "3" + content.slice(cursor + 4);
        cup = decodeTournamentCode(cupBody + getSaveCodeChecksum(cupBody));
        if (!cup) {
            return null;
        }
    } else if (cupFlag !== "0") {
        return null;
    }
    return { theme: themeChar === "l" ? "light" : "dark", vault: vault, cup: cup };
}

// aplica un perfil cargado desde un código: lo guarda y actualiza el tema y el Vault
function applyProfile(profile) {
    try {
        window.localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    } catch (error) {
        return false;
    }
    setDarkMode(profile.theme !== "light");
    vaultUnlockedCups = {};
    profile.vault.forEach(function(cupId) {
        vaultUnlockedCups[cupId] = true;
    });
    return true;
}

function readSavedTournament() {
    try {
        return window.localStorage.getItem(TOURNAMENT_SAVE_KEY);
    } catch (error) {
        return null;
    }
}

// escribe y relee el dato para confirmar que quedó guardado
function writeTournamentSave() {
    var data = encodeTournament();
    if (!data) {
        return false;
    }
    try {
        window.localStorage.setItem(TOURNAMENT_SAVE_KEY, data);
        return window.localStorage.getItem(TOURNAMENT_SAVE_KEY) === data;
    } catch (error) {
        return false;
    }
}

// nombre de la copa guardada, o null si no hay un guardado reconocible
function getSavedTournamentName() {
    var raw = readSavedTournament();
    var parts = raw ? raw.split("|") : [];
    var cup = parts.length === 5 && parts[0] === TOURNAMENT_SAVE_VERSION
        ? getCupCompetitions().find(function(candidate) {
            return candidate.id === parts[1];
        })
        : null;
    return cup ? cup.name : null;
}

function loadTournament(rawSave) {
    var raw = rawSave !== undefined ? rawSave : readSavedTournament();
    if (!raw) {
        return { ok: false, message: "There's no saved cup." };
    }

    var parts = raw.split("|");
    var cup = parts.length === 5 && parts[0] === TOURNAMENT_SAVE_VERSION
        ? getCupCompetitions().find(function(candidate) {
            return candidate.id === parts[1];
        })
        : null;
    var slots = parts.length === 5 ? parts[3].split(",") : [];
    var corrupt = { ok: false, message: "The saved cup isn't valid." };
    if (!cup || slots.length !== cup.teamCount || slots.indexOf(parts[2]) === -1 ||
        slots.some(function(teamId, index) {
            var team = tournamentTeams.find(function(candidate) {
                return candidate.id === teamId;
            });
            return !team || slots.indexOf(teamId) !== index ||
                (cup.regions && cup.regions.indexOf(team.region) === -1);
        })) {
        return corrupt;
    }

    var previous = {
        competitionId: selectedCompetitionId, slots: cupTeamSlots, playerTeamId: cupPlayerTeamId,
        rounds: kirinRounds, matches: cupMatches, started: cupStarted
    };
    function rollback() {
        selectedCompetitionId = previous.competitionId;
        cupTeamSlots = previous.slots;
        cupPlayerTeamId = previous.playerTeamId;
        kirinRounds = previous.rounds;
        cupMatches = previous.matches;
        cupStarted = previous.started;
        return corrupt;
    }

    selectedCompetitionId = cup.id;
    cupTeamSlots = slots;
    cupPlayerTeamId = parts[2];
    var elimination = cup.format === tournamentConfig.formats.elimination;
    if (elimination) {
        kirinRounds = createKirinBracket();
        cupMatches = [];
    } else {
        cupMatches = createCupSchedule();
        kirinRounds = [];
    }

    var matches = getCupFlatMatches();
    var results = parts[4].split(",");
    if (results.length !== matches.length) {
        return rollback();
    }
    for (var index = 0; index < matches.length; index++) {
        if (results[index] === "") {
            continue;
        }
        var fields = /^(\d+)\.(\d+)\.([0-9a-z-])(p?)(s?)$/.exec(results[index]);
        var winnerId = fields && fields[3] !== "-" ? slots[parseInt(fields[3], 36)] : null;
        if (!fields || (fields[3] !== "-" && !winnerId) || (elimination && !winnerId)) {
            return rollback();
        }
        matches[index].result = {
            homeGoals: Number(fields[1]),
            awayGoals: Number(fields[2]),
            winnerTeamId: winnerId,
            shootout: fields[4] === "p"
        };
        if (fields[5] === "s") {
            matches[index].result.simulated = true;
        }
    }

    if (elimination) {
        advanceKirinBracket();
    }
    var winnersValid = matches.every(function(match) {
        return !match.result || !match.result.winnerTeamId ||
            match.result.winnerTeamId === match.homeTeamId ||
            match.result.winnerTeamId === match.awayTeamId;
    });
    if (!winnersValid) {
        return rollback();
    }

    cupStarted = true;
    cupCurrentMatch = null;
    cupActiveTab = "next-match";
    previewTeamId = null;
    teamGridPage = 0;
    wizardStep = 5;
    return { ok: true, message: cup.name };
}

// botón "Guardar copa" con barra de progreso simulada; al llegar al 100% escribe y confirma
// estado del guardado en el panel de la copa: se guarda solo al terminar cada partido,
// con la misma barra de carga que tenía el botón de guardar
function appendSaveTournamentControl(panel) {
    var wrapper = document.createElement("div");
    wrapper.className = "wizard-save";

    var progress = document.createElement("div");
    progress.className = "wizard-save-progress hidden";
    progress.setAttribute("role", "progressbar");
    progress.setAttribute("aria-label", "Saving cup");
    progress.setAttribute("aria-valuemin", "0");
    progress.setAttribute("aria-valuemax", "100");
    progress.setAttribute("aria-valuenow", "0");
    var progressFill = document.createElement("div");
    progressFill.className = "wizard-save-progress-fill";
    progress.appendChild(progressFill);

    var status = document.createElement("p");
    status.className = "wizard-save-status";
    status.setAttribute("aria-live", "polite");
    status.textContent = "Progress is saved automatically after each match.";

    wrapper.appendChild(progress);
    wrapper.appendChild(status);
    panel.appendChild(wrapper);

    if (!pendingCupAutosave) {
        return;
    }
    pendingCupAutosave = false;
    progress.classList.remove("hidden");
    status.textContent = "Saving…";
    var percent = 0;
    var timer = setInterval(function() {
        percent = Math.min(100, percent + 4);
        progressFill.style.width = percent + "%";
        progress.setAttribute("aria-valuenow", String(percent));
        if (percent < 100) {
            return;
        }
        clearInterval(timer);
        var saved = writeProfile();
        var playedCount = getCupFlatMatches().filter(function(match) {
            return match.result;
        }).length;
        status.textContent = saved
            ? "✓ Saved · " + (getSelectedCup() ? getSelectedCup().name : "Cup") + " · " + playedCount + " of " +
                getCupFlatMatches().length + " matches played."
            : "The cup couldn't be saved.";
    }, 50);
}

// sale de la copa al inicio; la copa sigue guardada para "Continue"
function returnHomeFromCup() {
    writeProfile();
    cupStarted = false;
    cupCurrentMatch = null;
    selectedCompetitionId = tournamentConfig.competitions.friendly.id;
    wizardStep = 0;
    renderPreMatchWizard();
}

function renderCupNextMatch(panel) {
    var isKirinCup = isEliminationCupSelected();
    var allMatches = isKirinCup
        ? kirinRounds.reduce(function(matches, round) {
            return matches.concat(round.matches);
        }, [])
        : cupMatches;
    var nextMatch = allMatches.filter(function(match) {
        return (match.homeTeamId === cupPlayerTeamId ||
            match.awayTeamId === cupPlayerTeamId) && !match.result;
    }).sort(function(first, second) {
        return first.round - second.round;
    })[0];

    if (!nextMatch) {
        var completed = document.createElement("p");
        completed.className = "wizard-cup-empty-state";
        completed.textContent = isKirinCup
            ? kirinRounds.some(function(round) {
                return round.matches.some(function(match) {
                    return match.result && match.result.winnerTeamId !== cupPlayerTeamId &&
                        (match.homeTeamId === cupPlayerTeamId || match.awayTeamId === cupPlayerTeamId);
                });
            }) ? "P1 was knocked out." : (getSelectedCup() ? getSelectedCup().name : "The cup") + " has finished."
            : "No matches left.";
        panel.appendChild(completed);
        // copa terminada: volver al inicio (si la ganó P1, como un héroe)
        var homeButton = document.createElement("button");
        homeButton.type = "button";
        homeButton.className = "wizard-nav-button primary wizard-cup-play-match";
        homeButton.textContent = getCupChampionId() === cupPlayerTeamId ? "Return as a hero" : "Back to home";
        homeButton.addEventListener("click", returnHomeFromCup);
        panel.appendChild(homeButton);
        appendSaveTournamentControl(panel);
        return;
    }

    var homeTeam = tournamentTeams.find(function(team) {
        return team.id === nextMatch.homeTeamId;
    });
    var awayTeam = tournamentTeams.find(function(team) {
        return team.id === nextMatch.awayTeamId;
    });
    var round = document.createElement("p");
    round.className = "wizard-cup-next-round";
    round.textContent = isKirinCup
        ? kirinRounds[nextMatch.round - 1].name
        : "Matchday " + nextMatch.round;
    panel.appendChild(round);

    var matchup = document.createElement("div");
    matchup.className = "wizard-cup-next-match";
    var labels = document.createElement("div");
    labels.className = "wizard-cup-next-labels";
    [homeTeam, awayTeam].forEach(function(team, index) {
        if (index > 0) {
            var matchupSeparator = document.createElement("span");
            matchupSeparator.className = "wizard-cup-vs";
            matchupSeparator.textContent = "vs";
            matchup.appendChild(matchupSeparator);
            labels.appendChild(document.createElement("span"));
        }

        var teamName = document.createElement("strong");
        teamName.textContent = team
            ? team.name + (team.id === cupPlayerTeamId ? " · P1" : " · COM")
            : "";
        matchup.appendChild(teamName);

        var teamLabel = document.createElement("span");
        teamLabel.textContent = team && team.id === cupPlayerTeamId ? "1P" : "COM";
        labels.appendChild(teamLabel);
    });
    panel.appendChild(matchup);
    panel.appendChild(labels);

    var playMatchButton = document.createElement("button");
    playMatchButton.type = "button";
    playMatchButton.className = "wizard-nav-button primary wizard-cup-play-match";
    playMatchButton.textContent = "Go to match";
    playMatchButton.addEventListener("click", function() {
        startCupMatch(nextMatch);
    });
    panel.appendChild(playMatchButton);
    appendSaveTournamentControl(panel);
}

function renderCupDashboard() {
    checkVaultUnlock();
    // P1 acaba de ganar la copa: pantalla de campeón una sola vez
    if (!cupChampionScreenShown && cupPlayerTeamId && getCupChampionId() === cupPlayerTeamId) {
        cupChampionScreenShown = true;
        setTimeout(showCupChampionScreen, 0);
    }
    wizardContent.innerHTML = "";
    var competitionName = getSelectedCup().name;
    var dashboard = document.createElement("section");
    dashboard.className = "wizard-cup-dashboard";
    dashboard.setAttribute("aria-label", competitionName);

    var tabs = document.createElement("div");
    tabs.className = "wizard-cup-tabs";
    tabs.setAttribute("role", "tablist");
    tabs.setAttribute("aria-label", "Sections of " + competitionName);
    [
        { id: "standings", label: "Standings" },
        { id: "fixture", label: "Fixtures" },
        { id: "next-match", label: "Next match" }
    ].forEach(function(tab) {
        var button = document.createElement("button");
        button.type = "button";
        button.className = "wizard-cup-tab";
        button.id = "cup-tab-" + tab.id;
        button.setAttribute("role", "tab");
        button.setAttribute("aria-selected", cupActiveTab === tab.id ? "true" : "false");
        button.setAttribute("aria-controls", "cup-tab-panel");
        button.tabIndex = cupActiveTab === tab.id ? 0 : -1;
        button.textContent = tab.label;
        button.addEventListener("click", function() {
            cupActiveTab = tab.id;
            renderCupDashboard();
        });
        tabs.appendChild(button);
    });
    dashboard.appendChild(tabs);

    var panel = document.createElement("div");
    panel.id = "cup-tab-panel";
    panel.className = "wizard-cup-tab-panel";
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", "cup-tab-" + cupActiveTab);
    if (cupActiveTab === "standings") {
        if (isEliminationCupSelected()) {
            renderKirinBracket(panel);
        } else {
            renderCupStandings(panel);
        }
    } else if (cupActiveTab === "fixture") {
        renderCupFixture(panel);
    } else {
        renderCupNextMatch(panel);
    }
    dashboard.appendChild(panel);
    wizardContent.appendChild(dashboard);
}

function startCupMatch(match) {
    if (!match || match.result) {
        return;
    }

    var playerTeam = tournamentTeams.find(function(team) {
        return team.id === cupPlayerTeamId;
    });
    var opponentId = match.homeTeamId === cupPlayerTeamId
        ? match.awayTeamId
        : match.homeTeamId;
    var opponentTeam = tournamentTeams.find(function(team) {
        return team.id === opponentId;
    });
    if (!playerTeam || !opponentTeam ||
        [match.homeTeamId, match.awayTeamId].indexOf(cupPlayerTeamId) === -1) {
        throw new Error("The cup match teams couldn't be loaded.");
    }

    cupCurrentMatch = match;
    cupShootoutWinnerTeamId = null;
    document.getElementById("cup-return-button").classList.add("hidden");
    homeTeam = tournamentTeams.find(function(team) {
        return team.id === match.homeTeamId;
    });
    awayTeam = tournamentTeams.find(function(team) {
        return team.id === match.awayTeamId;
    });
    if (!homeTeam || !awayTeam) {
        throw new Error("The next cup match teams couldn't be loaded.");
    }
    teams = [homeTeam, awayTeam];
    selectedTeamIds = [playerTeam.id, opponentTeam.id];
    var cupKits = suggestKits(homeTeam, awayTeam);
    selectedKitTypes[homeTeam.id] = cupKits.home;
    selectedKitTypes[awayTeam.id] = cupKits.away;
    kitSuggestionPairing = homeTeam.id + "|" + awayTeam.id;
    kitSuggestionChanged = cupKits.changed;
    matchController.setType("p1-com");
    matchController.setAllowTie(
        !isEliminationCupSelected()
    );
    matchController.setKickoff(null);
    matchController.setComputerStatus("");

    teamGoals = {};
    teams.forEach(function(team) {
        teamGoals[team.id] = 0;
    });
    gameTime = 0;
    matchStartPending = true;
    halftimePending = false;
    secondHalfStarted = false;
    computerGoalSubstitutionDone = {};
    extraTimeStarted = false;
    extraTimeSecondHalfStarted = false;
    shootoutState = null;
    hideShootoutBoard();
    restoreMakeshiftKeeperEnergy(tournamentTeams);
    chronicle.length = 0;
    resetMatchStats();
    activeAction = null;
    attacker = null;
    defender = null;
    currentSelection.attacker = null;
    currentSelection.defender = null;
    recieverPlayer = null;
    kickoffReceiver = null;
    setBallOutOfPlay(null);
    setAvailableSetPiece(null);
    freeKickFromDefenseLine = false;
    headerAvailable = false;
    clearBypassedDribbleOpponent();
    resetFatigue();
    attackerWonDuel = false;
    forcedOption = null;
    foulActionRestriction = null;
    matchSubstitutionTeam = null;
    pendingMatchSubstitution = null;
    pendingLineupSwap = null;
    retiredSubstituteIds = {};
    getCornerPair.count = 0;
    visualizerActionId = null;
    visualizerResultText = null;

    allPlayers = teams.reduce(function(players, team) {
        return players.concat(team.lineup, team.substitutes || []);
    }, []);
    defaultAttacker = getDefaultAttacker(homeTeam);
    if (clockElement) {
        clockElement.textContent = "0";
    }
    resetDiceButtons();
    wizardStep = 3;
    preMatchPanel = null;
    pendingLineupSwap = null;
    renderPreMatchWizard();
}

var pendingCupAutosave = false;
var pendingNewCupId = null;

function returnToCupDashboard() {
    document.getElementById("cup-return-button").classList.add("hidden");
    pendingCupAutosave = true;
    if (isEliminationCupSelected()) {
        advanceKirinBracket();
    }
    cupCurrentMatch = null;
    cupActiveTab = "next-match";
    // se guarda ya (con el resultado y los partidos simulados); la barra del panel es el aviso visual
    writeProfile();
    document.getElementById("app").classList.add("hidden");
    document.getElementById("pre-match").classList.remove("hidden");
    renderPreMatchWizard();
}

// ---- pantalla 0 de cada copa: nombre grande y un dibujo de cuadrados (verde = acento) ----
// "2" verde, "1" gris, "." vacío. Las claves son los ids internos (konami-cup se muestra como Kirin Cup)
var CUP_TITLE_ART = {
    "konami-cup": { columns: 4, rows: ["2..1", ".2..", "1.2.", "...2"] },
    "kirin-cup": { columns: 3, rows: ["111", "121", "111"] },
    "europe-cup": { columns: 12, rows: ["......2.....", ".....22..2..", "..2..222222.", ".22.2222222.", "..222222222.",
        "..22222222..", ".2222222....", "..22.22.22..", "..2...2..2..", "......2....."] },
    "america-cup": { columns: 12, rows: ["..222222....", ".2222222222.", "222222222...", ".222222.....", "..22222.....",
        "...222......", "....22......", ".....22.....", "......2222..", "......22222.", "......2222..",
        ".......222..", "........22..", "........2..."] },
    "africa-cup": { columns: 11, rows: ["..22222....", ".2222222...", "222222222..", "2222222222.", ".222222222.",
        "....22222..", "....2222...", "....22222..", "....2222.2.", ".....222...", "......2...."] },
    "asia-cup": { columns: 12, rows: ["..2222222222", ".22222222222", "222222222222", "22222222222.", ".2222222222.",
        "..222.2222..", "...2..22.2..", "......2...2.", "..........22", ".......2..2."] }
};

function getCupTitleEyebrow(cup) {
    var clubsOnly = Array.isArray(cup.regions) && cup.regions.length === 1 && cup.regions[0] === "club";
    var format = cup.format === tournamentConfig.formats.elimination ? "knockout" : "round robin";
    return (clubsOnly ? "Clubs" : "Nations") + " · " + format + " · " + cup.teamCount + " teams";
}

// al confirmar los equipos aparece la pantalla 0 de la copa; Start entra al panel de la copa
function showCupTitleScreen() {
    var cup = getSelectedCup();
    if (!cup) {
        return;
    }
    var previous = document.getElementById("cup-title-screen");
    if (previous) {
        previous.remove();
    }

    var screen = document.createElement("section");
    screen.id = "cup-title-screen";
    screen.setAttribute("aria-labelledby", "cup-title-name");

    var text = document.createElement("div");
    text.className = "cup-title-text";
    var eyebrow = document.createElement("span");
    eyebrow.className = "cup-title-eyebrow";
    eyebrow.textContent = getCupTitleEyebrow(cup);
    var name = document.createElement("h1");
    name.id = "cup-title-name";
    // la última palabra (Cup) va en verde
    var words = cup.name.split(" ");
    var lastWord = words.pop();
    name.appendChild(document.createTextNode(words.join(" ")));
    name.appendChild(document.createElement("br"));
    var accent = document.createElement("span");
    accent.className = "cup-title-accent";
    accent.textContent = lastWord;
    name.appendChild(accent);
    var start = document.createElement("button");
    start.type = "button";
    start.className = "wizard-nav-button primary cup-title-start";
    start.textContent = "Start";
    start.addEventListener("click", function() {
        screen.remove();
        showCupDashboard();
    });
    text.appendChild(eyebrow);
    text.appendChild(name);
    text.appendChild(start);
    screen.appendChild(text);

    var art = CUP_TITLE_ART[cup.id];
    if (art) {
        var artGrid = document.createElement("div");
        artGrid.className = "cup-title-art" + (art.columns <= 4 ? " is-simple" : "");
        artGrid.setAttribute("aria-hidden", "true");
        artGrid.style.gridTemplateColumns = "repeat(" + art.columns + ", 1fr)";
        art.rows.forEach(function(row) {
            row.split("").forEach(function(cell) {
                var square = document.createElement("i");
                if (cell === "2") {
                    square.className = "is-accent";
                } else if (cell === "1") {
                    square.className = "is-gray";
                }
                artGrid.appendChild(square);
            });
        });
        screen.appendChild(artGrid);
    }

    document.body.appendChild(screen);
    start.focus();
}

// ---- pantalla de campeón: misma base que la pantalla 0, con el equipo en grande y el plantel en prosa ----
var cupChampionScreenShown = false;

function appendCupTitleArt(screen, cup, animated) {
    var art = CUP_TITLE_ART[cup.id];
    if (!art) {
        return;
    }
    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var artGrid = document.createElement("div");
    artGrid.className = "cup-title-art" + (art.columns <= 4 ? " is-simple" : "");
    artGrid.setAttribute("aria-hidden", "true");
    artGrid.style.gridTemplateColumns = "repeat(" + art.columns + ", 1fr)";
    var lit = 0;
    art.rows.forEach(function(row) {
        row.split("").forEach(function(cell) {
            var square = document.createElement("i");
            if (cell === "2") {
                square.className = "is-accent";
            } else if (cell === "1") {
                square.className = "is-gray";
            }
            // campeón: los cuadrados se van encendiendo uno por uno
            if (animated && !reduceMotion && cell !== ".") {
                square.classList.add("is-lighting");
                square.style.animationDelay = (200 + lit * 14) + "ms";
                lit += 1;
            }
            artGrid.appendChild(square);
        });
    });
    screen.appendChild(artGrid);
}

function showCupChampionScreen() {
    var cup = getSelectedCup();
    var team = cupPlayerTeamId ? teams.find(function(candidate) {
        return candidate.id === cupPlayerTeamId;
    }) : null;
    if (!cup || !team) {
        return;
    }
    var previous = document.getElementById("cup-title-screen");
    if (previous) {
        previous.remove();
    }

    var screen = document.createElement("section");
    screen.id = "cup-title-screen";
    screen.className = "is-champion";
    screen.setAttribute("aria-labelledby", "cup-title-name");

    var text = document.createElement("div");
    text.className = "cup-title-text";
    var eyebrow = document.createElement("span");
    eyebrow.className = "cup-title-eyebrow cup-champion-eyebrow";
    eyebrow.textContent = "Champion · " + cup.name;
    var name = document.createElement("h1");
    name.id = "cup-title-name";
    name.className = "cup-champion-name";
    name.textContent = team.name;
    // plantel completo en prosa, sin posiciones
    var squad = getSelectedSquad(team);
    var players = squad.starters.concat(squad.substitutes).map(function(player) {
        return player && player.name;
    }).filter(Boolean);
    var squadText = document.createElement("p");
    squadText.className = "cup-champion-squad";
    squadText.textContent = players.join(", ") + ".";
    var back = document.createElement("button");
    back.type = "button";
    back.className = "wizard-nav-button primary cup-title-start";
    back.textContent = "Return as a hero";
    back.addEventListener("click", function() {
        screen.remove();
        returnHomeFromCup();
    });
    text.appendChild(eyebrow);
    text.appendChild(name);
    text.appendChild(squadText);
    text.appendChild(back);
    screen.appendChild(text);
    appendCupTitleArt(screen, cup, true);

    document.body.appendChild(screen);
    back.focus();
}

function showCupDashboard() {
    cupChampionScreenShown = false;
    if (!getSelectedCup()) {
        return;
    }

    if (isEliminationCupSelected()) {
        kirinRounds = createKirinBracket();
        cupMatches = [];
        advanceKirinBracket();
    } else {
        cupMatches = createCupSchedule();
        kirinRounds = [];
    }
    cupCurrentMatch = null;
    cupActiveTab = "standings";
    cupStarted = true;
    writeProfile();
    renderPreMatchWizard();
}

function fillCupSlotsRandomly() {
    var availableTeams = getCupTeamPool(getSelectedCup()).filter(function(team) {
        return cupTeamSlots.indexOf(team.id) === -1;
    });
    var competitionName = getSelectedCup().name;
    var emptySlotCount = cupTeamSlots.filter(function(teamId) {
        return !teamId;
    }).length;
    if (availableTeams.length < emptySlotCount) {
        throw new Error("There aren't enough teams to fill the slots of " + competitionName + ".");
    }

    for (var index = availableTeams.length - 1; index > 0; index--) {
        var randomIndex = Math.floor(Math.random() * (index + 1));
        var team = availableTeams[index];
        availableTeams[index] = availableTeams[randomIndex];
        availableTeams[randomIndex] = team;
    }

    availableTeams.slice(0, emptySlotCount).forEach(function(team) {
        addCupTeam(team.id);
    });
    previewTeamId = null;
    renderPreMatchWizard();
}

// equipos especiales (Sega): siguen en teams.js pero por ahora no se muestran en el selector
var HIDDEN_PICKER_REGIONS = ["especial"];

function renderWizardTeamGrid(list, isSelected, isDisabled, onSelect, pool) {
    var orderedTeams = (pool || tournamentTeams).filter(function(team) {
        return HIDDEN_PICKER_REGIONS.indexOf(team.region) === -1;
    }).map(function(team, index) {
        return { team: team, index: index };
    }).sort(function(first, second) {
        var firstRegionIndex = teamGridRegionOrder.indexOf(first.team.region);
        var secondRegionIndex = teamGridRegionOrder.indexOf(second.team.region);
        if (firstRegionIndex === -1) {
            firstRegionIndex = teamGridRegionOrder.length;
        }
        if (secondRegionIndex === -1) {
            secondRegionIndex = teamGridRegionOrder.length;
        }
        return firstRegionIndex - secondRegionIndex || first.index - second.index;
    }).map(function(entry) {
        return entry.team;
    });
    var pageCount = Math.ceil(orderedTeams.length / teamsPerPage);
    var pageStart = teamGridPage * teamsPerPage;
    orderedTeams.slice(pageStart, pageStart + teamsPerPage).forEach(function(team) {
        var card = document.createElement("button");
        card.type = "button";
        card.className = "wizard-team-card wizard-choice";
        // especial bloqueado: caja negra, sin nombre y sin poder elegirlo
        if (isLockedSpecialTeam(team)) {
            card.classList.add("is-locked");
            card.disabled = true;
            card.setAttribute("aria-label", "Locked team");
            card.title = "Win every cup to unlock it";
            list.appendChild(card);
            return;
        }
        card.textContent = team.name;
        card.setAttribute("aria-pressed", isSelected(team) ? "true" : "false");
        card.disabled = isDisabled(team);
        card.addEventListener("click", function() {
            if (!card.disabled) {
                onSelect(team);
            }
        });
        list.appendChild(card);
    });

    var pagination = document.createElement("div");
    pagination.className = "wizard-team-pagination";
    var previousPageButton = document.createElement("button");
    previousPageButton.type = "button";
    previousPageButton.className = "wizard-nav-button";
    previousPageButton.textContent = "← Previous";
    previousPageButton.setAttribute("aria-label", "Previous page of teams");
    previousPageButton.addEventListener("click", function() {
        teamGridPage = (teamGridPage - 1 + pageCount) % pageCount;
        renderPreMatchWizard();
    });
    var pageLabel = document.createElement("span");
    pageLabel.className = "wizard-team-page-label";
    pageLabel.textContent = "Page " + (teamGridPage + 1) + " of " + pageCount;
    var nextPageButton = document.createElement("button");
    nextPageButton.type = "button";
    nextPageButton.className = "wizard-nav-button";
    nextPageButton.textContent = "Next →";
    nextPageButton.setAttribute("aria-label", "Next page of teams");
    nextPageButton.addEventListener("click", function() {
        teamGridPage = (teamGridPage + 1) % pageCount;
        renderPreMatchWizard();
    });
    pagination.appendChild(previousPageButton);
    pagination.appendChild(pageLabel);
    pagination.appendChild(nextPageButton);
    wizardContent.appendChild(pagination);
}

function getSelectedSquad(team) {
    if (!selectedSquads[team.id]) {
        selectedSquads[team.id] = {
            starters: team.lineup.slice(),
            substitutes: Array.isArray(team.substitutes) ? team.substitutes.slice() : []
        };
    }
    return selectedSquads[team.id];
}

function selectLineupPlayer(team, group, playerIndex) {
    if (matchController.isComputerTeam(team.id, selectedTeamIds[1])) {
        return;
    }

    var squad = getSelectedSquad(team);
    var clickedPlayer = squad[group][playerIndex];

    if (!pendingLineupSwap || pendingLineupSwap.teamId !== team.id) {
        pendingLineupSwap = { teamId: team.id, group: group, index: playerIndex };
        lineupSelectionMessage = "Selected: " + clickedPlayer.name + ". Pick another player to swap them.";
    } else if (pendingLineupSwap.group === group) {
        if (pendingLineupSwap.index === playerIndex) {
            pendingLineupSwap = null;
            lineupSelectionMessage = "Selection cancelled.";
        } else {
            // dos de la misma lista (titular–titular o suplente–suplente): intercambian lugares
            var sameGroupPlayer = squad[group][pendingLineupSwap.index];
            squad[group][pendingLineupSwap.index] = clickedPlayer;
            squad[group][playerIndex] = sameGroupPlayer;
            team.lineup = squad.starters.slice();
            team.substitutes = squad.substitutes.slice();
            lastLineupChange = { teamId: team.id, players: [sameGroupPlayer, clickedPlayer] };
            lineupSelectionMessage = sameGroupPlayer.name + " y " + clickedPlayer.name +
                " swap " + (group === "starters" ? "positions" : "places on the bench") + ".";
            pendingLineupSwap = null;
        }
    } else {
        var selectedPlayer = squad[pendingLineupSwap.group][pendingLineupSwap.index];
        squad[pendingLineupSwap.group][pendingLineupSwap.index] = clickedPlayer;
        squad[group][playerIndex] = selectedPlayer;
        team.lineup = squad.starters.slice();
        team.substitutes = squad.substitutes.slice();
        lastLineupChange = { teamId: team.id, players: [selectedPlayer, clickedPlayer] };
        lineupSelectionMessage = group === "substitutes"
            ? clickedPlayer.name + " comes on for " + selectedPlayer.name + "."
            : selectedPlayer.name + " comes on for " + clickedPlayer.name + ".";
        pendingLineupSwap = null;
    }

    renderLineupKeepingScroll();
}

// redibuja el paso de alineaciones sin que la página ni las listas vuelvan arriba
function renderLineupKeepingScroll() {
    var preMatch = document.getElementById("pre-match");
    var pageScroll = preMatch ? preMatch.scrollTop : 0;
    var cardScroll = {};
    wizardContent.querySelectorAll(".wizard-lineup-team").forEach(function(card) {
        cardScroll[card.dataset.teamId] = card.scrollTop;
    });

    renderPreMatchWizard();

    wizardContent.querySelectorAll(".wizard-lineup-team").forEach(function(card) {
        card.scrollTop = cardScroll[card.dataset.teamId] || 0;
    });
    if (preMatch) {
        preMatch.scrollTop = pageScroll;
    }
}

var formationRoleLabels = { goalkeeper: "GK", defender: "DEF", midfielder: "MID", forward: "FWD" };

function getLineupRoleLabel(team, index) {
    return formationRoleLabels[getFormationRole(team, index)] || "";
}

function createLineupPlayerButton(team, group, player, index) {
    var button = document.createElement("button");
    button.type = "button";
    button.className = "wizard-lineup-player";
    var role = document.createElement("span");
    role.className = "wizard-lineup-role";
    role.setAttribute("aria-hidden", "true");
    role.textContent = group === "starters" ? getLineupRoleLabel(team, index) : "SUB";
    button.appendChild(role);
    var label = document.createElement("span");
    label.className = "wizard-lineup-name";
    var naturalEnergy = getNaturalEnergy(player);
    label.textContent = player.name + " · " + getPositionLabel(player.position) + " " +
        (Number(player.energy) < Number(naturalEnergy) ? naturalEnergy + "→" + player.energy : player.energy);
    if (Number(player.energy) < Number(naturalEnergy)) {
        button.classList.add("is-reduced");
        button.title = "Out of his natural position: plays with energy " + player.energy;
    }
    button.appendChild(label);
    if (lastLineupChange && lastLineupChange.teamId === team.id &&
        lastLineupChange.players.indexOf(player) !== -1) {
        button.classList.add("is-changed");
    }
    button.disabled = matchController.isComputerTeam(team.id, selectedTeamIds[1]);
    if (button.disabled) {
        button.title = "The Computer's lineup can't be changed";
    }
    var isSelected = pendingLineupSwap && pendingLineupSwap.teamId === team.id &&
        pendingLineupSwap.group === group && pendingLineupSwap.index === index;
    if (isSelected) {
        button.classList.add("is-selected");
    }
    button.setAttribute("aria-pressed", isSelected ? "true" : "false");
    button.addEventListener("click", function() {
        selectLineupPlayer(team, group, index);
    });
    return button;
}

var availableFormations = ["6-3-1", "5-4-1", "5-3-2", "4-5-1", "4-4-2", "4-3-3", "3-4-3", "3-5-2"];
var selectedFormations = {};

function getTeamFormation(team) {
    if (!selectedFormations[team.id]) {
        selectedFormations[team.id] = availableFormations.indexOf(team.strategy) !== -1
            ? team.strategy
            : "4-4-2";
    }
    return selectedFormations[team.id];
}

function getFormationRole(team, lineupIndex) {
    if (lineupIndex === 0) {
        return "goalkeeper";
    }

    var formation = getTeamFormation(team).split("-").map(function(count) {
        return Number(count);
    });
    var outfieldIndex = lineupIndex - 1;
    if (outfieldIndex < formation[0]) {
        return "defender";
    }
    if (outfieldIndex < formation[0] + formation[1]) {
        return "midfielder";
    }
    return "forward";
}

function updateFormationSelector(team) {
    if (matchController.isComputerTeam(team.id, selectedTeamIds[1])) {
        return;
    }

    var formation = getTeamFormation(team);
    var formationIndex = availableFormations.indexOf(formation);
    var card = wizardContent.querySelector('.wizard-lineup-team[data-team-id="' + team.id + '"]');
    if (!card) {
        return;
    }

    card.querySelector(".wizard-lineup-formation").textContent =
        "Formation " + formation.replace(/-/g, " · ");
    card.querySelector(".wizard-formation-value").textContent = formation;
    var counts = formation.split("-").map(function(count) {
        return Number(count);
    });
    var track = card.querySelector(".wizard-midfield-track");
    track.setAttribute("aria-label", "Midfield band: " + counts[1] +
        " players, formation " + formation + ", " + track.dataset.sideLabel);
    var band = card.querySelector(".wizard-midfield-band");
    band.style.width = (counts[1] * 10) + "%";
    band.style.left = (track.dataset.sideIndex === "0"
        ? counts[0]
        : 10 - counts[0] - counts[1]) * 10 + "%";

    card.querySelectorAll(".wizard-lineup-group-starters .wizard-lineup-role").forEach(function(role, index) {
        role.textContent = getLineupRoleLabel(team, index);
    });

    card.querySelectorAll(".wizard-formation-arrow").forEach(function(button) {
        var offset = Number(button.dataset.offset);
        button.disabled = formationIndex + offset < 0 ||
            formationIndex + offset >= availableFormations.length;
    });
}

function createFormationSelector(team, sideLabel) {
    var formation = getTeamFormation(team);
    var formationIndex = availableFormations.indexOf(formation);
    var computerTeam = matchController.isComputerTeam(team.id, selectedTeamIds[1]);
    var selector = document.createElement("section");
    selector.className = "wizard-formation-selector";
    var title = document.createElement("h4");
    title.textContent = "Formation";
    selector.appendChild(title);

    var control = document.createElement("div");
    control.className = "wizard-formation-control";
    [
        { offset: -1, symbol: "‹", label: "Previous formation" },
        { offset: 1, symbol: "›", label: "Next formation" }
    ].forEach(function(direction) {
        var button = document.createElement("button");
        button.type = "button";
        button.className = "wizard-formation-arrow";
        button.textContent = direction.symbol;
        button.setAttribute("aria-label", direction.label);
        button.dataset.offset = String(direction.offset);
        button.disabled = computerTeam || formationIndex + direction.offset < 0 ||
            formationIndex + direction.offset >= availableFormations.length;
        if (computerTeam) {
            button.title = "The Computer's formation can't be changed";
        }
        button.addEventListener("click", function() {
            if (matchController.isComputerTeam(team.id, selectedTeamIds[1])) {
                return;
            }
            var currentIndex = availableFormations.indexOf(getTeamFormation(team));
            var nextFormation = availableFormations[currentIndex + direction.offset];
            if (!nextFormation) {
                return;
            }
            selectedFormations[team.id] = nextFormation;
            // la formación cambia qué lugar es de cada posición: se recalcula la energía de todos
            renderLineupKeepingScroll();
        });
        if (direction.offset === -1) {
            control.appendChild(button);
        } else {
            var selectedFormation = document.createElement("strong");
            selectedFormation.className = "wizard-formation-value";
            selectedFormation.textContent = formation;
            selectedFormation.setAttribute("aria-live", "polite");
            control.appendChild(selectedFormation);
            control.appendChild(button);
        }
    });
    selector.appendChild(control);

    var counts = formation.split("-").map(function(count) {
        return Number(count);
    });
    var midfieldTrack = document.createElement("div");
    midfieldTrack.className = "wizard-midfield-track";
    midfieldTrack.setAttribute("role", "img");
    midfieldTrack.dataset.sideLabel = sideLabel;
    midfieldTrack.dataset.sideIndex = team.id === selectedTeamIds[0] ? "0" : "1";
    midfieldTrack.setAttribute("aria-label", "Midfield band: " + counts[1] +
        " players, formation " + formation + ", " + sideLabel);
    var midfieldBand = document.createElement("div");
    midfieldBand.className = "wizard-midfield-band";
    midfieldBand.style.width = (counts[1] * 10) + "%";
    midfieldBand.style.left = (team.id === selectedTeamIds[0]
        ? counts[0]
        : 10 - counts[0] - counts[1]) * 10 + "%";
    midfieldTrack.appendChild(midfieldBand);
    selector.appendChild(midfieldTrack);
    return selector;
}

function renderLineupTeam(team, sideLabel) {
    var squad = getSelectedSquad(team);
    syncPositionEnergy(team, { starters: squad.starters, substitutes: squad.substitutes, ignoreInjuries: true });
    var computerTeam = matchController.isComputerTeam(team.id, selectedTeamIds[1]);
    var card = document.createElement("section");
    card.className = "wizard-lineup-team";
    card.dataset.teamId = team.id;
    var kitColors = getSelectedKit(team);
    card.style.borderTop = "3px solid " + kitColors[0];

    var title = document.createElement("h3");
    title.textContent = sideLabel + " · " + team.name;
    card.appendChild(title);
    if (computerTeam) {
        var notice = document.createElement("p");
        notice.className = "wizard-lineup-status";
        notice.textContent = "The Computer manages the lineup and formation.";
        card.appendChild(notice);
    }

    var formation = document.createElement("p");
    formation.className = "wizard-lineup-formation";
    formation.textContent = "Formation " + getTeamFormation(team).replace(/-/g, " · ");
    card.appendChild(formation);
    card.appendChild(createFormationSelector(team, sideLabel));

    var startersGroup = document.createElement("section");
    startersGroup.className = "wizard-lineup-group wizard-lineup-group-starters";
    var startersTitle = document.createElement("h4");
    startersTitle.textContent = "Starters";
    startersGroup.appendChild(startersTitle);
    var startersList = document.createElement("div");
    startersList.className = "wizard-lineup-players";
    squad.starters.forEach(function(player, index) {
        startersList.appendChild(createLineupPlayerButton(team, "starters", player, index));
    });
    startersGroup.appendChild(startersList);
    card.appendChild(startersGroup);

    var substitutesGroup = document.createElement("section");
    substitutesGroup.className = "wizard-lineup-group";
    var substitutesTitle = document.createElement("h4");
    substitutesTitle.textContent = "Substitutes";
    substitutesGroup.appendChild(substitutesTitle);
    if (squad.substitutes.length) {
        var substitutesList = document.createElement("div");
        substitutesList.className = "wizard-lineup-players";
        squad.substitutes.forEach(function(player, index) {
            substitutesList.appendChild(createLineupPlayerButton(team, "substitutes", player, index));
        });
        substitutesGroup.appendChild(substitutesList);
    } else {
        var noSubstitutes = document.createElement("p");
        noSubstitutes.className = "wizard-lineup-empty";
        noSubstitutes.textContent = "No substitutes available";
        substitutesGroup.appendChild(noSubstitutes);
    }
    card.appendChild(substitutesGroup);
    return card;
}

var substitutionNotice = "";

function renderMatchSubstitution(team) {
    if (!team || matchController.isComputerTeam(team.id, selectedTeamIds[1])) {
        return;
    }

    var list = document.getElementById("choice-list");
    var substitutes = Array.isArray(team.substitutes) ? team.substitutes : [];
    var retiredPlayers = retiredSubstituteIds[team.id] || [];
    list.innerHTML = "";
    setChoiceListVisible(true);
    setDicePanelVisible(false);

    var pendingPlayer = pendingMatchSubstitution
        ? team[pendingMatchSubstitution.group][pendingMatchSubstitution.index]
        : null;

    var status = document.createElement("p");
    status.className = "substitution-status";
    status.textContent = substitutionNotice || (pendingMatchSubstitution
        ? "Selected: " + pendingPlayer.name + (isSentOff(pendingPlayer)
            ? " (sent off). Can only swap positions with another starter."
            : isInjured(pendingPlayer)
                ? " (injured). You can sub him off or swap his position with another starter."
                : ". Pick another starter to swap positions or a substitute to make a change.")
        : "Pick a starter and a substitute to make a change, or two from the same list to swap them.");
    substitutionNotice = "";
    list.appendChild(status);

    [
        { key: "lineup", label: "Starters", players: team.lineup },
        { key: "substitutes", label: "Substitutes", players: substitutes }
    ].forEach(function(group) {
        var section = document.createElement("section");
        section.className = "substitution-group";
        var heading = document.createElement("h3");
        heading.textContent = group.label;
        section.appendChild(heading);

        if (!group.players.length) {
            var empty = document.createElement("p");
            empty.className = "substitution-status";
            empty.textContent = "No players.";
            section.appendChild(empty);
        }

        group.players.forEach(function(player, index) {
            var isRetired = group.key === "substitutes" && retiredPlayers.indexOf(player.key) !== -1;
            var button = document.createElement("button");
            button.type = "button";
            button.className = "choice-btn substitution-player";
            var sentOff = isSentOff(player);
            var injured = group.key === "lineup" && !sentOff && isInjured(player);
            button.textContent = player.name + " · " + getPositionLabel(player.position) + " " + player.energy;
            if (sentOff) {
                button.textContent += " · sent off";
            } else if (injured) {
                button.textContent += " · injured";
            }
            if (sentOff) {
                button.classList.add("has-red-card");
                button.setAttribute("aria-label", button.textContent + " · red card");
                button.title = "Red card";
            } else if (isYellowCarded(player)) {
                button.classList.add("has-yellow-card");
                button.setAttribute("aria-label", button.textContent + " · yellow card");
                button.title = "Yellow card";
            }
            button.disabled = isRetired;
            if (isRetired) {
                button.classList.add("is-unavailable");
                button.title = "Already left the pitch and can't come back on";
            }
            var isSelected = pendingMatchSubstitution &&
                pendingMatchSubstitution.group === group.key &&
                pendingMatchSubstitution.index === index;
            button.classList.toggle("is-selected", Boolean(isSelected));
            button.setAttribute("aria-pressed", isSelected ? "true" : "false");
            button.addEventListener("click", function() {
                if (isRetired) {
                    return;
                }

                var clickedPlayer = group.players[index];

                if (!pendingMatchSubstitution || pendingMatchSubstitution.group === group.key) {
                    // dos de la misma lista: titular–titular intercambian posiciones y
                    // suplente–suplente intercambian lugares en el banco (no cuenta como cambio)
                    if (pendingMatchSubstitution && !isSelected) {
                        var sameGroupPlayers = group.key === "lineup" ? team.lineup : substitutes;
                        sameGroupPlayers[pendingMatchSubstitution.index] = clickedPlayer;
                        sameGroupPlayers[index] = pendingPlayer;
                        if (group.key === "substitutes") {
                            team.substitutes = substitutes;
                        }
                        substitutionNotice = pendingPlayer.name + " y " + clickedPlayer.name +
                            (group.key === "lineup" ? " swap positions." : " swap places on the bench.");
                        pendingMatchSubstitution = null;
                        syncMakeshiftKeeperEnergy(team);
                        renderTeamColumns();
                        if (group.key === "lineup") {
                            refreshBallPosition();
                        }
                        renderMatchSubstitution(team);
                        return;
                    }

                    pendingMatchSubstitution = isSelected
                        ? null
                        : { group: group.key, index: index };
                    renderMatchSubstitution(team);
                    return;
                }

                // titular vs suplente: un expulsado no puede ser reemplazado
                var lineupPlayer = group.key === "lineup" ? clickedPlayer : pendingPlayer;
                if (isSentOff(lineupPlayer)) {
                    substitutionNotice = lineupPlayer.name + " is sent off and can't be replaced by a substitute.";
                    pendingMatchSubstitution = null;
                    renderMatchSubstitution(team);
                    return;
                }

                var starterIndex = pendingMatchSubstitution.group === "lineup"
                    ? pendingMatchSubstitution.index
                    : index;
                var substituteIndex = pendingMatchSubstitution.group === "substitutes"
                    ? pendingMatchSubstitution.index
                    : index;
                var outgoingPlayer = team.lineup[starterIndex];
                var incomingPlayer = substitutes[substituteIndex];

                team.lineup[starterIndex] = incomingPlayer;
                substitutes.splice(substituteIndex, 1);
                substitutes.push(outgoingPlayer);
                team.substitutes = substitutes;
                retiredPlayers.push(outgoingPlayer.key);
                retiredSubstituteIds[team.id] = retiredPlayers;

                if (attacker === outgoingPlayer) {
                    setActiveAttacker(incomingPlayer);
                }
                if (defender === outgoingPlayer) {
                    setActiveDefender(incomingPlayer);
                }
                if (ballState.holder === outgoingPlayer) {
                    setBallPossession(incomingPlayer, ballState.action);
                } else {
                    ballState.contestants = ballState.contestants.map(function(contestant) {
                        return contestant === outgoingPlayer ? incomingPlayer : contestant;
                    });
                    if (ballState.locationPlayer === outgoingPlayer) {
                        ballState.locationPlayer = incomingPlayer;
                    }
                    refreshBallPosition();
                }
                if (recieverPlayer === outgoingPlayer) {
                    recieverPlayer = incomingPlayer;
                }
                if (kickoffReceiver === outgoingPlayer) {
                    kickoffReceiver = incomingPlayer;
                }

                pendingMatchSubstitution = null;
                syncMakeshiftKeeperEnergy(team);
                renderTeamColumns();
                announceMatchSubstitution(team, incomingPlayer, outgoingPlayer, function() {
                    renderMatchSubstitution(team);
                });
            });
            section.appendChild(button);
        });

        list.appendChild(section);
    });
}

// ---- paso "Elegí el tipo de partido": un joystick por equipo que se ubica en 1P, COM o 2P ----
// 1P es siempre el equipo local (izquierda) y 2P el visitante. Combinaciones válidas:
// 1P vs COM, 1P vs 2P y COM vs COM (los dos joysticks en el medio).
var controllerChoice = { home: "p1", away: "com" };
var controllerNotice = "";
var controllerColumns = [
    { id: "p1", label: "1P" },
    { id: "com", label: "COM" },
    { id: "p2", label: "2P" }
];
var controllerRows = [
    { id: "home", label: "Home", allowed: ["p1", "com"] },
    { id: "away", label: "Away", allowed: ["com", "p2"] }
];

function getControllerMatchType(choice) {
    if (choice.home === "p1" && choice.away === "com") {
        return "p1-com";
    }
    if (choice.home === "p1" && choice.away === "p2") {
        return "p1-p2";
    }
    if (choice.home === "com" && choice.away === "com") {
        return "com-com";
    }
    return null;
}

function getControllerMatchLabel(type) {
    return type === "p1-com" ? "1P vs COM" : type === "p1-p2" ? "1P vs 2P" : type === "com-com" ? "COM vs COM" : "";
}

function renderControllerBoard(container) {
    var board = document.createElement("div");
    board.className = "controller-board";
    board.setAttribute("role", "group");
    board.setAttribute("aria-label", "Who controls each team");

    board.appendChild(document.createElement("span"));
    controllerColumns.forEach(function(column) {
        var head = document.createElement("span");
        head.className = "controller-head";
        head.textContent = column.label;
        board.appendChild(head);
    });

    controllerRows.forEach(function(row) {
        var rowLabel = document.createElement("span");
        rowLabel.className = "controller-row-label";
        rowLabel.textContent = row.label;
        board.appendChild(rowLabel);

        controllerColumns.forEach(function(column) {
            var cell = document.createElement("button");
            cell.type = "button";
            cell.className = "controller-cell";
            var isActive = controllerChoice[row.id] === column.id;
            var isAllowed = row.allowed.indexOf(column.id) !== -1;
            cell.setAttribute("aria-pressed", isActive ? "true" : "false");
            cell.setAttribute("aria-label", row.label + " en " + column.label +
                (isActive ? " (controller here)" : ""));
            cell.disabled = !isAllowed;
            cell.classList.toggle("is-active", isActive);
            cell.textContent = isActive ? column.label : "";
            if (!isAllowed) {
                cell.title = column.id === "p1"
                    ? "1P is always the home team"
                    : "2P is always the away team";
            }
            cell.addEventListener("click", function() {
                if (isActive) {
                    return;
                }
                var nextChoice = { home: controllerChoice.home, away: controllerChoice.away };
                nextChoice[row.id] = column.id;
                if (!getControllerMatchType(nextChoice)) {
                    controllerNotice = row.id === "home"
                        ? "COM vs 2P isn't available yet: to set the home team to COM, the away team must be COM too."
                        : "COM vs 2P isn't available yet: to set the away team to 2P, the home team must be 1P.";
                } else {
                    controllerChoice = nextChoice;
                    controllerNotice = "";
                }
                renderPreMatchWizard();
            });
            board.appendChild(cell);
        });
    });
    container.appendChild(board);

    var matchType = getControllerMatchType(controllerChoice);
    var summary = document.createElement("p");
    summary.className = "controller-summary";
    summary.setAttribute("aria-live", "polite");
    summary.textContent = getControllerMatchLabel(matchType);
    container.appendChild(summary);

    var notice = document.createElement("p");
    notice.className = "controller-notice";
    notice.setAttribute("aria-live", "polite");
    notice.textContent = controllerNotice;
    container.appendChild(notice);

    var continueButton = document.createElement("button");
    continueButton.type = "button";
    continueButton.className = "wizard-nav-button primary controller-continue";
    continueButton.textContent = "Continue";
    continueButton.addEventListener("click", function() {
        matchController.setType(matchType);
        controllerNotice = "";
        wizardStep = 2;
        renderPreMatchWizard();
    });
    container.appendChild(continueButton);
}

// último paso del wizard dibujado, para saber cuándo se entra a una pantalla
var lastRenderedWizardStep = null;

function renderPreMatchWizard() {
    wizardContent.innerHTML = "";
    // en "Elegí la competencia" el modo día / noche es uno de los botones: el del encabezado se oculta
    themeToggleButton.classList.toggle("hidden", !(cupStarted && !cupCurrentMatch) && wizardStep === 0);
    var title = document.getElementById("pre-match-title");
    var eyebrow = document.querySelector(".pre-match-eyebrow");
    var footer = document.querySelector(".wizard-footer");
    if (cupStarted && !cupCurrentMatch) {
        var activeCup = getSelectedCup();
        title.textContent = activeCup.name;
        eyebrow.textContent = "Cup";
        wizardSubtitle.textContent = isEliminationCupSelected()
            ? "Playoff · knockout · one match per tie."
            : "Round robin · 8 teams.";
        wizardProgress.classList.add("hidden");
        footer.classList.add("hidden");
        setMenuBackdrop("75%", null);
        renderCupDashboard();
        lastRenderedWizardStep = null;
        return;
    }

    title.textContent = "Set up the match";
    eyebrow.textContent = "Before the match";
    var isTournamentSelection = wizardStep === 6;
    var isVault = wizardStep === 7;
    var isSaveLoad = wizardStep === 8;
    var isStorySelection = wizardStep === 9;
    var isStoryPanel = wizardStep === 10;
    var isStoryOpponentPicker = wizardStep === 11;
    // Story: el título grande es el nombre del equipo y el subtítulo, temporada y semana
    document.getElementById("pre-match").classList.toggle("is-story-panel", isStoryPanel);
    document.getElementById("pre-match").classList.toggle("is-competition-step", wizardStep === 0);
    document.getElementById("pre-match").classList.toggle("is-story-selection", isStorySelection);
    // lenguaje de la pantalla 0: la acción principal de la pantalla es una columna lima a todo el alto
    var usesActionColumn = !isStoryPanel && !isVault && !isSaveLoad;
    document.getElementById("pre-match").classList.toggle("has-action-column", usesActionColumn);
    requestAnimationFrame(function() {
        markActionColumn(usesActionColumn);
    });
    setMenuBackdrop(MENU_PANO_BY_STEP[wizardStep] || "30%", isStoryPanel || isStoryOpponentPicker ? storyTeamId : isStorySelection ? previewTeamId : null);
    if (isStoryPanel) {
        title.textContent = getStoryTeamName();
        eyebrow.textContent = "Story";
        // la pestaña activa siempre entera a la vista (la fila se desliza de costado)
        requestAnimationFrame(function() {
            enhanceStoryTabs();
            var activeTab = document.querySelector("#pre-match .story-tabs:not(.story-league-tabs) .wizard-cup-tab[aria-selected=\"true\"]");
            if (activeTab && activeTab.parentElement) {
                var strip = activeTab.parentElement;
                var left = activeTab.offsetLeft - strip.offsetLeft;
                if (left < strip.scrollLeft || left + activeTab.offsetWidth > strip.scrollLeft + strip.clientWidth) {
                    strip.scrollLeft = Math.max(0, left - 8);
                }
            }
        });
    }
    var selectedCupCompetition = getSelectedCup();
    var isCupSelection = wizardStep === 5 && selectedCupCompetition !== null;
    wizardProgress.classList.toggle("hidden", isTournamentSelection || isVault || isSaveLoad || isStorySelection || isStoryPanel || isStoryOpponentPicker);
    footer.classList.remove("hidden");
    var progressStep = isCupSelection ? 2 : isTournamentSelection ? 1 : Math.min(wizardStep + 1, 4);
    var progressMax = isCupSelection ? 2 : 4;
    var isPreMatchHub = wizardStep === 3 && !preMatchPanel;
    var isPreMatchPanel = (wizardStep === 3 && Boolean(preMatchPanel)) || wizardStep === 4;
    wizardProgress.setAttribute("aria-valuenow", String(progressStep));
    wizardProgress.setAttribute("aria-valuemax", String(progressMax));
    wizardProgress.setAttribute("aria-valuetext", "Step " + progressStep + " of " + progressMax);
    wizardProgressFill.style.width = (progressStep / progressMax * 100) + "%";
    // en los paneles de la pantalla previa solo está "Done", que vuelve a la pantalla previa
    wizardBackButton.classList.toggle("hidden", wizardStep === 0 || isPreMatchPanel);
    document.getElementById("wizard-start").classList.add("hidden");
    wizardNextButton.classList.toggle("hidden", wizardStep <= 1 || isCupSelection || isTournamentSelection || isPreMatchHub || isVault || isSaveLoad || isStorySelection || isStoryPanel || isStoryOpponentPicker);

    var heading = document.createElement("h2");
    heading.className = "wizard-step-heading";
    heading.textContent = isStoryOpponentPicker
        ? "Choose your opponent"
        : isStoryPanel
        ? "Story"
        : isStorySelection
        ? "Choose your team"
        : isSaveLoad
        ? "Save / Load"
        : isVault
        ? "Vault"
        : isCupSelection
        ? "Choose the teams for " + selectedCupCompetition.name
        : isTournamentSelection
            ? "Choose the cup"
        : wizardStep === 0
            ? "Choose the competition"
        : wizardStep === 1
            ? "Choose the match type"
        : wizardStep === 2
            ? "Choose the teams"
            : isPreMatchHub ? "Pre-match"
            : preMatchPanel === "kits" ? "Kits"
            : preMatchPanel === "options" ? "Match options"
            : "Lineups & formation";
    wizardContent.appendChild(heading);

    // las pantallas previas al partido no llevan descripción debajo del título

    var list = document.createElement("div");
    list.className = isCupSelection || isTournamentSelection || wizardStep <= 1
        ? "wizard-match-type-list"
        : wizardStep === 2
            ? "wizard-team-list"
            : wizardStep === 3 ? "wizard-kit-list" : "wizard-lineup-list";

    if (isSaveLoad) {
        list.className = "wizard-save-load";
        renderSaveLoad(list);
        wizardContent.appendChild(list);
    } else if (isStoryOpponentPicker) {
        renderStoryOpponentPicker(list);
    } else if (isStoryPanel) {
        renderStoryPanel();
    } else if (isStorySelection) {
        renderStorySelection(list);
    } else if (isVault) {
        list.className = "vault-grid";
        list.setAttribute("role", "list");
        renderVault(list);
        wizardContent.appendChild(list);
    } else if (wizardStep === 0) {
        // elegir la competencia: tiles con rótulo, nombre y qué hace; Story primero y destacado
        list.classList.add("wizard-competition-list");
        // Story guardada (en este dispositivo o bajada de la nube): seguirla desde donde quedó
        var savedStory = readStorySave();
        if (savedStory) {
            var continueStoryButton = createCompetitionTile("Continue", getStoryTeam(savedStory.teamId).name,
                "Season " + savedStory.season + ", day " + savedStory.day + ".");
            continueStoryButton.classList.add("is-featured");
            continueStoryButton.addEventListener("click", function() {
                if (applyStorySnapshot(readStorySave())) {
                    wizardStep = 10;
                    renderPreMatchWizard();
                }
            });
            list.appendChild(continueStoryButton);
        }
        var storyButton = createCompetitionTile("Career", savedStory ? "new story" : "story", "One club, season after season. League, cups and transfers.");
        if (!savedStory) {
            storyButton.classList.add("is-featured");
        }
        storyButton.addEventListener("click", function() {
            previewTeamId = null;
            teamGridPage = 0;
            wizardStep = 9;
            renderPreMatchWizard();
        });
        list.appendChild(storyButton);

        var friendlyButton = createCompetitionTile("One match", tournamentConfig.competitions.friendly.name.toLowerCase(), "Two teams, play now.");
        friendlyButton.addEventListener("click", function() {
            // los pases existen solo dentro de la Story
            restoreBaseSquads();
            selectedCompetitionId = tournamentConfig.competitions.friendly.id;
            wizardStep = 1;
            renderPreMatchWizard();
        });
        list.appendChild(friendlyButton);

        var vaultButton = createCompetitionTile("Trophies", "vault", "Every cup you won.");
        vaultButton.addEventListener("click", function() {
            wizardStep = 7;
            renderPreMatchWizard();
        });
        list.appendChild(vaultButton);
        // el botón de día / noche ya no está: los menús van en modo noche
        wizardContent.appendChild(list);
        // cuenta de Google para guardar la Story en la nube (cloud-save.js; no aparece si no está configurado)
        if (window.cloudSave) {
            window.cloudSave.renderAccount(wizardContent);
        }
        wizardNextButton.disabled = true;
    } else if (isTournamentSelection) {
        var savedCupName = getProfileCupName();
        if (savedCupName) {
            var continueButton = document.createElement("button");
            continueButton.type = "button";
            continueButton.className = "wizard-choice wizard-match-type";
            continueButton.setAttribute("aria-pressed", "true");
            continueButton.textContent = "Continue · " + savedCupName;
            continueButton.addEventListener("click", function() {
                var continueResult = loadTournament(readProfile().cup);
                if (continueResult.ok) {
                    renderPreMatchWizard();
                } else {
                    cupWarning.textContent = continueResult.message;
                }
            });
            list.appendChild(continueButton);
        }
        // orden de la lista: la copa final al fondo (el orden del Vault y del guardado no cambia)
        var listedCups = getCupCompetitions().filter(function(cup) {
            return !isFinalCup(cup);
        }).concat(getCupCompetitions().filter(isFinalCup));
        listedCups.forEach(function(cup) {
            var cupButton = document.createElement("button");
            cupButton.type = "button";
            cupButton.className = "wizard-choice wizard-match-type";
            cupButton.textContent = cup.name;
            if (isFinalCup(cup) && !isFinalCupUnlocked()) {
                cupButton.classList.add("is-locked");
                cupButton.disabled = true;
                cupButton.title = "Win every other cup to unlock it";
                cupButton.setAttribute("aria-label", cup.name + ": locked, win every other cup to unlock it");
                var lockedLabel = document.createElement("span");
                lockedLabel.className = "wizard-cup-locked";
                lockedLabel.textContent = "Locked";
                cupButton.appendChild(lockedLabel);
                list.appendChild(cupButton);
                return;
            }
            cupButton.addEventListener("click", function() {
                // ya hay una copa guardada: avisar que la nueva la va a reemplazar
                if (savedCupName && pendingNewCupId !== cup.id) {
                    pendingNewCupId = cup.id;
                    renderPreMatchWizard();
                    return;
                }
                pendingNewCupId = null;
                startCupSelection(cup);
            });
            list.appendChild(cupButton);
        });
        wizardContent.appendChild(list);

        var cupWarning = document.createElement("div");
        cupWarning.className = "wizard-cup-warning";
        cupWarning.setAttribute("aria-live", "polite");
        var pendingCup = pendingNewCupId ? getCupCompetitions().find(function(cup) {
            return cup.id === pendingNewCupId;
        }) : null;
        if (pendingCup && savedCupName) {
            var warningText = document.createElement("p");
            warningText.textContent = "Starting " + pendingCup.name + " will replace your saved " + savedCupName + ".";
            var confirmNewCup = document.createElement("button");
            confirmNewCup.type = "button";
            confirmNewCup.className = "wizard-nav-button primary";
            confirmNewCup.textContent = "Start " + pendingCup.name;
            confirmNewCup.addEventListener("click", function() {
                pendingNewCupId = null;
                startCupSelection(pendingCup);
            });
            var cancelNewCup = document.createElement("button");
            cancelNewCup.type = "button";
            cancelNewCup.className = "wizard-nav-button";
            cancelNewCup.textContent = "Cancel";
            cancelNewCup.addEventListener("click", function() {
                pendingNewCupId = null;
                renderPreMatchWizard();
            });
            cupWarning.appendChild(warningText);
            cupWarning.appendChild(confirmNewCup);
            cupWarning.appendChild(cancelNewCup);
        }
        wizardContent.appendChild(cupWarning);
        wizardNextButton.disabled = true;
    } else if (isCupSelection) {
        var selectedCupTeamCount = cupTeamSlots.filter(function(teamId) {
            return teamId !== null;
        }).length;

        var cupSlots = document.createElement("div");
        cupSlots.className = "wizard-cup-slots";
        cupSlots.setAttribute("aria-label", "Teams of " + selectedCupCompetition.name);
        cupTeamSlots.forEach(function(teamId, index) {
            var slot = document.createElement("section");
            slot.className = "wizard-cup-slot";
            var slotHeader = document.createElement("div");
            slotHeader.className = "wizard-cup-slot-header";
            var slotNumber = document.createElement("span");
            slotNumber.className = "wizard-cup-slot-number";
            slotNumber.textContent = "Slot " + (index + 1);
            slotHeader.appendChild(slotNumber);

            var team = teamId && tournamentTeams.find(function(candidate) {
                return candidate.id === teamId;
            });
            var teamName = document.createElement("strong");
            teamName.textContent = team
                ? team.name + (team.id === cupPlayerTeamId ? " · P1" : " · COM")
                : "";
            slotHeader.appendChild(teamName);

            if (team) {
                var removeTeamButton = document.createElement("button");
                removeTeamButton.type = "button";
                removeTeamButton.className = "wizard-cup-slot-remove";
                removeTeamButton.textContent = "×";
                removeTeamButton.setAttribute(
                    "aria-label",
                    "Remove " + team.name + " from slot " + (index + 1)
                );
                var isPlayerTeam = team.id === cupPlayerTeamId;
                var hasOtherTeams = cupTeamSlots.some(function(otherTeamId, otherIndex) {
                    return otherIndex !== index && otherTeamId !== null;
                });
                removeTeamButton.disabled = isPlayerTeam && hasOtherTeams;
                if (removeTeamButton.disabled) {
                    removeTeamButton.title = "Remove all COM teams first.";
                }
                removeTeamButton.addEventListener("click", function() {
                    if (removeTeamButton.disabled) {
                        return;
                    }
                    cupTeamSlots[index] = null;
                    if (isPlayerTeam) {
                        cupPlayerTeamId = null;
                    }
                    previewTeamId = null;
                    renderPreMatchWizard();
                });
                slotHeader.appendChild(removeTeamButton);
            }
            slot.appendChild(slotHeader);
            cupSlots.appendChild(slot);
        });
        wizardContent.appendChild(cupSlots);

        var previewTeam = tournamentTeams.find(function(team) {
            return team.id === previewTeamId;
        });
        // la vista previa queda siempre armada (aunque no haya equipo elegido) para que no pestañee:
        // sin equipo, barras vacías y el botón con su lugar reservado
        {
            var preview = document.createElement("section");
            preview.className = "wizard-team-slot wizard-cup-preview" + (previewTeam ? "" : " is-empty");
            var previewName = document.createElement("strong");
            previewName.textContent = previewTeam ? previewTeam.name : "Pick a team";
            preview.appendChild(previewName);
            preview.appendChild(createTeamEnergy(previewTeam || null));
            var confirmTeamButton = document.createElement("button");
            confirmTeamButton.type = "button";
            confirmTeamButton.className = "wizard-nav-button primary";
            confirmTeamButton.textContent = cupPlayerTeamId ? "Add COM team" : "Confirm P1 team";
            confirmTeamButton.disabled = !previewTeam;
            confirmTeamButton.classList.toggle("is-reserved", !previewTeam);
            confirmTeamButton.setAttribute("aria-hidden", previewTeam ? "false" : "true");
            confirmTeamButton.tabIndex = previewTeam ? 0 : -1;
            confirmTeamButton.addEventListener("click", function() {
                if (previewTeam && addCupTeam(previewTeam.id)) {
                    if (!cupPlayerTeamId) {
                        cupPlayerTeamId = previewTeam.id;
                    }
                    previewTeamId = null;
                    renderPreMatchWizard();
                }
            });
            preview.appendChild(confirmTeamButton);
            wizardContent.appendChild(preview);
        }

        list.className = "wizard-team-list";
        wizardContent.appendChild(list);
        renderWizardTeamGrid(
            list,
            function(team) {
                return team.id === previewTeamId || cupTeamSlots.indexOf(team.id) !== -1;
            },
            function(team) {
                return cupTeamSlots.indexOf(team.id) !== -1 ||
                    !cupTeamSlots.some(function(slotTeamId) {
                        return slotTeamId === null;
                    });
            },
            function(team) {
                previewTeamId = team.id;
                renderPreMatchWizard();
            },
            getCupTeamPool(selectedCupCompetition)
        );

        var cupActions = document.createElement("div");
        cupActions.className = "wizard-cup-actions";

        var randomSelectionButton = document.createElement("button");
        randomSelectionButton.type = "button";
        randomSelectionButton.className = "wizard-nav-button primary wizard-cup-random";
        randomSelectionButton.textContent = "Random selection";
        var emptySlotCount = cupTeamSlots.filter(function(teamId) {
            return teamId === null;
        }).length;
        var availableTeamCount = getCupTeamPool(selectedCupCompetition).filter(function(team) {
            return cupTeamSlots.indexOf(team.id) === -1;
        }).length;
        randomSelectionButton.disabled = selectedCupTeamCount === 0 ||
            emptySlotCount === 0 || availableTeamCount < emptySlotCount;
        randomSelectionButton.addEventListener("click", fillCupSlotsRandomly);
        cupActions.appendChild(randomSelectionButton);

        var startCupButton = document.createElement("button");
        startCupButton.type = "button";
        startCupButton.className = "wizard-nav-button primary";
        startCupButton.textContent = "Start";
        startCupButton.disabled = !cupPlayerTeamId ||
            cupTeamSlots.some(function(teamId) {
                return teamId === null;
            });
        startCupButton.addEventListener("click", showCupTitleScreen);
        cupActions.appendChild(startCupButton);
        wizardContent.appendChild(cupActions);

        if (availableTeamCount < emptySlotCount) {
            var insufficientTeams = document.createElement("p");
            // aviso de error: se mantiene aunque las pantallas ya no tengan descripción
            insufficientTeams.className = "wizard-step-warning";
            insufficientTeams.textContent = "There aren't enough teams to fill the " +
                selectedCupCompetition.teamCount + " slots of " + selectedCupCompetition.name + ".";
            wizardContent.appendChild(insufficientTeams);
        }
        wizardNextButton.disabled = true;
    } else if (wizardStep === 1) {
        renderControllerBoard(wizardContent);
        wizardNextButton.disabled = true;
    } else if (wizardStep === 2) {
        // un solo box: primero el equipo de 1P; confirmado ese, "Equipo 1P vs Equipo" donde el
        // segundo nombre cambia según el país que se vaya tocando
        var selection = document.createElement("div");
        selection.className = "wizard-team-selection";
        var slot = document.createElement("div");
        slot.className = "wizard-team-slot";
        var findTeam = function(teamId) {
            return teamId ? teams.find(function(team) {
                return team.id === teamId;
            }) || null : null;
        };
        var activeSide = teamSelectionSide === 2 ? null : teamSelectionSide;
        var previewTeam = activeSide === null ? null : findTeam(previewTeamId);
        var sideTeams = [0, 1].map(function(sideIndex) {
            return (activeSide === sideIndex && previewTeam) || findTeam(selectedTeamIds[sideIndex]);
        });
        var matchup = document.createElement("div");
        matchup.className = "wizard-team-matchup";
        var appendSideLabel = function(sideIndex) {
            var sideTeam = document.createElement("span");
            sideTeam.className = "wizard-matchup-team" + (activeSide === sideIndex ? " is-choosing" : "");
            var teamName = document.createElement("strong");
            teamName.textContent = sideTeams[sideIndex] ? sideTeams[sideIndex].name : "Pick a team";
            sideTeam.appendChild(teamName);
            var controllerLabel = document.createElement("span");
            controllerLabel.className = "wizard-team-slot-controller";
            controllerLabel.textContent = getWizardControllerLabel(sideIndex);
            sideTeam.appendChild(controllerLabel);
            matchup.appendChild(sideTeam);
        };
        appendSideLabel(0);
        if (selectedTeamIds[0] && teamSelectionSide !== 0) {
            var versus = document.createElement("span");
            versus.className = "wizard-matchup-vs";
            versus.textContent = "vs";
            matchup.appendChild(versus);
            appendSideLabel(1);
        }
        slot.appendChild(matchup);
        // el box tiene siempre el mismo alto: barras (vacías si no hay equipo) y Confirmar reservado.
        // Elegido el equipo 1, su energía queda de fondo como sombra para comparar con el rival.
        var energyTeam = previewTeam || (teamSelectionSide === 2 ? findTeam(selectedTeamIds[1]) : null);
        var ghostTeam = teamSelectionSide === 0 ? null : findTeam(selectedTeamIds[0]);
        slot.appendChild(createTeamEnergy(energyTeam, ghostTeam));
        var canConfirm = Boolean(previewTeam) && !(activeSide === 1 && selectedTeamIds[0] === previewTeam.id);
        var nextTeamButton = document.createElement("button");
        nextTeamButton.type = "button";
        nextTeamButton.className = "wizard-nav-button wizard-next-team";
        nextTeamButton.textContent = "Confirm";
        nextTeamButton.disabled = !canConfirm;
        nextTeamButton.classList.toggle("is-reserved", !canConfirm);
        nextTeamButton.setAttribute("aria-hidden", canConfirm ? "false" : "true");
        nextTeamButton.tabIndex = canConfirm ? 0 : -1;
        nextTeamButton.addEventListener("click", advanceTeamSelection);
        slot.appendChild(nextTeamButton);
        selection.appendChild(slot);

        wizardContent.appendChild(list);
        renderWizardTeamGrid(
            list,
            function(team) {
                return selectedTeamIds.indexOf(team.id) !== -1 ||
                    (previewTeamId === team.id && teamSelectionSide !== 2);
            },
            function(team) {
                return teamSelectionSide !== 0 && selectedTeamIds[0] === team.id;
            },
            function(team) {
                if (teamSelectionSide === 2) {
                    teamSelectionSide = 1;
                }
                previewTeamId = team.id;
                renderPreMatchWizard();
            }
        );
        wizardContent.appendChild(selection);
        // mobile: al entrar a esta pantalla o al tocar un equipo, scroll suave hasta que el box
        // (con Confirm) quede entero a la vista; "nearest" no mueve nada si ya se ve
        var enteringTeamStep = lastRenderedWizardStep !== 2;
        if ((enteringTeamStep || canConfirm) && window.matchMedia &&
            window.matchMedia("(max-width: 820px)").matches) {
            var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            setTimeout(function() {
                if (slot.isConnected) {
                    slot.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
                }
            }, enteringTeamStep ? 250 : 0);
        }
        wizardNextButton.textContent = "Continue";
        // al confirmar el segundo equipo se avanza solo: el botón solo aparece si se volvió a esta
        // pantalla con los dos equipos ya elegidos y no se está cambiando ninguno
        var teamsAlreadyConfirmed = Boolean(selectedTeamIds[0] && selectedTeamIds[1]) &&
            teamSelectionSide === 2 && !previewTeamId;
        wizardNextButton.classList.toggle("hidden", !teamsAlreadyConfirmed);
        wizardNextButton.disabled = !teamsAlreadyConfirmed;
    } else if (isPreMatchHub) {
        ensureDefaultKits();
        renderPreMatchHub(list);
        list.className = "prematch-hub";
    } else if (preMatchPanel === "options") {
        list.className = "wizard-kit-list";
        appendTieRule(list);
        wizardNextButton.textContent = "Done";
        wizardNextButton.disabled = false;
    } else if (wizardStep === 3) {
        selectedTeamIds.forEach(function(teamId) {
            var team = teams.find(function(candidate) {
                return candidate.id === teamId;
            });
            var card = document.createElement("section");
            card.className = "wizard-kit-team";
            var title = document.createElement("h3");
            title.textContent = team.name;
            if (!selectedKitTypes[team.id]) {
                selectedKitTypes[team.id] = "home-kit";
            }
            if (selectedKitTypes[team.id]) {
                card.classList.add("has-selection");
            }
            card.appendChild(title);

            var options = document.createElement("div");
            options.className = "wizard-kit-options";
            [
                { id: "home-kit", label: "Home kit" },
                { id: "away-kit", label: "Away kit" }
            ].forEach(function(kit) {
                var colors = team.jersey[kit.id];
                var button = document.createElement("button");
                button.type = "button";
                button.className = "wizard-kit-option";
                button.setAttribute("aria-pressed", selectedKitTypes[team.id] === kit.id ? "true" : "false");
                button.style.backgroundColor = colors[0];
                button.style.color = colors[1];

                var swatch = document.createElement("span");
                swatch.className = "wizard-kit-swatch";
                var backgroundColor = document.createElement("span");
                backgroundColor.style.backgroundColor = colors[0];
                var foregroundColor = document.createElement("span");
                foregroundColor.style.backgroundColor = colors[1];
                swatch.appendChild(backgroundColor);
                swatch.appendChild(foregroundColor);
                var label = document.createElement("span");
                label.textContent = kit.label;
                button.appendChild(swatch);
                button.appendChild(label);
                button.addEventListener("click", function() {
                    selectedKitTypes[team.id] = kit.id;
                    renderPreMatchWizard();
                });
                options.appendChild(button);
            });
            card.appendChild(options);
            list.appendChild(card);
        });

        wizardNextButton.textContent = "Done";
        wizardNextButton.disabled = false;
    } else {
        renderLineupStep(list);
    }

    if (wizardStep === 3) {
        wizardContent.appendChild(list);
    }
    wizardSubtitle.textContent = isStoryOpponentPicker
        ? "Friendly · " + getStorySeasonDayLabel()
        : isStoryPanel
        ? getStorySeasonDayLabel()
        : isStorySelection
        ? "One team, one player."
        : isSaveLoad
        ? "Your progress."
        : isVault
        ? "Your trophies."
        : isTournamentSelection
        ? "Choose a cup."
        : wizardStep === 0
        ? "Choose the competition."
        : wizardStep === 1
            ? "Set up the match."
        : wizardStep === 2
            ? "Choose the teams for each side."
            : wizardStep === 3
                ? "Ready to play."
                : isCupSelection
                    ? "Fill the " + selectedCupCompetition.teamCount +
                        " slots of " + selectedCupCompetition.name + "."
                    : "Set the formation and lineups before kick-off.";
    lastRenderedWizardStep = wizardStep;
}

// camisetas por defecto: el local con la titular y el visitante con la alternativa
// ---- camisetas sugeridas: el visitante cambia a la alternativa si choca con el local ----
// Se compara el color principal de cada camiseta en HSL:
// - tono (H): la familia del color (rojo, azul...), en grados de un círculo de 0 a 360;
// - saturación (S): qué tan intenso es; por debajo de ~15% el color es casi gris y el tono no importa;
// - luminosidad (L): qué tan claro u oscuro es; muy claro (blanco) o muy oscuro (negro) tampoco tiene tono.
var KIT_CLASH = {
    neutralSaturation: 15,   // S menor: color neutro (blanco, gris, negro)
    neutralLightness: [12, 90], // L fuera de este rango: casi negro o casi blanco
    hue: 30,                 // diferencia de tono (grados) para considerar la misma familia
    saturation: 40,          // diferencia de saturación tolerada
    lightness: 22,           // diferencia de luminosidad tolerada
    // tonos oscuros: la saturación engaña (bordó apagado vs rojo oscuro intenso se ven iguales),
    // así que con tono muy cercano también se compara la intensidad real del color (croma)
    closeHue: 15,
    chroma: 25
};

// intensidad visible del color: la saturación pesa menos cuanto más oscuro o más claro es
function getColorChroma(color) {
    return color.s * (1 - Math.abs(2 * color.l / 100 - 1));
}

function parseHslColor(color) {
    var match = /hsl\(\s*([\d.]+)\s*,\s*([\d.]+)%\s*,\s*([\d.]+)%\s*\)/i.exec(String(color || ""));
    if (match) {
        return { h: Number(match[1]), s: Number(match[2]), l: Number(match[3]) };
    }
    // por si algún equipo trae el color en hex
    var hex = /^#([0-9a-f]{6})$/i.exec(String(color || ""));
    if (!hex) {
        return null;
    }
    var r = parseInt(hex[1].slice(0, 2), 16) / 255;
    var g = parseInt(hex[1].slice(2, 4), 16) / 255;
    var b = parseInt(hex[1].slice(4, 6), 16) / 255;
    var max = Math.max(r, g, b), min = Math.min(r, g, b);
    var l = (max + min) / 2, h = 0, s = 0;
    if (max !== min) {
        var d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
        h *= 60;
    }
    return { h: h, s: s * 100, l: l * 100 };
}

function isNeutralColor(color) {
    return color.s < KIT_CLASH.neutralSaturation ||
        color.l < KIT_CLASH.neutralLightness[0] || color.l > KIT_CLASH.neutralLightness[1];
}

// true si dos colores se confunden en la cancha
function colorsClash(first, second) {
    var a = parseHslColor(first), b = parseHslColor(second);
    if (!a || !b) {
        return false;
    }
    var lightnessGap = Math.abs(a.l - b.l);
    var aNeutral = isNeutralColor(a), bNeutral = isNeutralColor(b);
    // dos neutros (blanco con blanco, negro con gris oscuro): solo importa qué tan claros son
    if (aNeutral && bNeutral) {
        return lightnessGap < KIT_CLASH.lightness;
    }
    // un neutro y un color: chocan solo si el color es apagado y tienen la misma luminosidad
    if (aNeutral || bNeutral) {
        var colored = aNeutral ? b : a;
        return colored.s < KIT_CLASH.saturation && lightnessGap < KIT_CLASH.lightness / 2;
    }
    // dos colores: misma familia de tono e intensidad y claridad parecidas
    var hueGap = Math.abs(a.h - b.h);
    hueGap = Math.min(hueGap, 360 - hueGap);
    var similarIntensity = Math.abs(a.s - b.s) < KIT_CLASH.saturation ||
        (hueGap < KIT_CLASH.closeHue && Math.abs(getColorChroma(a) - getColorChroma(b)) < KIT_CLASH.chroma);
    return hueGap < KIT_CLASH.hue &&
        similarIntensity &&
        lightnessGap < KIT_CLASH.lightness;
}

// qué tan parecidas son dos camisetas (más alto = más distintas), para elegir la menos parecida
function kitDistance(first, second) {
    var a = parseHslColor(first), b = parseHslColor(second);
    if (!a || !b) {
        return 0;
    }
    var hueGap = Math.abs(a.h - b.h);
    hueGap = Math.min(hueGap, 360 - hueGap);
    var hueWeight = isNeutralColor(a) || isNeutralColor(b) ? 0 : 1;
    return hueGap / 180 * 100 * hueWeight + Math.abs(a.s - b.s) * 0.5 + Math.abs(a.l - b.l);
}

// camisetas sugeridas para un partido: el local con la titular; el visitante con la titular
// salvo que choque, y entonces con la alternativa (o la menos parecida si chocan las dos).
// Si aun así chocan, el local pasa a su alternativa.
function suggestKits(homeSide, awaySide) {
    var homeColor = homeSide.jersey["home-kit"][0];
    var awayHome = awaySide.jersey["home-kit"][0];
    var awayAlternative = awaySide.jersey["away-kit"][0];
    var awayKit = "home-kit";
    if (colorsClash(homeColor, awayHome)) {
        awayKit = !colorsClash(homeColor, awayAlternative) ||
            kitDistance(homeColor, awayAlternative) > kitDistance(homeColor, awayHome)
            ? "away-kit"
            : "home-kit";
    }
    // último recurso: si el visitante choca con las dos camisetas, cambia el local (si así se resuelve)
    var homeKit = "home-kit";
    if (colorsClash(homeColor, awaySide.jersey[awayKit][0])) {
        var homeAlternative = homeSide.jersey["away-kit"][0];
        if (!colorsClash(homeAlternative, awayHome)) {
            homeKit = "away-kit";
            awayKit = "home-kit";
        }
    }
    return { home: homeKit, away: awayKit, changed: homeKit === "away-kit" || awayKit === "away-kit" };
}

// se recalcula cuando cambia el enfrentamiento; lo que el humano elija en "Kits" se respeta
var kitSuggestionPairing = null;
var kitSuggestionChanged = false;

function ensureDefaultKits() {
    var homeId = cupCurrentMatch ? cupCurrentMatch.homeTeamId : selectedTeamIds[0];
    var awayId = cupCurrentMatch ? cupCurrentMatch.awayTeamId : selectedTeamIds[1];
    var homeSide = findWizardTeam(homeId) || tournamentTeams.find(function(team) { return team.id === homeId; });
    var awaySide = findWizardTeam(awayId) || tournamentTeams.find(function(team) { return team.id === awayId; });
    if (!homeSide || !awaySide) {
        return;
    }
    var pairing = homeId + "|" + awayId;
    if (pairing === kitSuggestionPairing && selectedKitTypes[homeId] && selectedKitTypes[awayId]) {
        return;
    }
    var suggestion = suggestKits(homeSide, awaySide);
    selectedKitTypes[homeId] = suggestion.home;
    selectedKitTypes[awayId] = suggestion.away;
    kitSuggestionPairing = pairing;
    kitSuggestionChanged = suggestion.changed;
}

function findWizardTeam(teamId) {
    return teams.find(function(team) {
        return team.id === teamId;
    }) || null;
}

// pantalla previa: el enfrentamiento, el botón para empezar y los ajustes opcionales
function renderPreMatchHub(list) {
    var sideTeams = selectedTeamIds.map(findWizardTeam);

    var matchup = document.createElement("div");
    matchup.className = "prematch-matchup";
    sideTeams.forEach(function(team, sideIndex) {
        if (sideIndex === 1) {
            var versus = document.createElement("span");
            versus.className = "prematch-vs";
            versus.textContent = "vs";
            matchup.appendChild(versus);
        }
        var side = document.createElement("div");
        side.className = "prematch-team";
        var kit = team ? team.jersey[selectedKitTypes[team.id] || "home-kit"] : ["var(--line)", "var(--ink)"];
        side.style.setProperty("--team-kit", kit[0]);
        var name = document.createElement("strong");
        name.textContent = team ? team.name : "—";
        var controller = document.createElement("span");
        controller.className = "prematch-controller";
        controller.textContent = getWizardControllerLabel(sideIndex);
        side.appendChild(name);
        side.appendChild(controller);
        matchup.appendChild(side);
    });
    list.appendChild(matchup);

    var kickOffButton = document.createElement("button");
    kickOffButton.type = "button";
    kickOffButton.className = "wizard-nav-button primary prematch-kickoff";
    kickOffButton.textContent = "Kick off";
    kickOffButton.addEventListener("click", kickOff);
    list.appendChild(kickOffButton);

    var formationSummary = sideTeams.map(function(team) {
        return team ? getTeamFormation(team) : "—";
    }).join(" · ");
    var kitSummary = sideTeams.map(function(team) {
        return team && selectedKitTypes[team.id] === "away-kit" ? "Away" : "Home";
    }).join(" · ");
    // si el juego cambió una camiseta para que no se confundan, se avisa en el resumen
    if (kitSuggestionChanged && sideTeams.some(function(team) {
        return team && selectedKitTypes[team.id] === "away-kit";
    })) {
        kitSummary += " · changed to avoid a clash";
    }
    var cards = [
        { id: "lineups", title: "Lineups & formation", summary: formationSummary },
        { id: "kits", title: "Kits", summary: kitSummary }
    ];
    // en copa la regla del empate la define la copa
    if (!cupCurrentMatch) {
        cards.push({
            id: "options",
            title: "Match options",
            summary: matchController.getAllowTie() ? "Draws allowed" : "No draws · penalties"
        });
    }
    var settings = document.createElement("div");
    settings.className = "prematch-settings";
    cards.forEach(function(cardInfo) {
        var card = document.createElement("button");
        card.type = "button";
        card.className = "wizard-choice prematch-card";
        var cardTitle = document.createElement("strong");
        cardTitle.textContent = cardInfo.title;
        var cardSummary = document.createElement("span");
        cardSummary.textContent = cardInfo.summary;
        card.appendChild(cardTitle);
        card.appendChild(cardSummary);
        card.addEventListener("click", function() {
            if (cardInfo.id === "lineups") {
                preMatchPanel = null;
                wizardStep = 4;
                pendingLineupSwap = null;
                lineupActiveSide = 0;
            } else {
                preMatchPanel = cardInfo.id;
            }
            renderPreMatchWizard();
        });
        settings.appendChild(card);
    });
    list.appendChild(settings);
}

function appendTieRule(list) {
        var tieRule = document.createElement("label");
        tieRule.className = "wizard-match-rule";
        var tieSwitch = document.createElement("input");
        tieSwitch.type = "checkbox";
        tieSwitch.checked = matchController.getAllowTie();
        tieSwitch.disabled = cupCurrentMatch !== null;
        tieSwitch.setAttribute("role", "switch");
        tieSwitch.addEventListener("change", function() {
            matchController.setAllowTie(tieSwitch.checked);
        });
        var tieControl = document.createElement("span");
        tieControl.className = "wizard-match-rule-control";
        tieControl.setAttribute("aria-hidden", "true");
        var tieCopy = document.createElement("span");
        tieCopy.className = "wizard-match-rule-copy";
        var tieTitle = document.createElement("strong");
        tieTitle.textContent = "Allow a draw?";
        var tieDescription = document.createElement("span");
        tieDescription.textContent = "Off: a tied match goes to extra time and penalties.";
        tieCopy.appendChild(tieTitle);
        tieCopy.appendChild(tieDescription);
        tieRule.appendChild(tieSwitch);
        tieRule.appendChild(tieControl);
        tieRule.appendChild(tieCopy);
        list.appendChild(tieRule);
}

function renderLineupStep(list) {
        // sin texto de estado arriba (más lugar para los jugadores): el cambio se ve con el resaltado de las filas

        var selectedTeams = selectedTeamIds.map(function(teamId) {
            return teams.find(function(team) {
                return team.id === teamId;
            });
        });
        // mobile: un equipo por vez, con pestañas Local | Visitante (en escritorio se ven los dos)
        var lineupTabs = document.createElement("div");
        lineupTabs.className = "wizard-lineup-tabs";
        lineupTabs.setAttribute("role", "tablist");
        lineupTabs.setAttribute("aria-label", "Team to line up");
        selectedTeams.forEach(function(team, sideIndex) {
            var tab = document.createElement("button");
            tab.type = "button";
            tab.className = "wizard-lineup-tab";
            tab.setAttribute("role", "tab");
            var isActiveTab = lineupActiveSide === sideIndex;
            tab.setAttribute("aria-selected", isActiveTab ? "true" : "false");
            tab.classList.toggle("is-active", isActiveTab);
            var tabSide = document.createElement("span");
            tabSide.className = "wizard-lineup-tab-side";
            tabSide.textContent = sideIndex === 0 ? "Home" : "Away";
            var tabTeam = document.createElement("strong");
            tabTeam.textContent = team.name +
                (matchController.isComputerTeam(team.id, selectedTeamIds[1]) ? " · COM" : "");
            tab.appendChild(tabSide);
            tab.appendChild(tabTeam);
            tab.addEventListener("click", function() {
                if (lineupActiveSide === sideIndex) {
                    return;
                }
                lineupActiveSide = sideIndex;
                pendingLineupSwap = null;
                lineupSelectionMessage = "";
                renderPreMatchWizard();
            });
            lineupTabs.appendChild(tab);
        });
        wizardContent.appendChild(lineupTabs);

        selectedTeams.forEach(function(team, sideIndex) {
            var teamCard = renderLineupTeam(team, getWizardSideLabel(sideIndex));
            teamCard.classList.toggle("is-active-tab", lineupActiveSide === sideIndex);
            list.appendChild(teamCard);
        });
        lastLineupChange = null;
        wizardContent.appendChild(list);
        wizardNextButton.textContent = "Done";
        wizardNextButton.disabled = false;
}

// etiqueta corta de quién maneja cada lado en la elección de equipos: 1P, 2P o COM
function getWizardControllerLabel(sideIndex) {
    var type = matchController.getType();
    if (type === "com-com" || (type === "p1-com" && sideIndex === 1)) {
        return "COM";
    }
    return sideIndex === 0 ? "1P" : "2P";
}

function getWizardSideLabel(sideIndex) {
    return matchController.getSideLabel(sideIndex);
}

wizardBackButton.addEventListener("click", function() {
    if (wizardStep === 3 && preMatchPanel) {
        preMatchPanel = null;
        renderPreMatchWizard();
        return;
    }
    // previo de un partido de Story: Back vuelve al panel; un amistoso deja elegir otro rival
    if (storyCurrentFixture && wizardStep === 3) {
        if (isStoryFriendlyFixture(storyCurrentFixture)) {
            storyCurrentFixture.opponentId = null;
        }
        leaveStoryMatch();
        return;
    }
    if (cupCurrentMatch && wizardStep === 3) {
        cupCurrentMatch = null;
        cupActiveTab = "next-match";
        renderPreMatchWizard();
        return;
    }
    // desde la lista de copas, el Vault o Save / Load, Back vuelve a la home
    if (wizardStep === 6) {
        pendingNewCupId = null;
        selectedCompetitionId = tournamentConfig.competitions.friendly.id;
    }
    // cambio de club en el mercado: Back vuelve al panel de Story sin cambiar nada
    if (wizardStep === 9 && storyChangingClub) {
        storyChangingClub = false;
        wizardStep = 10;
        renderPreMatchWizard();
        return;
    }
    wizardStep = wizardStep === 11 ? 10 : wizardStep === 10 ? 9 : wizardStep === 5 ? 6 : wizardStep === 6 || wizardStep === 7 || wizardStep === 8 || wizardStep === 9 ? 0 : Math.max(0, wizardStep - 1);
    pendingLineupSwap = null;
    renderPreMatchWizard();
});

wizardNextButton.addEventListener("click", function() {
    if (wizardStep === 2) {
        if (!selectedTeamIds[0] || !selectedTeamIds[1] || teamSelectionSide !== 2) {
            return;
        }
        wizardStep = 3;
        renderPreMatchWizard();
        return;
    }

    if (wizardStep === 3 || wizardStep === 4) {
        // "Done" en un panel: vuelve a la pantalla previa
        wizardStep = 3;
        preMatchPanel = null;
        pendingLineupSwap = null;
        renderPreMatchWizard();
        return;
    }
});

// empieza el partido con las alineaciones, formaciones y camisetas elegidas
function kickOff() {
    ensureDefaultKits();
    preMatchPanel = null;
    var selectedTeams = selectedTeamIds.map(function(teamId) {
        return teams.find(function(team) {
            return team.id === teamId;
        });
    });
    selectedTeams.forEach(function(team) {
        var squad = getSelectedSquad(team);
        team.lineup = squad.starters.slice();
        team.substitutes = squad.substitutes.slice();
        team.strategy = getTeamFormation(team);
    });
    if (cupCurrentMatch) {
        homeTeam = selectedTeams.find(function(team) {
            return team.id === cupCurrentMatch.homeTeamId;
        });
        awayTeam = selectedTeams.find(function(team) {
            return team.id === cupCurrentMatch.awayTeamId;
        });
        if (!homeTeam || !awayTeam) {
            throw new Error("The cup match teams couldn't be prepared.");
        }
    } else {
        homeTeam = selectedTeams[0];
        awayTeam = selectedTeams[1];
        // amistoso nuevo: crónica y estadísticas arrancan de cero (en copa lo hace startCupMatch)
        restoreMakeshiftKeeperEnergy(selectedTeams);
        chronicle.length = 0;
        resetMatchStats();
    }
    teams = [homeTeam, awayTeam];
    syncPositionEnergy(homeTeam);
    syncPositionEnergy(awayTeam);
    calculatePenaltyAreas();
    if (lockerHomeButton) {
        var homeIsComputer = matchController.isComputerTeam(homeTeam.id, selectedTeamIds[1]);
        lockerHomeButton.disabled = homeIsComputer;
        lockerHomeButton.title = homeIsComputer ? "The Computer's team can't be changed" : "";
        lockerHomeButton.textContent = "Locker room " + homeTeam.name + (homeIsComputer ? " · COM" : "");
    }
    if (lockerAwayButton) {
        lockerAwayButton.disabled = matchController.isComputerTeam(awayTeam.id, selectedTeamIds[1]);
        lockerAwayButton.title = matchController.isComputerTeam(awayTeam.id, selectedTeamIds[1])
            ? "The Computer's team can't be changed"
            : "";
        lockerAwayButton.textContent = matchController.isComputerTeam(awayTeam.id, selectedTeamIds[1])
            ? "Locker room " + awayTeam.name + " · COM"
            : "Locker room " + awayTeam.name;
    }
    allPlayers = teams.reduce(function(players, team) {
        return players.concat(team.lineup, team.substitutes || []);
    }, []);
    defaultAttacker = getDefaultAttacker(homeTeam);
    renderTeamColumns();
    updateCurrentSelectionDisplay();
    options(defaultAttacker);
    updateScoreboard();
    document.getElementById("app").classList.remove("hidden");
    document.getElementById("pre-match").classList.add("hidden");
    setMatchFinishedMenu(false);
}

// partido terminado: ya no hay vestuarios, así que Pause pasa a ser Stats
function setMatchFinishedMenu(isFinished) {
    document.body.classList.toggle("match-finished", isFinished);
    var menuButton = document.getElementById("mobile-menu-button");
    if (menuButton) {
        menuButton.textContent = isFinished ? "Stats" : "Pause";
        menuButton.setAttribute("aria-label", isFinished
            ? "Stats: match stats and log"
            : "Pause: options, match log and locker rooms");
    }
}

function getDefaultAttacker(team) {
    return team.lineup.slice().reverse().find(function(player) {
        return player.position === "A";
    }) || team.lineup[team.lineup.length - 1];
}

renderPreMatchWizard();

var scoreboardElement = document.getElementById("scoreboard");
var teamGoalElements = {};
var teamNamesElement = document.createElement("span");
teams.forEach(function(team) {
    var goalElement = document.createElement("span");
    goalElement.className = "goal-marker";
    goalElement.id = "team-" + team.id + "-goals";
    goalElement.dataset.team = team.name;
    goalElement.title = "Double-click to add a goal for " + team.name;
    goalElement.textContent = "0";
    teamGoalElements[team.id] = goalElement;
    goalElement.addEventListener("dblclick", function() {
        goal(team.id);
    });
});
function renderScoreboard() {
    teamNamesElement.textContent = homeTeam.name + " - " + awayTeam.name;
    scoreboardElement.innerHTML = "";
    scoreboardElement.appendChild(teamGoalElements[homeTeam.id]);
    scoreboardElement.appendChild(teamNamesElement);
    scoreboardElement.appendChild(teamGoalElements[awayTeam.id]);
    scoreboardElement.setAttribute("aria-label", "Scoreboard: " + homeTeam.name + " y " + awayTeam.name);
}
renderScoreboard();

var choiceList = document.getElementById("choice-list");
var cupReturnButton = document.getElementById("cup-return-button");
cupReturnButton.addEventListener("click", function() {
    if (storyCurrentFixture) {
        returnToStory();
    } else if (cupCurrentMatch) {
        returnToCupDashboard();
    } else {
        returnHomeFromFriendly();
    }
});

// fin de un amistoso: vuelve a la home recargando la página, así el próximo partido arranca de cero
// (el tema y el perfil están guardados); la pantalla 0 se saltea
function returnHomeFromFriendly() {
    try {
        window.sessionStorage.setItem("w7.skipTitleScreen", "1");
    } catch (error) {
        // sin sessionStorage se vuelve igual, pasando por la pantalla 0
    }
    window.location.reload();
}
var currentPlayerLabel = document.querySelector("#current-player strong");
var visualizerContent = document.getElementById("visualizer-content");
var attackerDieButton = document.getElementById("attacker-die");
var defenderDieButton = document.getElementById("defender-die");
var dicePanel = document.getElementById("dice-panel");
var optionsResetButton = document.getElementById("options-reset-button");
var lockerHomeButton = document.getElementById("locker-home-button");
var lockerAwayButton = document.getElementById("locker-away-button");
var currentPlayerContainer = document.getElementById("current-player");
var currentAttackerDisplay = document.getElementById("current-attacker");
var currentSelection = {
    attacker: null,
    defender: null
};
var attacker = null;
var defender = null;
var activeAction = null;
var pendingActionTimeout = null;
var computerActionTimeout = null;
var computerDiceRollAuthorization = null;
var visualizerActionId = null;
var visualizerResultText = null;

function syncCurrentSelection() {
    currentSelection.attacker = attacker;
    currentSelection.defender = defender;
    return currentSelection;
}

function normalizeSelectionValue(playerRef) {
    if (!playerRef) {
        return "none selected";
    }
    return playerRef.name || playerKey(playerRef);
}

function updateCurrentSelectionDisplay() {
    var attackerName = normalizeSelectionValue(attacker);
    var defenderName = normalizeSelectionValue(defender);

    syncCurrentSelection();

    if (attackerDieButton) {
        attackerDieButton.dataset.player = attacker ? playerKey(attacker) : "";
    }

    if (defenderDieButton) {
        defenderDieButton.dataset.player = defender ? playerKey(defender) : "";
    }

    if (currentPlayerContainer) {
        if (!attacker && !defender) {
            currentPlayerContainer.textContent = "Active player: none selected";
        } else {
            currentPlayerContainer.textContent = "Active player: attacker " + attackerName + (defender ? " / defender " + defenderName : "");
        }
    }

    if (currentPlayerLabel) {
        currentPlayerLabel.textContent = attackerName;
    }

    if (currentAttackerDisplay) {
        currentAttackerDisplay.textContent = attackerName;
    }

}

function setActiveAttacker(playerRef) {
    attacker = playerRef || null;
    syncCurrentSelection();
    updateCurrentSelectionDisplay();
    return attacker;
}

function setActiveDefender(playerRef) {
    defender = playerRef || null;
    syncCurrentSelection();
    updateCurrentSelectionDisplay();
    return defender;
}

function setCurrentSelection(playerRef) {
    if (!playerRef || playerRef === defender) {
        return currentSelection;
    }

    if (!attacker) {
        attacker = defender || playerRef;
        if (defender) {
            defender = playerRef;
        }
    } else if (!defender) {
        if (playerRef !== attacker) {
            defender = playerRef;
        }
    } else {
        attacker = defender;
        defender = playerRef;
    }

    syncCurrentSelection();
    updateCurrentSelectionDisplay();
    return currentSelection;
}

function clearActiveAttacker() {
    setActiveAttacker(null);
    syncCurrentSelection();
    updateCurrentSelectionDisplay();
}

function clearActiveDefender() {
    setActiveDefender(null);
    syncCurrentSelection();
    updateCurrentSelectionDisplay();
}

function clearCurrentSelection() {
    attacker = null;
    defender = null;
    syncCurrentSelection();
    updateCurrentSelectionDisplay();
    return currentSelection;
}

function setChoiceListVisible(visible) {
    if (choiceList) {
        choiceList.classList.toggle("hidden", !visible);
    }
}

function setDicePanelVisible(visible) {
    if (dicePanel) {
        dicePanel.classList.toggle("hidden", !visible);
    }
}

// vestuarios: solo con la pelota parada antes de un saque del medio (tras un gol, al arrancar o en
// el entretiempo), para que nadie acomode jugadores justo donde va a caer la pelota
function isLockerWindowOpen() {
    return !activeAction && !matchController.isMatchFinished() &&
        Boolean(kickoffReceiver || matchStartPending || halftimePending);
}

function updateActionControls() {
    var isActionInProgress = Boolean(activeAction);
    var lockersOpen = isLockerWindowOpen();
    var lockerClosedTitle = "Locker rooms open after a goal, before the kick-off, or at half time";
    if (choiceList) {
        choiceList.querySelectorAll("button[data-option-id]").forEach(function(button) {
            button.disabled = isActionInProgress;
        });
    }
    if (optionsResetButton) {
        optionsResetButton.disabled = isActionInProgress;
    }
    if (lockerHomeButton) {
        lockerHomeButton.disabled = !lockersOpen ||
            matchController.isComputerTeam(homeTeam.id, selectedTeamIds[1]);
        if (!matchController.isComputerTeam(homeTeam.id, selectedTeamIds[1])) {
            lockerHomeButton.title = lockersOpen ? "" : lockerClosedTitle;
        }
    }
    if (lockerAwayButton) {
        lockerAwayButton.disabled = !lockersOpen ||
            matchController.isComputerTeam(awayTeam.id, selectedTeamIds[1]);
        if (!matchController.isComputerTeam(awayTeam.id, selectedTeamIds[1])) {
            lockerAwayButton.title = lockersOpen ? "" : lockerClosedTitle;
        }
    }
    if (chronicleButton) {
        chronicleButton.disabled = false;
    }
}

// ---- indicadores en la cancha: flechas de pase y tiro, duelos y su ganador ----
var DUEL_ACTIONS = ["dribble", "forward", "intercept", "cabezazo", "corner_kick", "cross", "shot", "dribble_gk"];
var fieldMarks = { attacker: null, defender: null, timer: null };

function getPlayerSlot(player) {
    if (!player || !field) {
        return null;
    }
    return Array.prototype.find.call(field.querySelectorAll(".player-slot"), function(slot) {
        return slot.playerRef === player;
    }) || null;
}

function getTeamMarkColor(player) {
    var team = player ? getTeamForPlayer(player) : null;
    return team ? getSelectedKit(team)[0] : "var(--accent)";
}

function getFieldOverlay() {
    var overlay = field.querySelector(".field-overlay");
    if (!overlay) {
        overlay = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        overlay.setAttribute("class", "field-overlay");
        overlay.setAttribute("aria-hidden", "true");
        field.appendChild(overlay);
    }
    var box = field.getBoundingClientRect();
    overlay.setAttribute("viewBox", "0 0 " + box.width + " " + box.height);
    return overlay;
}

function clearFieldMarks() {
    if (!field) {
        return;
    }
    clearTimeout(fieldMarks.timer);
    fieldMarks.attacker = null;
    fieldMarks.defender = null;
    field.querySelectorAll(".mark-duel, .mark-winner, .mark-loser, .mark-beaten, .mark-aerial").forEach(function(slot) {
        slot.classList.remove("mark-duel", "mark-winner", "mark-loser", "mark-beaten", "mark-aerial", "mark-aerial-second");
        slot.style.removeProperty("--mark-color");
    });
    var overlay = field.querySelector(".field-overlay");
    if (overlay) {
        overlay.innerHTML = "";
    }
}

// flecha entre dos celdas, con el color del equipo que juega la pelota
function drawFieldArrow(fromPlayer, toPlayer, kind, curve) {
    var fromSlot = getPlayerSlot(fromPlayer);
    var toSlot = getPlayerSlot(toPlayer);
    if (!fromSlot || !toSlot || fromSlot === toSlot) {
        return;
    }
    var overlay = getFieldOverlay();
    var box = field.getBoundingClientRect();
    var from = fromSlot.getBoundingClientRect();
    var to = toSlot.getBoundingClientRect();
    var x1 = from.left + from.width / 2 - box.left;
    var y1 = from.top + from.height / 2 - box.top;
    var x2 = to.left + to.width / 2 - box.left;
    var y2 = to.top + to.height / 2 - box.top;
    var pathData;
    if (Math.abs(x1 - x2) < 4) {
        // misma columna: la flecha sale por el costado de afuera y hace una curva, sin tapar nombres
        var outward = x1 < box.width / 2 ? -1 : 1;
        var edgeX = outward < 0 ? from.left - box.left + 2 : from.right - box.left - 2;
        var bulge = 18 + Math.min(40, Math.abs(y2 - y1) / 4);
        // si no hay lugar hacia afuera (mobile), la curva se corre hacia adentro para no salir de la pantalla
        var room = outward < 0 ? from.left - 2 : window.innerWidth - from.right - 2;
        if (room < bulge) {
            edgeX -= outward * (bulge - Math.max(room, 0));
        }
        pathData = "M" + edgeX + "," + y1 + " Q" + (edgeX + outward * bulge) + "," + ((y1 + y2) / 2) +
            " " + edgeX + "," + (y2 + (y2 > y1 ? -6 : 6));
    } else {
        // entre columnas: línea recta, terminando un poco antes del centro de la celda de destino
        var length = Math.hypot(x2 - x1, y2 - y1) || 1;
        var cut = Math.min(14, length / 3);
        var endX = x2 - (x2 - x1) / length * cut;
        var endY = y2 - (y2 - y1) / length * cut;
        if (curve) {
            // curva: el control se corre en perpendicular (pelota por el aire, gambeta al arquero)
            var controlX = (x1 + x2) / 2 + (y2 - y1) / length * curve;
            var controlY = (y1 + y2) / 2 - (x2 - x1) / length * curve;
            // siempre hacia arriba de la cancha, para que se lea como pelota alta
            if (controlY > (y1 + y2) / 2) {
                controlX = (x1 + x2) / 2 - (y2 - y1) / length * curve;
                controlY = (y1 + y2) / 2 + (x2 - x1) / length * curve;
            }
            pathData = "M" + x1 + "," + y1 + " Q" + controlX + "," + controlY + " " + endX + "," + endY;
        } else {
            pathData = "M" + x1 + "," + y1 + " L" + endX + "," + endY;
        }
    }
    // pases y tiros en el verde de los botones: siempre se ven sobre la cancha
    var color = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#b3d334";
    var markerId = "field-arrow-head-" + kind;
    var ns = "http://www.w3.org/2000/svg";
    var defs = document.createElementNS(ns, "defs");
    var marker = document.createElementNS(ns, "marker");
    marker.setAttribute("id", markerId);
    marker.setAttribute("viewBox", "0 0 10 10");
    marker.setAttribute("refX", "8");
    marker.setAttribute("refY", "5");
    marker.setAttribute("markerWidth", "3");
    marker.setAttribute("markerHeight", "3");
    marker.setAttribute("orient", "auto-start-reverse");
    var head = document.createElementNS(ns, "path");
    head.setAttribute("d", "M0,0 L10,5 L0,10 z");
    head.setAttribute("fill", color);
    marker.appendChild(head);
    defs.appendChild(marker);
    overlay.appendChild(defs);
    var line = document.createElementNS(ns, "path");
    line.setAttribute("class", "field-arrow field-arrow-" + kind);
    line.setAttribute("d", pathData);
    line.setAttribute("fill", "none");
    line.setAttribute("stroke", color);
    line.setAttribute("marker-end", "url(#" + markerId + ")");
    overlay.appendChild(line);
    line.style.setProperty("--arrow-length", String(Math.ceil(line.getTotalLength())));
    return line;
}

// ---- gestos de cada jugada: trazos finos en verde sobre la capa de la cancha ----
var SVG_NS = "http://www.w3.org/2000/svg";

function getAccentColor() {
    return getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#b3d334";
}

// centro y tamaño de la celda de un jugador, en coordenadas de la cancha
function getSlotPoint(player) {
    var slot = getPlayerSlot(player);
    if (!slot || !field) {
        return null;
    }
    var box = field.getBoundingClientRect();
    var rect = slot.getBoundingClientRect();
    return {
        x: rect.left + rect.width / 2 - box.left,
        y: rect.top + rect.height / 2 - box.top,
        w: rect.width,
        h: rect.height
    };
}

function addGestureShape(tag, attributes, className) {
    var overlay = getFieldOverlay();
    var shape = document.createElementNS(SVG_NS, tag);
    Object.keys(attributes).forEach(function(name) {
        shape.setAttribute(name, attributes[name]);
    });
    shape.setAttribute("class", "field-gesture " + className);
    if (tag !== "g") {
        shape.setAttribute("stroke", getAccentColor());
    }
    overlay.appendChild(shape);
    return shape;
}

// dirección (unitaria) desde un jugador hacia el arco rival
function getAttackDirection(player) {
    var team = player ? getTeamForPlayer(player) : null;
    var rival = team ? getOpposingTeam(team) : null;
    var from = getSlotPoint(player);
    var to = rival ? getSlotPoint(rival.lineup[0]) : null;
    if (!from || !to) {
        return null;
    }
    var length = Math.hypot(to.x - from.x, to.y - from.y) || 1;
    return { x: (to.x - from.x) / length, y: (to.y - from.y) / length };
}

// Advance: un chevron chico delante del jugador, hacia el arco rival
function markAdvanceGesture(player) {
    var point = getSlotPoint(player);
    var direction = getAttackDirection(player);
    if (!point || !direction) {
        return;
    }
    var offset = Math.max(point.w, point.h) * 0.55;
    var angle = Math.atan2(direction.y, direction.x) * 180 / Math.PI;
    var group = addGestureShape("g", {
        transform: "translate(" + (point.x + direction.x * offset) + "," + (point.y + direction.y * offset) +
            ") rotate(" + angle + ")"
    }, "gesture-advance-group");
    var chevron = document.createElementNS(SVG_NS, "path");
    chevron.setAttribute("d", "M-3,-6 L4,0 L-3,6");
    chevron.setAttribute("fill", "none");
    chevron.setAttribute("stroke", getAccentColor());
    chevron.setAttribute("class", "field-gesture gesture-advance");
    group.appendChild(chevron);
}

// Shoot: línea fina sobre la boca del arco, detrás del arquero
function markGoalLineGesture(shooter, keeper) {
    var point = getSlotPoint(keeper);
    var direction = getAttackDirection(shooter);
    if (!point || !direction) {
        return;
    }
    var depth = Math.max(point.w, point.h) * 0.62;
    var half = Math.min(point.w, point.h) * 0.6;
    var cx = point.x + direction.x * depth;
    var cy = point.y + direction.y * depth;
    addGestureShape("line", {
        x1: cx - direction.y * half, y1: cy + direction.x * half,
        x2: cx + direction.y * half, y2: cy - direction.x * half
    }, "gesture-goal-line");
}

// Intercept: una rayita que corta la línea entre el receptor y quien lo marca
function markInterceptGesture(receiver, defender) {
    var a = getSlotPoint(receiver);
    var b = getSlotPoint(defender);
    if (!a || !b) {
        return;
    }
    var length = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    var ux = (b.x - a.x) / length;
    var uy = (b.y - a.y) / length;
    var cx = (a.x + b.x) / 2;
    var cy = (a.y + b.y) / 2;
    var half = 7;
    addGestureShape("line", {
        x1: cx - uy * half, y1: cy + ux * half,
        x2: cx + uy * half, y2: cy - ux * half
    }, "gesture-cut");
}

// Corner: un cuarto de círculo en el banderín más cercano a donde cae la pelota
function markCornerGesture(attacker, target) {
    var team = attacker ? getTeamForPlayer(attacker) : null;
    var rival = team ? getOpposingTeam(team) : null;
    var keeper = rival ? getSlotPoint(rival.lineup[0]) : null;
    var landing = getSlotPoint(target) || getSlotPoint(attacker);
    var from = getSlotPoint(attacker);
    if (!keeper || !landing || !from || !field) {
        return;
    }
    var box = field.getBoundingClientRect();
    var horizontal = Math.abs(keeper.x - from.x) >= Math.abs(keeper.y - from.y);
    var cornerX = horizontal ? (keeper.x < box.width / 2 ? 0 : box.width) : (landing.x < box.width / 2 ? 0 : box.width);
    var cornerY = horizontal ? (landing.y < box.height / 2 ? 0 : box.height) : (keeper.y < box.height / 2 ? 0 : box.height);
    // cuarto de círculo con centro en la esquina, hacia adentro de la cancha
    var r = 14;
    var sx = cornerX === 0 ? 1 : -1;
    var sy = cornerY === 0 ? 1 : -1;
    addGestureShape("path", {
        d: "M" + (cornerX + sx * r) + "," + cornerY + " A" + r + "," + r + " 0 0 " + (sx * sy > 0 ? 1 : 0) + " " +
            cornerX + "," + (cornerY + sy * r),
        fill: "none"
    }, "gesture-corner");
}

// Free kick y Penalty: el punto donde se apoya la pelota
function markSpotGesture(player) {
    var point = getSlotPoint(player);
    if (!point) {
        return;
    }
    var spot = addGestureShape("circle", {
        cx: point.x, cy: point.y + point.h / 2 + 5, r: 3
    }, "gesture-spot");
    spot.setAttribute("fill", getAccentColor());
}

// clase de animación sobre la celda de un jugador, que se quita sola
function flashSlot(player, className, duration) {
    var slot = getPlayerSlot(player);
    if (!slot) {
        return;
    }
    slot.classList.remove(className);
    // fuerza el reinicio de la animación si ya la tenía
    void slot.offsetWidth;
    slot.classList.add(className);
    setTimeout(function() {
        slot.classList.remove(className);
    }, duration || 900);
}

// recorrido de la pelota de un jugador a otro (pase, pelotazo, saque de meta, centro).
// Desaparece cuando arranca la jugada siguiente o, si no pasa nada, a los 4 segundos.
// style "air": pelota alta (arco con su sombra a mitad de camino); "cross": arco con anillo donde cae
function showBallPath(fromPlayer, toPlayer, style) {
    clearFieldMarks();
    if (!fromPlayer || !toPlayer || fromPlayer === toPlayer) {
        return;
    }
    if (style === "air" || style === "cross") {
        var from = getSlotPoint(fromPlayer);
        var to = getSlotPoint(toPlayer);
        var distance = from && to ? Math.hypot(to.x - from.x, to.y - from.y) : 0;
        drawFieldArrow(fromPlayer, toPlayer, "pass", Math.max(18, distance * 0.22));
        if (from && to && style === "air") {
            var shadow = addGestureShape("circle", {
                cx: (from.x + to.x) / 2, cy: (from.y + to.y) / 2, r: 2.5
            }, "gesture-shadow");
            shadow.setAttribute("fill", getAccentColor());
        }
        if (to && style === "cross") {
            addGestureShape("circle", { cx: to.x, cy: to.y, r: Math.min(to.w, to.h) * 0.55, fill: "none" }, "gesture-landing");
        }
    } else {
        drawFieldArrow(fromPlayer, toPlayer, "pass");
    }
    clearTimeout(fieldMarks.timer);
    fieldMarks.timer = setTimeout(clearFieldMarks, 4000);
}

// las dos celdas que disputan quedan marcadas con el color de su equipo
function markDuel(attackerPlayer, defenderPlayer) {
    clearFieldMarks();
    fieldMarks.attacker = attackerPlayer || null;
    fieldMarks.defender = defenderPlayer || null;
    var duelSlots = [];
    [attackerPlayer, defenderPlayer].forEach(function(player) {
        var slot = getPlayerSlot(player);
        if (slot) {
            slot.style.setProperty("--mark-color", getTeamMarkColor(player));
            slot.classList.add("mark-duel");
            duelSlots.push(slot);
        }
    });
    // los dos que disputan quedan encendidos y el resto de la cancha se atenúa
    if (duelSlots.length) {
        field.querySelectorAll(".player-slot").forEach(function(slot) {
            var inDuel = duelSlots.indexOf(slot) !== -1;
            slot.classList.toggle("pass-eligible", inDuel);
            slot.classList.toggle("pass-blocked", !inDuel);
        });
    }
}

// resultado del duelo: el ganador se destaca un instante y el perdedor se atenúa
function markDuelResult(winners) {
    if (!fieldMarks.attacker && !fieldMarks.defender) {
        return;
    }
    [fieldMarks.attacker, fieldMarks.defender].forEach(function(player) {
        var slot = getPlayerSlot(player);
        if (!slot) {
            return;
        }
        var won = winners.indexOf(player) !== -1;
        slot.classList.remove("mark-aerial", "mark-aerial-second");
        slot.classList.toggle("mark-winner", won);
        slot.classList.toggle("mark-loser", !won && winners.length === 1);
        // dribble o avance ganado: el rival superado queda tachado
        var beaten = !won && winners.length === 1 && player === fieldMarks.defender &&
            winners[0] === fieldMarks.attacker && activeAction &&
            (activeAction.type === "dribble" || activeAction.type === "forward");
        slot.classList.toggle("mark-beaten", Boolean(beaten));
    });
    var resultType = activeAction && activeAction.type;
    var attackerWon = winners.length === 1 && winners[0] === fieldMarks.attacker;
    // dribble ganado: la celda del que gambeteó amaga hacia un costado
    if (resultType === "dribble" && attackerWon) {
        flashSlot(fieldMarks.attacker, "mark-sidestep", 600);
    }
    if (resultType === "shot" || resultType === "dribble_gk") {
        if (attackerWon) {
            // gol: la línea del arco titila
            var overlay = field.querySelector(".field-overlay");
            var goalLine = overlay && overlay.querySelector(".gesture-goal-line");
            if (goalLine) {
                goalLine.classList.add("is-goal");
            }
        } else if (winners.indexOf(fieldMarks.defender) !== -1) {
            // atajada: pulso en la celda del arquero
            flashSlot(fieldMarks.defender, "mark-jump", 900);
        }
    }
    clearTimeout(fieldMarks.timer);
    fieldMarks.timer = setTimeout(clearFieldMarks, 1800);
}

function markActionStart(action) {
    if (!action || !action.attacker) {
        return;
    }
    // tiros a balón parado: se apoya la pelota en su punto
    if (action.type === "penalty_kick" || action.type === "free_kick") {
        clearFieldMarks();
        markSpotGesture(action.attacker);
        return;
    }
    if (DUEL_ACTIONS.indexOf(action.type) === -1) {
        return;
    }
    var attackerTeam = getTeamForPlayer(action.attacker);
    var rivalTeam = attackerTeam ? getOpposingTeam(attackerTeam) : null;
    var isShot = action.type === "shot" || action.type === "dribble_gk";
    var target = isShot ? (rivalTeam && rivalTeam.lineup[0]) : action.defender;
    markDuel(action.attacker, target);
    // disputa en el aire: las dos celdas rebotan hasta que se resuelve
    if (["cabezazo", "cross", "corner_kick"].indexOf(action.type) !== -1) {
        var aerialAttacker = getPlayerSlot(action.attacker);
        var aerialDefender = getPlayerSlot(target);
        if (aerialAttacker) {
            aerialAttacker.classList.add("mark-aerial");
        }
        if (aerialDefender) {
            aerialDefender.classList.add("mark-aerial", "mark-aerial-second");
        }
    }
    if (action.type === "shot") {
        drawFieldArrow(action.attacker, target, "shot");
        markGoalLineGesture(action.attacker, target);
    } else if (action.type === "dribble_gk") {
        // gambeta al arquero: la flecha lo rodea en curva
        drawFieldArrow(action.attacker, target, "shot", 26);
    } else if (action.type === "forward") {
        markAdvanceGesture(action.attacker);
    } else if (action.type === "intercept") {
        markInterceptGesture(action.attacker, action.defender);
    } else if (action.type === "corner_kick") {
        markCornerGesture(action.attacker, target);
    }
    // cabezazo (y centros/corners en el aire): un anillo fino que se abre en las dos celdas
    if (["cabezazo", "cross", "corner_kick"].indexOf(action.type) !== -1) {
        flashSlot(action.attacker, "mark-jump", 900);
        flashSlot(target, "mark-jump", 900);
    }
}

// panel de dados: el del equipo local siempre a la izquierda y el del visitante a la derecha,
// debajo de la tarjeta de su equipo; la etiqueta (Attacker / Defender) viaja con cada dado
function syncDiceSides(action) {
    var row = document.querySelector("#dice-panel .dice-row");
    if (!row) {
        return;
    }
    var attackerTeam = action && action.attacker ? getTeamForPlayer(action.attacker) : null;
    row.classList.toggle("is-away-attacking", Boolean(attackerTeam) && attackerTeam !== homeTeam);
}

function setActiveAction(action) {
    // la jugada arranca: primero corre el reloj y después se tiran los dados
    if (action) {
        passingTime(3);
    }
    activeAction = action;
    // la flecha del pase desaparece apenas el receptor o su pareja accionan (dribble, intercepción, etc.)
    if (action) {
        clearFieldMarks();
        if (typeof rollPops !== "undefined" && rollPops.action !== action) {
            clearRollPops();
        }
    }
    markActionStart(action);
    showBaseEnergyPops();
    syncDiceSides(action);
    updateActionControls();
    syncBallControl();
    return activeAction;
}

function resetDiceButtons() {
    if (attackerDieButton.rollTimer) {
        clearInterval(attackerDieButton.rollTimer);
        attackerDieButton.rollTimer = null;
    }
    if (defenderDieButton.rollTimer) {
        clearInterval(defenderDieButton.rollTimer);
        defenderDieButton.rollTimer = null;
    }
    if (pendingActionTimeout !== null) {
        clearTimeout(pendingActionTimeout);
        pendingActionTimeout = null;
    }
    attackerDieButton.textContent = "";
    defenderDieButton.textContent = "";
    attackerDieButton.disabled = true;
    defenderDieButton.disabled = true;
    attackerDieButton.classList.remove("rolling");
    defenderDieButton.classList.remove("rolling");
    attackerDieButton.dataset.action = "";
    defenderDieButton.dataset.action = "";
    setDicePanelVisible(false);
    activeAction = null;
    updateActionControls();
    syncBallControl();
    computerDiceRollAuthorization = null;
    updateComputerDiceLocks();
}

function updateComputerDiceLocks() {
    [
        { role: "attacker", button: attackerDieButton },
        { role: "defender", button: defenderDieButton }
    ].forEach(function(die) {
        var player = activeAction && activeAction[die.role];
        var team = player ? getTeamForPlayer(player) : null;
        var isComputerDie = team &&
            matchController.isComputerTeam(team.id, selectedTeamIds[1]);
        die.button.classList.toggle("computer-die-locked", Boolean(isComputerDie));
        die.button.setAttribute("aria-disabled", isComputerDie ? "true" : "false");
        die.button.style.pointerEvents = isComputerDie ? "none" : "";
        die.button.style.opacity = isComputerDie ? "0.55" : "";
        die.button.style.cursor = isComputerDie ? "not-allowed" : "";
        die.button.tabIndex = isComputerDie ? -1 : 0;
        die.button.title = isComputerDie
            ? "The Computer rolls this die automatically"
            : "Roll the die for the " + (die.role === "attacker" ? "attacker" : "defender");
    });
}

function canRollDie(role) {
    if (matchController.isMatchFinished()) {
        return false;
    }

    var player = activeAction && activeAction[role];
    var team = player ? getTeamForPlayer(player) : null;
    if (!team || !matchController.isComputerTeam(team.id, selectedTeamIds[1])) {
        return true;
    }

    return computerDiceRollAuthorization &&
        computerDiceRollAuthorization.action === activeAction &&
        computerDiceRollAuthorization.role === role;
}

function rememberBypassedDribbleOpponent(owner, opponent) {
    bypassedDribbleOwner = owner || null;
    bypassedDribbleOpponent = opponent || null;
}

function clearBypassedDribbleOpponent() {
    bypassedDribbleOwner = null;
    bypassedDribbleOpponent = null;
}

function rebuildPitchPositions() {
    pitchPositions = [];
    var positionCount = Math.max(homeTeam.lineup.length, awayTeam.lineup.length) + 1;
    // Los índices siguen las filas locales; las del visitante se reflejan.
    for (var index = 0; index < positionCount; index++) {
        pitchPositions.push({
            index: index,
            homePlayer: homeTeam.lineup[index] || null,
            awayPlayer: awayTeam.lineup[awayTeam.lineup.length - index] || null
        });
    }
    window.pitchPositions = pitchPositions;
}

function getPitchPositionIndex(player) {
    if (!player) {
        return null;
    }
    for (var index = 0; index < pitchPositions.length; index++) {
        var position = pitchPositions[index];
        if (position.homePlayer === player || position.awayPlayer === player) {
            return index;
        }
    }
    return null;
}

// El área de un equipo (el que defiende) son las celdas 1..N contando desde su arquero (celda 0),
// donde N es la cantidad de delanteros del rival. penaltyAreaRowsByTeam se indexa por el equipo
// que ataca y guarda las filas de la cancha (pitchPositions) que son el área rival.
function calculatePenaltyAreas() {
    penaltyAreaRowsByTeam = {};

    teams.forEach(function(attackingTeam) {
        var defendingTeam = getOpposingTeam(attackingTeam);
        var areaRows = [];
        if (defendingTeam && attackingTeam.lineup) {
            var forwardCount = 0;
            attackingTeam.lineup.forEach(function(player, lineupIndex) {
                if (getFormationRole(attackingTeam, lineupIndex) === "forward") {
                    forwardCount++;
                }
            });
            for (var cell = 1; cell <= forwardCount; cell++) {
                // local: la fila es la celda; visitante: las filas se reflejan
                areaRows.push(defendingTeam === homeTeam
                    ? cell
                    : defendingTeam.lineup.length - cell);
            }
        }
        penaltyAreaRowsByTeam[attackingTeam.id] = areaRows;
    });

    penaltyAreasInitialized = true;
}

// true si el defensor está en una celda del área de su propio equipo
function isDefenderInOwnPenaltyArea(defender, attackingTeam) {
    if (!defender || !attackingTeam) {
        return false;
    }

    if (!penaltyAreasInitialized) {
        calculatePenaltyAreas();
    }

    var positionIndex = getPitchPositionIndex(defender);
    var areaRows = penaltyAreaRowsByTeam[attackingTeam.id] || [];
    return positionIndex !== null && areaRows.indexOf(positionIndex) !== -1;
}

function setBallPosition(locationPlayer) {
    var positionIndex = getPitchPositionIndex(locationPlayer);
    ballState.positionIndex = positionIndex;
    ballState.position = positionIndex === null ? null : pitchPositions[positionIndex];
    updateBallMarkers();
}

function syncBallControl() {
    var specialAction = availableSetPiece != null ||
        (foulActionRestriction && foulActionRestriction.length > 0) ||
        (kickoffReceiver != null) ||
        (activeAction && setPieceOptions.indexOf(activeAction.type) !== -1);

    window.ballControl = specialAction || ballState.status === "not_started" ||
        ballState.status === "out_of_play"
        ? 3
        : ballState.status === "contested" ? 1 : 2;
}

function setBallPossession(player, action, locationPlayer) {
    ballState.status = player ? "controlled" : "out_of_play";
    ballState.holder = player || null;
    ballState.contestants = [];
    ballState.locationPlayer = locationPlayer || player || null;
    ballState.action = action || null;
    setBallPosition(ballState.locationPlayer);
    syncBallControl();
}

function setBallContested(firstPlayer, secondPlayer, action, locationPlayer) {
    ballState.status = "contested";
    ballState.holder = null;
    ballState.contestants = [firstPlayer, secondPlayer].filter(Boolean);
    ballState.locationPlayer = locationPlayer || secondPlayer || firstPlayer || null;
    ballState.action = action || null;
    setBallPosition(ballState.locationPlayer);
    syncBallControl();
}

function setBallOutOfPlay(action) {
    ballState.status = "out_of_play";
    ballState.holder = null;
    ballState.contestants = [];
    ballState.locationPlayer = null;
    ballState.action = action || null;
    setBallPosition(null);
    syncBallControl();
}

function refreshBallPosition() {
    var locationPlayer = ballState.status === "controlled"
        ? ballState.holder
        : ballState.locationPlayer;
    setBallPosition(locationPlayer);
}

// punto de la cancha donde está la pelota (borde del poseedor o marcador de la disputa)
function getBallAnchor() {
    if (!field) {
        return null;
    }
    var box = field.getBoundingClientRect();
    if (ballState.status === "controlled") {
        var holderSlot = getPlayerSlot(ballState.holder);
        if (!holderSlot) {
            return null;
        }
        var rect = holderSlot.getBoundingClientRect();
        var isHome = getTeamForPlayer(ballState.holder) === homeTeam;
        return { x: (isHome ? rect.right : rect.left) - box.left, y: rect.top + rect.height / 2 - box.top };
    }
    var marker = field.querySelector(".ball-position-marker");
    if (ballState.status === "contested" && marker) {
        var markerRect = marker.getBoundingClientRect();
        return { x: markerRect.left + markerRect.width / 2 - box.left, y: markerRect.top + markerRect.height / 2 - box.top };
    }
    return null;
}

var lastBallAnchor = null;

// cuando la pelota cambia de lugar, un punto blanco recorre el camino desde donde estaba
function animateBallFlight() {
    var anchor = getBallAnchor();
    var previous = lastBallAnchor;
    lastBallAnchor = anchor;
    if (!anchor || !previous || Math.hypot(anchor.x - previous.x, anchor.y - previous.y) < 8 ||
        (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
        return;
    }
    var ball = document.createElement("span");
    ball.className = "ball-flight";
    ball.setAttribute("aria-hidden", "true");
    ball.style.left = previous.x + "px";
    ball.style.top = previous.y + "px";
    field.appendChild(ball);
    // en el siguiente cuadro se mueve al destino (la transición la hace el CSS)
    requestAnimationFrame(function() {
        requestAnimationFrame(function() {
            ball.style.left = anchor.x + "px";
            ball.style.top = anchor.y + "px";
        });
    });
    setTimeout(function() {
        if (ball.parentNode) {
            ball.parentNode.removeChild(ball);
        }
    }, 650);
}

function updateBallMarkers() {
    updateBallMarkersOnPitch();
    animateBallFlight();
}

function updateBallMarkersOnPitch() {
    if (!field) {
        return;
    }

    var cells = field.querySelectorAll(".player-slot");
    cells.forEach(function(cell) {
        cell.classList.remove("ball-holder", "ball-holder-home", "ball-holder-away", "ball-contestant");
        if (ballState.status === "controlled" && cell.playerRef === ballState.holder) {
            cell.classList.add("ball-holder");
            cell.classList.add(getTeamForPlayer(cell.playerRef) === homeTeam
                ? "ball-holder-home"
                : "ball-holder-away");
            cell.setAttribute("aria-label", cell.textContent + ", has the ball");
        } else if (ballState.status === "contested" &&
            ballState.contestants.indexOf(cell.playerRef) !== -1) {
            cell.classList.add("ball-contestant");
            cell.setAttribute("aria-label", cell.textContent + ", contests the ball");
        } else {
            cell.removeAttribute("aria-label");
        }
    });

    var marker = field.querySelector(".ball-position-marker");
    if (ballState.status !== "contested") {
        if (marker) {
            marker.remove();
        }
        return;
    }

    var contestCells = ballState.contestants.map(function(contestant) {
        return Array.prototype.find.call(cells, function(cell) {
            return cell.playerRef === contestant;
        });
    }).filter(Boolean);
    if (!contestCells.length && ballState.locationPlayer) {
        var locationCell = Array.prototype.find.call(cells, function(cell) {
            return cell.playerRef === ballState.locationPlayer;
        });
        if (locationCell) {
            contestCells.push(locationCell);
        }
    }
    if (!contestCells.length) {
        if (marker) {
            marker.remove();
        }
        return;
    }

    if (!marker) {
        marker = document.createElement("span");
        marker.className = "ball-position-marker";
        marker.setAttribute("role", "img");
        marker.setAttribute("aria-label", "Ball contested");
        marker.title = "Ball contested";
        field.appendChild(marker);
    }
    var fieldRect = field.getBoundingClientRect();
    var firstCellRect = contestCells[0].getBoundingClientRect();
    var secondCellRect = contestCells.length > 1
        ? contestCells[1].getBoundingClientRect()
        : firstCellRect;
    var centerX = ((firstCellRect.left + firstCellRect.width / 2) +
        (secondCellRect.left + secondCellRect.width / 2)) / 2;
    var centerY = ((firstCellRect.top + firstCellRect.height / 2) +
        (secondCellRect.top + secondCellRect.height / 2)) / 2;
    marker.style.left = (centerX - fieldRect.left - field.clientLeft) + "px";
    marker.style.top = (centerY - fieldRect.top - field.clientTop) + "px";
}

window.addEventListener("resize", updateBallMarkers);

function settleBallAfterAction(action, result) {
    if (recieverPlayer) {
        var keepContestPosition = action === "dribble" ||
            action === "intercept" || action === "cabezazo";
        setBallPossession(
            recieverPlayer,
            action,
            keepContestPosition ? ballState.locationPlayer : recieverPlayer
        );
    } else if (result && result.contested) {
        setBallContested(
            result.contested.attacker,
            result.contested.defender,
            action,
            result.contested.defender
        );
    } else {
        setBallOutOfPlay(action);
    }
}

function getDribbleMarker(player) {
    if (!player) {
        return null;
    }

    var team = getTeamForPlayer(player);
    var opposingTeam = getOpposingTeam(team);
    if (!team || !team.lineup || !opposingTeam || !opposingTeam.lineup) {
        return null;
    }

    if (typeof playerPairs !== "undefined" &&
        playerPairs && typeof playerPairs.get === "function") {
        var pairedPlayer = playerPairs.get(player);
        if (pairedPlayer) {
            return pairedPlayer;
        }
    }

    var playerIndex = team.lineup.indexOf(player);
    var markerIndex = opposingTeam.lineup.length - playerIndex;
    return playerIndex === -1 ? null : opposingTeam.lineup[markerIndex] || null;
}

function getAllowedDribbleDefenders(player) {
    if (!player) {
        return [];
    }

    var opposingTeam = getOpposingTeam(getTeamForPlayer(player));
    if (!opposingTeam || !opposingTeam.lineup) {
        return [];
    }

    var marker = bypassedDribbleOwner === player && bypassedDribbleOpponent
        ? bypassedDribbleOpponent
        : getDribbleMarker(player);

    var markerIndex = opposingTeam.lineup.indexOf(marker);
    if (markerIndex === -1) {
        return [];
    }

    var candidateIndexes = bypassedDribbleOwner === player && bypassedDribbleOpponent
        ? [getNextActiveDefenderIndex(opposingTeam, markerIndex - 1)]
        : [markerIndex - 1, markerIndex + 1];
    return candidateIndexes.filter(function(index) {
        return index >= 0 && index < opposingTeam.lineup.length &&
            getFormationRole(opposingTeam, index) !== "goalkeeper" &&
            !isSentOff(opposingTeam.lineup[index]);
    }).map(function(index) {
        return opposingTeam.lineup[index];
    });
}

function updateDribbleTargetHighlights(player) {
    if (!field) {
        return;
    }

    // el siguiente rival solo se enciende cuando se eligió avanzar (o hay un dribble en curso),
    // no apenas el jugador gana la pelota: puede pasar, centrar o patear en vez de avanzar
    var advancing = Boolean(activeAction) && (activeAction.type === "dribble" || activeAction.type === "forward");
    var hasPassedMarker = advancing && bypassedDribbleOwner === player && bypassedDribbleOpponent;
    var allowedTargets = hasPassedMarker ? getAllowedDribbleDefenders(player) : [];
    field.querySelectorAll(".player-slot").forEach(function(slot) {
        slot.classList.toggle("dribble-target-available", allowedTargets.indexOf(slot.playerRef) !== -1);
        slot.classList.toggle("dribble-target-blocked", Boolean(hasPassedMarker) &&
            allowedTargets.indexOf(slot.playerRef) === -1);
    });
}

function animateDribbleMovement(player, dribbledPlayer) {
    if (!player || !dribbledPlayer ||
        (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
        return Promise.resolve();
    }

    var playerCells = field.querySelectorAll(".player-slot");
    var playerCell = null;
    var dribbledCell = null;
    for (var i = 0; i < playerCells.length; i++) {
        if (playerCells[i].playerRef === player) {
            playerCell = playerCells[i];
        } else if (playerCells[i].playerRef === dribbledPlayer) {
            dribbledCell = playerCells[i];
        }
    }
    if (!playerCell || !dribbledCell) {
        return Promise.resolve();
    }

    var playerRect = playerCell.getBoundingClientRect();
    var dribbledRect = dribbledCell.getBoundingClientRect();
    var offsetX = dribbledRect.left + dribbledRect.width / 2 -
        (playerRect.left + playerRect.width / 2);
    var offsetY = dribbledRect.top + dribbledRect.height / 2 -
        (playerRect.top + playerRect.height / 2);

    return new Promise(function(resolve) {
        playerCell.classList.add("dribble-moving");
        window.requestAnimationFrame(function() {
            playerCell.style.setProperty("--dribble-y", "-18px");
            playerCell.style.setProperty("--dribble-scale", "1.06");
            window.setTimeout(function() {
                playerCell.style.setProperty("--dribble-x", offsetX + "px");
                playerCell.style.setProperty("--dribble-y", (offsetY - 18) + "px");
                window.setTimeout(function() {
                    playerCell.style.setProperty("--dribble-y", offsetY + "px");
                    playerCell.style.setProperty("--dribble-scale", "1");
                    window.setTimeout(function() {
                        playerCell.classList.remove("dribble-moving");
                        playerCell.style.removeProperty("--dribble-x");
                        playerCell.style.removeProperty("--dribble-y");
                        playerCell.style.removeProperty("--dribble-scale");
                        window.setTimeout(resolve, 240);
                    }, 300);
                }, 240);
            }, 240);
        });
    });
}

function getComputerDribbleDefenders(player) {
    return getAllowedDribbleDefenders(player);
}

function isAllowedDribbleDefender(player, candidate) {
    return getAllowedDribbleDefenders(player).indexOf(candidate) !== -1;
}

function shouldWaitForPlayerOneAttacker(action) {
    if (!action ||
        !Object.prototype.hasOwnProperty.call(action, "attackerDice") ||
        !Object.prototype.hasOwnProperty.call(action, "defenderDice") ||
        action.attackerDice != null) {
        return false;
    }

    var attackerTeam = action.attacker ? getTeamForPlayer(action.attacker) : null;
    var defenderTeam = action.defender ? getTeamForPlayer(action.defender) : null;
    return Boolean(attackerTeam && defenderTeam &&
        attackerTeam.id === selectedTeamIds[0] &&
        matchController.isComputerTeam(defenderTeam.id, selectedTeamIds[1]));
}

function enableDiceForAction(optionId, playerRef) {
    resetDiceButtons();

    if (optionId !== "cross") {
        return;
    }

    var crossPlayer = playerRef || currentSelection.attacker || attacker || null;
    setActiveAction({
        type: "cross",
        attacker: crossPlayer,
        defender: currentSelection.defender || defender || null,
        attackerDice: null,
        defenderDice: null,
        attackerRollComplete: false,
        defenderRollComplete: false
    });
    if (activeAction.defender) {
        setBallContested(crossPlayer, activeAction.defender, "cross", activeAction.defender);
    }
    attackerDieButton.disabled = false;
    defenderDieButton.disabled = false;
    attackerDieButton.dataset.player = crossPlayer ? playerKey(crossPlayer) : "";
    defenderDieButton.dataset.player = crossPlayer ? playerKey(crossPlayer) : "";
    attackerDieButton.dataset.action = "cross";
    defenderDieButton.dataset.action = "cross";
    setDicePanelVisible(true);
    scheduleComputerActionDice();
}

function updateDisputeDice(actionType, completedRole) {
    if (!activeAction || activeAction.type !== actionType || activeAction.resultResolved) {
        return;
    }

    if (completedRole) {
        activeAction[completedRole + "RollComplete"] = true;
    }
    if (completedRole === "attacker") {
        scheduleComputerActionDice();
    }

    var hasAttackerRoll = activeAction.attackerRollComplete;
    var hasDefenderRoll = activeAction.defenderRollComplete;
    if (!hasAttackerRoll || !hasDefenderRoll) {
        attackerDieButton.disabled = activeAction.attackerDice !== null;
        defenderDieButton.disabled = activeAction.defenderDice !== null;
        var entries = [{ name: "Action", value: actionType }];
        if (hasAttackerRoll) {
            entries.push({ name: "Attacker die", value: activeAction.attackerDice });
        }
        if (hasDefenderRoll) {
            entries.push({ name: "Defender die", value: activeAction.defenderDice });
        }
        entries.push({
            name: "Step",
            value: hasAttackerRoll
                ? "roll the defender's die"
                : hasDefenderRoll ? "roll the attacker's die"
                : shouldWaitForPlayerOneAttacker(activeAction)
                    ? "P1 rolls first; then the Computer rolls"
                    : "roll the attacker's or defender's die"
        });
        renderVisualizer(entries);
        return;
    }

    activeAction.resultResolved = true;
    var result;
    var resultEntries;
    var dribbleMovement = null;
    if (actionType === "dribble") {
        var attackerBaseEnergy = Number(activeAction.attackerBaseEnergy !== undefined
            ? activeAction.attackerBaseEnergy
            : (Number(activeAction.attacker.energy) || 0));
        var defenderBaseEnergy = Number(activeAction.defender.energy) || 0;
        var attackerFinalEnergy = attackerBaseEnergy + activeAction.attackerDice;
        var defenderFinalEnergy = defenderBaseEnergy + activeAction.defenderDice;
        activeAction.defenderBaseEnergy = defenderBaseEnergy;
        result = (activeAction.isForward ? forward : dribble)(
            activeAction.attacker,
            activeAction.defender,
            Number(activeAction.bias || 0),
            activeAction.attackerDice,
            activeAction.defenderDice
        );
        var attackerWonDribble = recieverPlayer === activeAction.attacker &&
            attackerFinalEnergy - Number(activeAction.bias || 0) > defenderFinalEnergy;
        if (attackerWonDribble) {
            rememberBypassedDribbleOpponent(activeAction.attacker, activeAction.defender);
            if (activeAction.defender !== getDribbleMarker(activeAction.attacker)) {
                dribbleMovement = animateDribbleMovement(
                    activeAction.attacker,
                    activeAction.defender
                );
            }
        } else {
            clearBypassedDribbleOpponent();
        }
        resultEntries = [
            { name: "Action", value: activeAction.isForward ? "forward" : "dribble" },
            { name: "Attacker", value: playerKey(activeAction.attacker) },
            { name: "Attacker energy", value: attackerBaseEnergy + " + " + activeAction.attackerDice + " = " + attackerFinalEnergy },
            { name: "Defender", value: playerKey(activeAction.defender) },
            { name: "Defender energy", value: defenderBaseEnergy + " + " + activeAction.defenderDice + " = " + defenderFinalEnergy },
            { name: "Fatigue", value: Number(activeAction.bias || 0) },
            { name: "Result", value: result }
        ];
    } else if (actionType === "shot") {
        var shotAttackerBaseEnergy = Number(activeAction.attackerBaseEnergy !== undefined
            ? activeAction.attackerBaseEnergy
            : (Number(activeAction.attacker.energy) || 0));
        var shotDefenderBaseEnergy = Number(activeAction.defender.energy) || 0;
        var shotAttackerFinalEnergy = shotAttackerBaseEnergy + activeAction.attackerDice;
        var shotDefenderFinalEnergy = shotDefenderBaseEnergy + activeAction.defenderDice;
        activeAction.defenderBaseEnergy = shotDefenderBaseEnergy;
        result = shot(
            activeAction.attacker,
            Number(activeAction.bias || 0) + Number(activeAction.distanceBias || 0),
            activeAction.attackerDice,
            activeAction.defenderDice
        );
        resultEntries = [
            { name: "Action", value: "shot" },
            { name: "Attacker", value: playerKey(activeAction.attacker) },
            { name: "Attacker energy", value: shotAttackerBaseEnergy + " + " + activeAction.attackerDice + " = " + shotAttackerFinalEnergy },
            { name: "Defender", value: playerKey(activeAction.defender) },
            { name: "Defender energy", value: shotDefenderBaseEnergy + " + " + activeAction.defenderDice + " = " + shotDefenderFinalEnergy },
            { name: "Fatigue", value: Number(activeAction.bias || 0) + Number(activeAction.distanceBias || 0) },
            { name: "Result", value: result }
        ];
    } else if (actionType === "dribble_gk") {
        var gkAttackerBaseEnergy = Number(activeAction.attackerBaseEnergy !== undefined
            ? activeAction.attackerBaseEnergy
            : (Number(activeAction.attacker.energy) || 0));
        var gkDefenderBaseEnergy = Number(activeAction.defender.energy) || 0;
        activeAction.defenderBaseEnergy = gkDefenderBaseEnergy;
        result = dribbleGoalkeeper(
            activeAction.attacker,
            Number(activeAction.bias || 0),
            activeAction.attackerDice,
            activeAction.defenderDice
        );
        resultEntries = [
            { name: "Action", value: "dribble_gk" },
            { name: "Attacker", value: playerKey(activeAction.attacker) },
            { name: "Attacker energy", value: gkAttackerBaseEnergy + " + " + activeAction.attackerDice + " = " + (gkAttackerBaseEnergy + activeAction.attackerDice) },
            { name: "Defender", value: playerKey(activeAction.defender) },
            { name: "Defender energy", value: gkDefenderBaseEnergy + " + " + activeAction.defenderDice + " = " + (gkDefenderBaseEnergy + activeAction.defenderDice) },
            { name: "Fatigue", value: Number(activeAction.bias || 0) },
            { name: "Result", value: result }
        ];
    } else if (actionType === "cabezazo") {
        result = cabezazo(
            activeAction.attacker,
            activeAction.defender,
            activeAction.attackerDice,
            activeAction.defenderDice
        );
        if (!result) {
            return;
        }
        resultEntries = [
            { name: "Action", value: "cabezazo" },
            { name: "Attacker", value: playerKey(result.attacker) },
            { name: "Attacker die", value: result.attackerDice },
            { name: "Defender", value: playerKey(result.defender) },
            { name: "Defender die", value: result.defenderDice },
            { name: "Winner", value: result.winner ? playerKey(result.winner) : "Draw" },
            { name: "Result", value: result.summary }
        ];
    } else if (actionType === "corner_kick") {
        var cornerAttacker = activeAction.attacker;
        result = corner_kick(cornerAttacker, activeAction.attackerDice, activeAction.defenderDice);
        resultEntries = [
            { name: "Action", value: "corner_kick" },
            { name: "Attacker die", value: activeAction.attackerDice },
            { name: "Defender die", value: activeAction.defenderDice },
            { name: "Result", value: result }
        ];
    } else if (actionType === "cross") {
        result = cross({
            attacker: activeAction.attacker,
            defender: activeAction.defender
        }, activeAction.attackerDice, activeAction.defenderDice);
        resultEntries = [
            { name: "Action", value: "cross" },
            { name: "Attacker", value: playerKey(result.attacker || activeAction.attacker) },
            { name: "Attacker die", value: activeAction.attackerDice },
            { name: "Defender", value: playerKey(result.defender || currentSelection.defender || "defender") },
            { name: "Defender die", value: activeAction.defenderDice },
            { name: "Result", value: result.summary }
        ];
    } else if (actionType === "corner_kick") {
        result = corner_kick(activeAction.attacker, activeAction.attackerDice, activeAction.defenderDice);
        resultEntries = [
            { name: "Action", value: "corner_kick" },
            { name: "Attacker", value: playerKey(result.attacker || activeAction.attacker) },
            { name: "Attacker die", value: activeAction.attackerDice },
            { name: "Defender", value: playerKey(result.defender || activeAction.defender || "defender") },
            { name: "Defender die", value: activeAction.defenderDice },
            { name: "Result", value: result.summary }
        ];
    } else {
        return;
    }

    settleBallAfterAction(actionType, result);
    attackerDieButton.disabled = true;
    defenderDieButton.disabled = true;

    attackerDieButton.disabled = true;
    defenderDieButton.disabled = true;
    var playedPair = result && typeof result === "object" && result.attacker && result.defender
        ? result
        : activeAction;
    swapRolesToReceiver(playedPair.attacker, playedPair.defender);
    matchController.clearTurn();

    renderVisualizer(resultEntries);
    var continueAfterResolution = function() {
        pendingActionTimeout = setTimeout(function() {
            resetDiceButtons();
            if (actionType === "dribble" || actionType === "shot" || actionType === "dribble_gk") {
                setChoiceListVisible(true);
            }
            var cornerContestPlayer = actionType === "corner_kick" && result && result.contested
                ? result.contested.defender
                : null;
            var nextPlayer = cornerContestPlayer || recieverPlayer || currentSelection.attacker ||
                (activeAction && activeAction.attacker) || attacker;
            if (cornerContestPlayer || recieverPlayer) {
                setActiveAttacker(cornerContestPlayer || recieverPlayer);
                setActiveDefender(null);
            }
            options(nextPlayer);
        }, ACTION_PAUSE_MS);
    };
    if (dribbleMovement) {
        dribbleMovement.then(continueAfterResolution);
    } else {
        continueAfterResolution();
    }
}

function swapRolesToReceiver(playedAttacker, playedDefender) {
    if (kickoffReceiver || !activeAction || !recieverPlayer || !playedDefender || recieverPlayer !== playedDefender) {
        return;
    }

    activeAction.attacker = playedDefender;
    activeAction.defender = playedAttacker;

    var attackerDiceValue = activeAction.attackerDice;
    activeAction.attackerDice = activeAction.defenderDice;
    activeAction.defenderDice = attackerDiceValue;

    var attackerBaseValue = activeAction.attackerBaseEnergy;
    activeAction.attackerBaseEnergy = activeAction.defenderBaseEnergy;
    activeAction.defenderBaseEnergy = attackerBaseValue;
    // el cansancio (y, en el tiro, el recargo por distancia) los usó el atacante original:
    // se van con él aunque pase a ser defensor, y el nuevo atacante no carga con ninguno
    activeAction.defenderBias = (Number(activeAction.bias) || 0) + (Number(activeAction.distanceBias) || 0);
    activeAction.bias = 0;
    activeAction.distanceBias = 0;

    currentSelection.attacker = playedDefender;
    currentSelection.defender = playedAttacker;
}


// número del dado grande sobre la celda del jugador que lo tiró; se desvanece solo
// ---- tirada sobre la celda: energía + dado que se fusionan en el total (números verdes) ----
// En dribble, avance, tiro y dribble al arquero se suma la energía (ya descontado el cansancio);
// en el resto de las jugadas el juego solo usa el dado, y se muestra solo el dado.
var ENERGY_ROLL_ACTIONS = ["dribble", "forward", "shot", "dribble_gk"];
var rollPops = { action: null, attacker: null, defender: null, timer: null };

function getRollBreakdown(role) {
    if (!activeAction) {
        return null;
    }
    var player = role === "defender" ? activeAction.defender : activeAction.attacker;
    if (!player) {
        return null;
    }
    if (ENERGY_ROLL_ACTIONS.indexOf(activeAction.type) === -1) {
        return { player: player, base: null, discount: 0 };
    }
    var savedBase = activeAction[role === "defender" ? "defenderBaseEnergy" : "attackerBaseEnergy"];
    var energy = savedBase !== undefined && savedBase !== null ? Number(savedBase) : Number(playerAbility(player)) || 0;
    var discount = role === "defender"
        ? Number(activeAction.defenderBias) || 0
        : (Number(activeAction.bias) || 0) +
            (activeAction.type === "shot" ? Number(activeAction.distanceBias) || 0 : 0);
    return { player: player, base: energy - discount, discount: discount };
}

function clearRollPops() {
    clearTimeout(rollPops.timer);
    [rollPops.attacker, rollPops.defender].forEach(function(entry) {
        if (entry && entry.el && entry.el.parentNode) {
            entry.el.parentNode.removeChild(entry.el);
        }
    });
    rollPops = { action: null, attacker: null, defender: null, timer: null };
}

function scheduleRollPopsClear(delay) {
    clearTimeout(rollPops.timer);
    rollPops.timer = setTimeout(clearRollPops, delay);
}

// cuando tiraron los dos, el total más alto se destaca y el más bajo se atenúa
function compareRollPops() {
    var a = rollPops.attacker, d = rollPops.defender;
    if (!a || !d) {
        return;
    }
    if (a.total !== d.total) {
        var winner = a.total > d.total ? a : d;
        var loser = winner === a ? d : a;
        winner.el.classList.add("is-winner");
        loser.el.classList.add("is-loser");
    } else {
        a.el.classList.add("is-tie");
        d.el.classList.add("is-tie");
    }
    scheduleRollPopsClear(2000);
}

// crea el recuadro verde sobre la celda del jugador
function createRollPop(breakdown, text) {
    var slot = breakdown ? getPlayerSlot(breakdown.player) : null;
    if (!slot || !field) {
        return null;
    }
    var box = field.getBoundingClientRect();
    var rect = slot.getBoundingClientRect();
    var pop = document.createElement("span");
    pop.className = "die-pop";
    pop.setAttribute("aria-hidden", "true");
    pop.style.left = (rect.left + rect.width / 2 - box.left) + "px";
    pop.style.top = (rect.top + rect.height / 2 - box.top) + "px";
    pop.style.setProperty("--mark-color", getTeamMarkColor(breakdown.player));
    var sum = document.createElement("span");
    sum.className = "die-pop-sum";
    sum.textContent = text;
    pop.appendChild(sum);
    if (breakdown.discount) {
        var note = document.createElement("span");
        note.className = "die-pop-note";
        note.textContent = "−" + breakdown.discount + " fatigue";
        pop.appendChild(note);
    }
    field.appendChild(pop);
    return pop;
}

// apenas empieza una disputa con energía, cada jugador muestra su energía sobre su celda;
// después cada dado se suma a ese número (así la energía no "aparece de la nada")
function showBaseEnergyPops() {
    if (!activeAction || ENERGY_ROLL_ACTIONS.indexOf(activeAction.type) === -1 || !activeAction.defender) {
        return;
    }
    clearRollPops();
    rollPops.action = activeAction;
    ["attacker", "defender"].forEach(function(role) {
        var breakdown = getRollBreakdown(role);
        if (!breakdown || breakdown.base === null) {
            return;
        }
        var pop = createRollPop(breakdown, String(breakdown.base));
        if (pop) {
            pop.classList.add("is-base");
            rollPops[role] = { el: pop, total: breakdown.base, isBase: true };
        }
    });
    // por si la jugada se abandona sin tirar los dados
    scheduleRollPopsClear(20000);
}

function showRollOverPlayer(role, dice) {
    var breakdown = getRollBreakdown(role);
    if (!breakdown || !field) {
        return;
    }
    if (rollPops.action !== activeAction) {
        clearRollPops();
        rollPops.action = activeAction;
    }
    var key = role === "defender" ? "defender" : "attacker";
    var total = breakdown.base !== null ? breakdown.base + dice : dice;

    // si ya estaba la energía a la vista, el dado se suma ahí mismo; si no, se crea el recuadro
    var existing = rollPops[key];
    var pop;
    var sum;
    if (existing && existing.isBase && existing.el && existing.el.parentNode) {
        pop = existing.el;
        sum = pop.querySelector(".die-pop-sum");
        pop.classList.remove("is-base");
        sum.textContent = breakdown.base !== null ? breakdown.base + " + " + dice : String(dice);
    } else {
        pop = createRollPop(breakdown, breakdown.base !== null ? breakdown.base + " + " + dice : String(dice));
        if (!pop) {
            return;
        }
        sum = pop.querySelector(".die-pop-sum");
    }

    // la suma se fusiona en el total
    if (breakdown.base !== null) {
        setTimeout(function() {
            sum.textContent = String(total);
            pop.classList.add("is-total");
        }, 550);
    }

    rollPops[key] = { el: pop, total: total, isBase: false };
    var twoDice = Object.prototype.hasOwnProperty.call(activeAction, "attackerDice") &&
        Object.prototype.hasOwnProperty.call(activeAction, "defenderDice") && Boolean(activeAction.defender);
    var otherKey = key === "attacker" ? "defender" : "attacker";
    var otherRolled = rollPops[otherKey] && !rollPops[otherKey].isBase;
    if (twoDice && otherRolled) {
        setTimeout(compareRollPops, breakdown.base !== null ? 650 : 150);
    } else {
        // tirada de un solo dado, o el primero de dos: queda visible hasta que tire el otro
        scheduleRollPopsClear(twoDice ? 20000 : 1800);
    }
}

// pausa después de resolver una jugada, antes de seguir o preguntar por el paso siguiente,
// para que se alcance a ver el resultado (dados, barras, flechas)
var ACTION_PAUSE_MS = 1000;

function animateDie(button, finalValue) {
    var dieRole = button === defenderDieButton ? "defender" : "attacker";
    var rollAction = activeAction;
    // si quedaba otra animación en este dado, se corta antes de empezar
    if (button.rollTimer) {
        clearInterval(button.rollTimer);
    }
    // el dado se sacude vacío un segundo y recién al final aparece el número
    button.textContent = "";
    button.classList.add("rolling");
    button.disabled = true;

    return new Promise(function(resolve) {
        var step = 0;
        var timer = setInterval(function() {
            // la jugada terminó o cambió mientras el dado giraba: se descarta esta tirada
            if (activeAction !== rollAction) {
                clearInterval(timer);
                if (button.rollTimer === timer) {
                    button.rollTimer = null;
                    button.classList.remove("rolling");
                }
                return;
            }
            step += 1;
            if (step >= 10) {
                clearInterval(timer);
                button.rollTimer = null;
                button.textContent = String(finalValue);
                button.classList.remove("rolling");
                // el dado ya tirado queda deshabilitado: no se puede volver a tirar en esta jugada
                button.disabled = true;
                showRollOverPlayer(dieRole, finalValue);
                resolve();
            }
        }, 100);
        button.rollTimer = timer;
    });
}

resetDiceButtons();

attackerDieButton.addEventListener("click", function() {
    if (attackerDieButton.disabled || !canRollDie("attacker")) {
        return;
    }

    if (activeAction && activeAction.type === "dribble") {
        if (activeAction.attackerDice !== null) {
            return;
        }
        var attackerRoll = Math.floor(Math.random() * 6) + 1;
        activeAction.attackerDice = attackerRoll;
        activeAction.attackerBaseEnergy = Number(activeAction.attacker.energy) || 0;
        animateDie(attackerDieButton, attackerRoll).then(function() {
            updateDisputeDice("dribble", "attacker");
        });
        return;
    }

    if (activeAction && activeAction.type === "cabezazo") {
        if (activeAction.attackerDice !== null) {
            return;
        }
        var headerAttackerRoll = Math.floor(Math.random() * 6) + 1;
        activeAction.attackerDice = headerAttackerRoll;
        animateDie(attackerDieButton, headerAttackerRoll).then(function() {
            updateDisputeDice("cabezazo", "attacker");
        });
        return;
    }

    if (activeAction && activeAction.type === "shot") {
        if (activeAction.attackerDice !== null) {
            return;
        }
        var shotRoll = Math.floor(Math.random() * 6) + 1;
        activeAction.attackerDice = shotRoll;
        activeAction.attackerBaseEnergy = Number(activeAction.attacker.energy) || 0;
        animateDie(attackerDieButton, shotRoll).then(function() {
            updateDisputeDice("shot", "attacker");
        });
        return;
    }

    if (activeAction && activeAction.type === "dribble_gk") {
        if (activeAction.attackerDice !== null) {
            return;
        }
        var gkDribbleRoll = Math.floor(Math.random() * 6) + 1;
        activeAction.attackerDice = gkDribbleRoll;
        activeAction.attackerBaseEnergy = Number(activeAction.attacker.energy) || 0;
        animateDie(attackerDieButton, gkDribbleRoll).then(function() {
            updateDisputeDice("dribble_gk", "attacker");
        });
        return;
    }

    if (activeAction && activeAction.type === "shootout_penalty") {
        if (activeAction.attackerDice !== null || activeAction.resultResolved) {
            return;
        }
        var shootoutRoll = Math.floor(Math.random() * 6) + 1;
        activeAction.attackerDice = shootoutRoll;
        animateDie(attackerDieButton, shootoutRoll).then(function() {
            resolveShootoutKick(shootoutRoll);
        });
        return;
    }

    if (activeAction && (activeAction.type === "penalty_kick" || activeAction.type === "free_kick" || activeAction.type === "corner_kick")) {
        if (activeAction.attackerDice !== null) {
            return;
        }
        var setPieceRoll = Math.floor(Math.random() * 6) + 1;
        activeAction.attackerDice = setPieceRoll;
        animateDie(attackerDieButton, setPieceRoll).then(function() {
            if (!activeAction) {
                return;
            }

            if (activeAction.type === "corner_kick") {
                updateDisputeDice("corner_kick", "attacker");
                return;
            }

            var setPieceAction = activeAction.type;
            var setPieceAttacker = activeAction.attacker;
            var setPieceResult = setPieceAction === "penalty_kick"
                ? penalty_kick(setPieceAttacker, activeAction.attackerDice)
                : free_kick(
                    setPieceAttacker,
                    activeAction.attackerDice,
                    activeAction.freeKickFromDefenseLine
                );
            if (setPieceAction !== "free_kick" || !activeAction.freeKickFromDefenseLine) {
                settleBallAfterAction(setPieceAction, setPieceResult);
            }

            if (setPieceAction === "free_kick" &&
                activeAction.freeKickFromDefenseLine &&
                setPieceResult) {
                headerAvailable = !setPieceResult.possessionLost;
                // pelota disputada en el aire: solo se puede cabecear
                forcedOption = headerAvailable ? "cabezazo" : null;
                if (headerAvailable) {
                    setActiveAttacker(setPieceResult.attacker);
                    setActiveDefender(setPieceResult.defender);
                } else {
                    setActiveAttacker(setPieceResult.defender);
                    setActiveDefender(null);
                }
                renderVisualizer([
                    { name: "Action", value: "Free-kick long ball" },
                    { name: "Attacker die", value: setPieceResult.dice },
                    { name: "Landing cell", value: playerKey(setPieceResult.attacker) },
                    { name: "Paired cell", value: playerKey(setPieceResult.defender) },
                    { name: "Result", value: setPieceResult.summary }
                ]);
            } else {
                renderVisualizer([
                    { name: "Action", value: setPieceAction },
                    { name: "Attacker die", value: activeAction.attackerDice },
                    { name: "Result", value: setPieceResult }
                ]);
            }

            pendingActionTimeout = setTimeout(function() {
                var isAerialFreeKick = setPieceAction === "free_kick" &&
                    activeAction &&
                    activeAction.freeKickFromDefenseLine &&
                    headerAvailable;
                var nextPlayer = recieverPlayer || currentSelection.attacker || setPieceAttacker;
                if (recieverPlayer && !isAerialFreeKick) {
                    setActiveAttacker(recieverPlayer);
                    setActiveDefender(null);
                }
                resetDiceButtons();
                options(nextPlayer);
            }, ACTION_PAUSE_MS);
        });
        return;
    }

    if (activeAction && activeAction.type === "goal_kick") {
        if (activeAction.attackerDice !== null) {
            return;
        }
        var goalKickRoll = Math.floor(Math.random() * 6) + 1;
        activeAction.attackerDice = goalKickRoll;
        animateDie(attackerDieButton, goalKickRoll).then(function() {
            if (!activeAction || activeAction.type !== "goal_kick") {
                return;
            }

            var goalKickKeeper = activeAction.attacker;
            var goalKickResult = goal_kick(goalKickKeeper, goalKickRoll);
            if (!goalKickResult) {
                resetDiceButtons();
                options(currentSelection.attacker || goalKickKeeper);
                return;
            }

            // cae en un mediocampista propio: disputa de cabeza. Si pasa el mediocampo, la controla el rival.
            headerAvailable = !goalKickResult.possessionLost;
            renderVisualizer([
                { name: "Action", value: "goal_kick" },
                { name: "Attacker die", value: goalKickResult.dice },
                { name: "Landing cell", value: playerKey(goalKickResult.possessionLost ? goalKickResult.defender : goalKickResult.attacker) },
                { name: "Result", value: goalKickResult.summary }
            ]);

            pendingActionTimeout = setTimeout(function() {
                resetDiceButtons();
                options(goalKickResult.recieverPlayer || currentSelection.attacker || goalKickKeeper);
            }, ACTION_PAUSE_MS);
        });
        return;
    }

    if (activeAction && activeAction.type === "kickup") {
        if (activeAction.attackerDice !== null) {
            return;
        }
        var kickupRoll = Math.floor(Math.random() * 6) + 1;
        activeAction.attackerDice = kickupRoll;
        animateDie(attackerDieButton, kickupRoll).then(function() {
            if (!activeAction || activeAction.type !== "kickup") {
                return;
            }

            var kickupAttacker = activeAction.attacker;
            var kickupResult = kickup(kickupAttacker, kickupRoll);
            if (!kickupResult) {
                resetDiceButtons();
                options(currentSelection.attacker || kickupAttacker);
                return;
            }

            headerAvailable = !kickupResult.possessionLost;
            // pelota disputada en el aire: solo se puede cabecear
            forcedOption = headerAvailable ? "cabezazo" : null;
            if (headerAvailable) {
                setActiveAttacker(kickupResult.attacker);
                setActiveDefender(kickupResult.defender);
            } else {
                setActiveAttacker(kickupResult.defender);
                setActiveDefender(null);
            }

            renderVisualizer([
                { name: "Action", value: "kickup" },
                { name: "Attacker die", value: kickupResult.dice },
                { name: "Landing cell", value: playerKey(kickupResult.attacker) },
                { name: "Paired cell", value: playerKey(kickupResult.defender) },
                { name: "Result", value: kickupResult.summary }
            ]);

            pendingActionTimeout = setTimeout(function() {
                resetDiceButtons();
                options(currentSelection.attacker || kickupAttacker);
            }, ACTION_PAUSE_MS);
        });
        return;
    }

    if (activeAction && activeAction.type === "cross") {
        if (activeAction.attackerDice !== null) {
            return;
        }
        activeAction.attackerDice = Math.floor(Math.random() * 6) + 1;
        animateDie(attackerDieButton, activeAction.attackerDice).then(function() {
            updateDisputeDice("cross", "attacker");
        });
        return;
    }

    var attackerRoll = Math.floor(Math.random() * 6) + 1;
    var visualAttacker = currentSelection.attacker ? playerKey(currentSelection.attacker) : (attackerDieButton.dataset.player || "jugador");
    animateDie(attackerDieButton, attackerRoll).then(function() {
        renderVisualizer([
            { name: "Attacker", value: visualAttacker },
            { name: "Attacker die", value: attackerRoll }
        ]);
        defenderDieButton.disabled = false;
        defenderDieButton.textContent = "";
    });
});

defenderDieButton.addEventListener("click", function() {
    if (defenderDieButton.disabled || !canRollDie("defender")) {
        return;
    }

    if (activeAction && activeAction.type === "cross") {
        if (activeAction.defenderDice !== null) {
            return;
        }
        activeAction.defenderDice = Math.floor(Math.random() * 6) + 1;
        animateDie(defenderDieButton, activeAction.defenderDice).then(function() {
            updateDisputeDice("cross", "defender");
        });
        return;
    }

    if (activeAction && activeAction.type === "intercept") {
        if (activeAction.defenderDice !== null) {
            return;
        }
        var defenderRoll = Math.floor(Math.random() * 6) + 1;
        activeAction.defenderDice = defenderRoll;
        animateDie(defenderDieButton, defenderRoll).then(function() {
            var interceptionDice = activeAction.defenderDice;
            var result = intercept(
                activeAction.attacker,
                activeAction.defender,
                interceptionDice
            );
            settleBallAfterAction("intercept", result);
            if (recieverPlayer === activeAction.defender) {
                // robar el pase no es superar a nadie: el que intercepta arranca frente a su marca normal
                clearBypassedDribbleOpponent();
                resetFatigue();
                resetBias();
            } else if (recieverPlayer === activeAction.attacker) {
                rememberBypassedDribbleOpponent(activeAction.attacker, activeAction.defender);
            } else {
                clearBypassedDribbleOpponent();
            }
            swapRolesToReceiver(activeAction.attacker, activeAction.defender);
            matchController.clearTurn();

            renderVisualizer([
                { name: "Action", value: "intercept" },
                { name: "Attacker", value: playerKey(activeAction.attacker) },
                { name: "Defender", value: playerKey(activeAction.defender) },
                // el dado lo tiró el defensor; si robó la pelota, ahora figura como atacante
                { name: recieverPlayer === activeAction.attacker && recieverPlayer !== activeAction.defender && activeAction.defenderDice == null ? "Attacker die" : "Defender die", value: interceptionDice },
                { name: "Result", value: result }
            ]);

            pendingActionTimeout = setTimeout(function() {
                resetDiceButtons();
                setChoiceListVisible(true);
                var nextPlayer = recieverPlayer || currentSelection.attacker;
                if (nextPlayer) {
                    setActiveAttacker(nextPlayer);
                    setActiveDefender(null);
                    options(nextPlayer);
                }
            }, ACTION_PAUSE_MS);
        });
        return;
    }

    if (activeAction && activeAction.type === "dribble") {
        if (activeAction.defenderDice !== null) {
            return;
        }
        var defenderRoll = Math.floor(Math.random() * 6) + 1;
        activeAction.defenderDice = defenderRoll;
        animateDie(defenderDieButton, defenderRoll).then(function() {
            updateDisputeDice("dribble", "defender");
        });
        return;
    }

    if (activeAction && activeAction.type === "shot") {
        if (activeAction.defenderDice !== null) {
            return;
        }
        var shotDefenderRoll = Math.floor(Math.random() * 6) + 1;
        activeAction.defenderDice = shotDefenderRoll;
        animateDie(defenderDieButton, shotDefenderRoll).then(function() {
            updateDisputeDice("shot", "defender");
        });
        return;
    }

    if (activeAction && activeAction.type === "dribble_gk") {
        if (activeAction.defenderDice !== null) {
            return;
        }
        var gkDefenderRoll = Math.floor(Math.random() * 6) + 1;
        activeAction.defenderDice = gkDefenderRoll;
        animateDie(defenderDieButton, gkDefenderRoll).then(function() {
            updateDisputeDice("dribble_gk", "defender");
        });
        return;
    }

    if (activeAction && activeAction.type === "corner_kick") {
        if (activeAction.defenderDice !== null) {
            return;
        }
        var cornerDefenderRoll = Math.floor(Math.random() * 6) + 1;
        activeAction.defenderDice = cornerDefenderRoll;
        animateDie(defenderDieButton, cornerDefenderRoll).then(function() {
            updateDisputeDice("corner_kick", "defender");
        });
        return;
    }

    if (activeAction && activeAction.type === "cabezazo") {
        if (activeAction.defenderDice !== null) {
            return;
        }
        var headerDefenderRoll = Math.floor(Math.random() * 6) + 1;
        activeAction.defenderDice = headerDefenderRoll;
        animateDie(defenderDieButton, headerDefenderRoll).then(function() {
            updateDisputeDice("cabezazo", "defender");
        });
        return;
    }

    var attackerRoll = Number(attackerDieButton.textContent);
    var defenderRoll = Math.floor(Math.random() * 6) + 1;
    var playerRef = currentSelection.attacker || attackerDieButton.dataset.player || attacker || null;
    var defenderRef = currentSelection.defender || defender || null;
    var actualCrossAttacker = resolveCrossAttacker(playerRef);
    var duelInfo = actualCrossAttacker ? duel(actualCrossAttacker, defenderRef) : null;
    var defenderName = duelInfo && duelInfo.defender ? playerKey(duelInfo.defender) : (defenderRef ? playerKey(defenderRef) : "defender");

    animateDie(defenderDieButton, defenderRoll).then(function() {
        renderVisualizer([
            { name: "Attacker", value: currentSelection.attacker ? playerKey(currentSelection.attacker) : (playerRef || "jugador") },
            { name: "Attacker die", value: attackerRoll },
            { name: "Defender", value: defenderName },
            { name: "Defender die", value: defenderRoll }
        ]);

        pendingActionTimeout = setTimeout(function() {
            var outcome = cross({ attacker: playerRef, defender: defenderRef }, attackerRoll, defenderRoll);
            if (outcome && outcome.summary) {
                renderVisualizer([
                    { name: "Attacker", value: playerKey(outcome.attacker || currentSelection.attacker || playerRef || "jugador") },
                    { name: "Attacker die", value: attackerRoll },
                    { name: "Defender", value: playerKey(outcome.defender || currentSelection.defender || defenderRef || "defender") },
                    { name: "Defender die", value: defenderRoll },
                    { name: "Result", value: outcome.summary }
                ]);
            }
            resetDiceButtons();
            setChoiceListVisible(true);

            if (currentSelection.attacker) {
                options(currentSelection.attacker);
            }
        }, 1000);
    });
});

var optionCatalog = {
    dribble: {
        id: "dribble",
        label: "Dribble",
        description: "Tries to dribble past the opponent"
    },
    forward: {
        id: "forward",
        label: "Advance",
        description: "Carries the ball forward to face the next defender in line"
    },
    dribble_gk: {
        id: "dribble_gk",
        label: "Dribble the keeper",
        description: "Tries to dribble past the keeper"
    },
    shot: {
        id: "shot",
        label: "Shoot",
        description: "Goes for goal from the best position"
    },
    cross: {
        id: "cross",
        label: "Cross",
        description: "Crosses into the box for a header"
    },
    intercept: {
        id: "intercept",
        label: "Intercept",
        description: "Tries to win the ball from the selected attacker–defender pair"
    },
    pass: {
        id: "pass",
        label: "Pass",
        description: "Shows the players you can pass to"
    },
    waste: {
        id: "waste",
        label: "Waste the play",
        description: "Loses possession and makes the next play harder"
    },
    corner_kick: {
        id: "corner_kick",
        label: "Corner",
        description: "Takes a corner kick"
    },
    penalty_kick: {
        id: "penalty_kick",
        label: "Penalty",
        description: "Takes a penalty"
    },
    free_kick: {
        id: "free_kick",
        label: "Free kick",
        description: "Takes a free kick"
    },
    goal_kick: {
        id: "goal_kick",
        label: "Goal kick",
        description: "The goalkeeper kicks the ball into the midfield"
    },
    kickup: {
        id: "kickup",
        label: "Long ball",
        description: "Plays a long ball forward"
    },
    cabezazo: {
        id: "cabezazo",
        label: "Header",
        description: "Resolves an aerial duel between attacker and defender"
    }
};

// jugadas permitidas según el puesto que ocupa el jugador en la cancha (lineup), no su posición natural
var formationRoleOptions = {
    goalkeeper: ["goal_kick", "pass"],
    // "dribble" ya no está en la lista: solo lo dispara el defensor que espera un pase (resolvePassDefense)
    defender: ["kickup", "pass", "forward"],
    midfielder: ["kickup", "pass", "forward", "shot", "cross"],
    forward: ["pass", "forward", "shot", "waste"]
};

// jugadas a balón parado: solo disponibles cuando una jugada anterior las generó
var setPieceOptions = ["corner_kick", "penalty_kick", "free_kick"];
var availableSetPiece = null;
var freeKickFromDefenseLine = false;

function setAvailableSetPiece(action) {
    availableSetPiece = action;
    syncBallControl();
}

// shot y waste solo están disponibles cuando el atacante acaba de ganar una disputa
var afterDuelOptions = ["shot", "waste"];
var attackerWonDuel = false;

// jugada obligada: cuando la pelota queda en disputa, solo se puede resolver con esta opción
var forcedOption = null;
var foulActionRestriction = null;
var headerAvailable = false;

function getShotDistanceBias(player) {
    if (!player) {
        return 0;
    }

    var team = getTeamForPlayer(player);
    var positionIndex = team ? team.lineup.indexOf(player) : -1;
    return team && getFormationRole(team, positionIndex) === "midfielder" ? 2 : 0;
}

function isOptionAvailableForPosition(optionId, player) {
    // una pelota parada disponible prevalece sobre restricciones de la posición del ejecutante
    if (setPieceOptions.indexOf(optionId) !== -1) {
        return availableSetPiece === optionId;
    }

    if (forcedOption) {
        return optionId === forcedOption;
    }

    if (optionId === "cabezazo" && !headerAvailable) {
        return false;
    }

    if (foulActionRestriction) {
        return foulActionRestriction.indexOf(optionId) !== -1;
    }

    if (availableSetPiece) {
        return false;
    }

    var resolvedPlayer = typeof player === "string" ? getPlayerFromRef(player) : player;
    var team = resolvedPlayer ? getTeamForPlayer(resolvedPlayer) : null;
    var positionIndex = team && team.lineup ? team.lineup.indexOf(resolvedPlayer) : -1;
    var role = team && positionIndex !== -1 ? getFormationRole(team, positionIndex) : null;
    if (ballState.status === "controlled" &&
        ballState.action === "cross" &&
        ballState.holder === resolvedPlayer &&
        role === "midfielder") {
        return optionId === "forward" || optionId === "pass";
    }

    // con la pelota controlada el atacante nunca usa dribble: para gambetear usa forward
    if (optionId === "dribble" &&
        ballState.status === "controlled" &&
        ballState.holder === resolvedPlayer) {
        return false;
    }

    var roleOptions = formationRoleOptions[role];

    // avanzar solo existe si queda un defensor rival por delante (después viene el arquero)
    if (optionId === "forward" && !getForwardTarget(resolvedPlayer)) {
        return false;
    }

    // excepción: disputa de pelota en un córner (no hay pelota controlada, así que no se puede avanzar)
    if (optionId === "dribble" &&
        ballState.status === "contested" &&
        ballState.action === "corner_kick" &&
        ballState.contestants.indexOf(resolvedPlayer) !== -1) {
        return true;
    }

    return Boolean(roleOptions && roleOptions.indexOf(optionId) !== -1);
}

function getComputerActionContext(player) {
    var team = getTeamForPlayer(player);
    if (!team) {
        return null;
    }

    var index = team.lineup.indexOf(player);
    if (index < 0) {
        return null;
    }
    var formationParts = (team.strategy || "1-4-4-2").split("-").map(function(part) {
        return Number(part) || 0;
    });
    var defenseEnd = formationParts[0];
    var midfieldEnd = defenseEnd + formationParts[1];
    var isCornerMidfielderContest = ballState.status === "contested" &&
        ballState.action === "corner_kick" &&
        ballState.contestants.indexOf(player) !== -1 &&
        player === getFirstMidfielder(team);
    return {
        teamId: team.id,
        computerTeamId: selectedTeamIds[1],
        line: index === 0
            ? "goalkeeper"
            : (index <= defenseEnd ? "defensive" : (index <= midfieldEnd ? "midfield" : "attack")),
        forceDribble: isCornerMidfielderContest
    };
}

function getNextLinePassCandidates(player, passCandidates) {
    var team = getTeamForPlayer(player);
    if (!team) {
        return [];
    }

    var context = getComputerActionContext(player);
    if (!context) {
        return [];
    }

    var formationParts = (team.strategy || "1-4-4-2").split("-").map(function(part) {
        return Number(part) || 0;
    });
    var playerIndex = team.lineup.indexOf(player);
    var lineStart;
    var lineSize;
    if (playerIndex === 0) {
        lineStart = 1;
        lineSize = formationParts[0] || 0;
    } else if (context.line === "defensive") {
        lineStart = 1 + (formationParts[0] || 0);
        lineSize = formationParts[1] || 0;
    } else if (context.line === "midfield") {
        lineStart = 1 + (formationParts[0] || 0) + (formationParts[1] || 0);
        lineSize = formationParts[2] || 0;
    } else {
        return [];
    }

    var nextLine = team.lineup.slice(lineStart, lineStart + lineSize)
        .map(playerKey)
        .filter(function(candidate) {
            return !passCandidates || passCandidates.indexOf(candidate) !== -1;
        });
    return nextLine;
}

function showComputerStatus(message, player) {
    matchController.setComputerStatus(message);
    visualizerActionId = null;
    visualizerResultText = null;
    setChoiceListVisible(false);
    setDicePanelVisible(false);
    renderVisualizer(player ? [{ name: "Attacker", value: playerKey(player) }] : []);
}

function queueComputerDiceRoll(actionId) {
    if (actionId === "pass" || actionId === "waste") {
        if (actionId === "waste") {
            var activePlayer = currentSelection.attacker || attacker;
            // la jugada se pierde: la celda se atenúa un instante
            flashSlot(activePlayer, "mark-waste", 1000);
            var activeTeam = getTeamForPlayer(activePlayer);
            var opposingTeam = activeTeam ? getOpposingTeam(activeTeam) : null;
            var receiver = opposingTeam && (getFirstMidfielder(opposingTeam) || opposingTeam.lineup[0]);
            if (receiver) {
                recieverPlayer = receiver;
                setBallPossession(receiver, "waste");
                setActiveAttacker(receiver);
                setActiveDefender(null);
                highlightRecieverPlayer();
                passingTime(3);
                showFunctionResult("waste", "The Computer loses possession; ball to " + playerKey(receiver));
                pendingActionTimeout = setTimeout(function() {
                    options(receiver);
                }, 2000);
            }
        }
        return;
    }

    scheduleComputerActionDice();
}

function queueComputerTurn(player) {
    if (matchController.isMatchFinished() || matchStartPending || halftimePending) {
        return;
    }
    var context = getComputerActionContext(player);
    if (!context || !matchController.isComputerTeam(context.teamId, context.computerTeamId)) {
        matchController.cancelComputerTurn();
        renderVisualizer([]);
        return;
    }

    var availableActions = Array.prototype.slice.call(
        choiceList.querySelectorAll("button[data-option-id]")
    ).filter(function(button) {
        return !button.disabled && !button.classList.contains("hidden");
    }).map(function(button) {
        return button.dataset.optionId;
    }).filter(function(actionId) {
        return actionId !== "dribble" || getComputerDribbleDefenders(player).length > 0;
    });
    if (availableActions.indexOf("pass") !== -1 &&
        !getNextLinePassCandidates(player).length) {
        availableActions = availableActions.filter(function(actionId) {
            return actionId !== "pass";
        });
    }

    matchController.scheduleComputerTurn(context, availableActions, function(status) {
        showComputerStatus(status, player);
    }, function(actionId) {
        var actionButton = Array.prototype.slice.call(
            choiceList.querySelectorAll("button[data-option-id]")
        ).find(function(button) {
            return button.dataset.optionId === actionId;
        });
        if (!actionButton) {
            matchController.cancelComputerTurn();
            return;
        }
        if (actionId === "dribble") {
            var dribbleTargets = getComputerDribbleDefenders(player);
            if (dribbleTargets.length) {
                var dribbleTarget = dribbleTargets[0];
                setActiveAttacker(player);
                setActiveDefender(dribbleTarget);
            }
        }
        actionButton.click();
        scheduleComputerActionDice();
    });
}

function scheduleComputerActionDice() {
    if (matchController.isMatchFinished() || !activeAction) {
        return;
    }

    updateComputerDiceLocks();
    ["attacker", "defender"].forEach(function(role) {
        var diceKey = role + "Dice";
        var player = activeAction[role];
        if (!Object.prototype.hasOwnProperty.call(activeAction, diceKey) ||
            activeAction[diceKey] != null ||
            !player ||
            activeAction[role + "ComputerRollScheduled"]) {
            return;
        }

        var team = getTeamForPlayer(player);
        if (!team || !matchController.isComputerTeam(team.id, selectedTeamIds[1])) {
            return;
        }
        // la Computadora nunca tira los dos dados juntos: el defensor espera a que termine el del atacante
        if (role === "defender" && (shouldWaitForPlayerOneAttacker(activeAction) ||
            (Object.prototype.hasOwnProperty.call(activeAction, "attackerDice") &&
                (activeAction.attackerDice == null || activeAction.attackerRollComplete === false)))) {
            return;
        }

        activeAction[role + "ComputerRollScheduled"] = true;
        setComputerDiceTimer(role, activeAction);
    });
}

function setComputerDiceTimer(role, action) {
    computerActionTimeout = setTimeout(function() {
        if (matchController.isMatchFinished() ||
            activeAction !== action || action[role + "Dice"] != null) {
            return;
        }
        var rollingStatus = "COM is rolling the die for the " +
            (role === "defender" ? "defender" : "attacker");
        matchController.setComputerStatus(rollingStatus);
        renderVisualizer([
            { name: "Action", value: action.type },
            { name: "Attacker", value: playerKey(action.attacker) },
            { name: "Defender", value: playerKey(action.defender) },
            { name: "Step", value: rollingStatus }
        ]);
        var dieButton = role === "defender" ? defenderDieButton : attackerDieButton;
        if (!dieButton.disabled) {
            computerDiceRollAuthorization = { action: action, role: role };
            dieButton.click();
            computerDiceRollAuthorization = null;
        }
        computerActionTimeout = setTimeout(function() {
            if (activeAction === action &&
                matchController.getComputerStatus() === rollingStatus) {
                matchController.setComputerStatus("");
                renderVisualizer([]);
            }
        }, 1000);
    }, 2000);
}

function resolvePassDefense(attacker, defender, decision) {
    visualizerActionId = decision === "intercept" ? "intercept" : "dribble";
    visualizerResultText = null;
    setBallContested(attacker, defender, decision, attacker);
    setActiveAttacker(attacker);
    setActiveDefender(defender);
    setChoiceListVisible(false);
    choiceList.innerHTML = "";

    if (decision === "intercept") {
        matchController.beginAction("intercept", attacker, defender);
        setActiveAction({
            type: "intercept",
            attacker: attacker,
            defender: defender,
            defenderDice: null
        });
        attackerDieButton.disabled = true;
        defenderDieButton.disabled = false;
        attackerDieButton.dataset.action = "intercept";
        defenderDieButton.dataset.action = "intercept";
        attackerDieButton.textContent = "";
        defenderDieButton.textContent = "";
        setDicePanelVisible(true);
        renderVisualizer([
            { name: "Action", value: "intercept" },
            { name: "Attacker", value: playerKey(attacker) },
            { name: "Defender", value: playerKey(defender) },
            { name: "Step", value: "roll the defender's die" }
        ]);
        scheduleComputerActionDice();
        return;
    }

    matchController.beginAction("dribble", attacker, defender);
    var biasInput = document.getElementById("bias-input");
    setActiveAction({
        type: "dribble",
        attacker: attacker,
        defender: defender,
        bias: Number(biasInput ? biasInput.value : 0) || 0,
        attackerDice: null,
        defenderDice: null,
        attackerRollComplete: false,
        defenderRollComplete: false
    });
    attackerDieButton.dataset.action = "dribble";
    defenderDieButton.dataset.action = "dribble";
    attackerDieButton.disabled = false;
    defenderDieButton.disabled = false;
    attackerDieButton.textContent = "";
    defenderDieButton.textContent = "";
    setDicePanelVisible(true);
    renderVisualizer([
        { name: "Action", value: "dribble" },
        { name: "Attacker", value: playerKey(attacker) },
        { name: "Defender", value: playerKey(defender) },
        { name: "Step", value: "roll the attacker's or defender's die" }
    ]);
    scheduleComputerActionDice();
}

function receivePassUnmarked(passReceiver, sentOffMarker) {
    recieverPlayer = passReceiver;
    attackerWonDuel = true;
    rememberBypassedDribbleOpponent(passReceiver, sentOffMarker);
    resetFatigue();
    resetBias();
    setBallPossession(passReceiver, "pass", passReceiver);
    highlightRecieverPlayer();
    setActiveAttacker(passReceiver);
    setActiveDefender(null);
    matchController.clearTurn();
    renderVisualizer([
        { name: "Action", value: "pass" },
        { name: "Receiver", value: playerKey(passReceiver) },
        { name: "Marker", value: playerKey(sentOffMarker) + " (expulsado)" },
        { name: "Result", value: "Receives unmarked, no opposition" }
    ]);
    options(passReceiver);
}

function beginPassDefense(passReceiver) {
    visualizerActionId = "pass";
    visualizerResultText = null;
    showBallPath(ballState.holder || ballState.locationPlayer, passReceiver);

    // el pase fue la última jugada del tiempo: no queda tiempo para disputarlo
    if (isPeriodOver()) {
        recieverPlayer = passReceiver;
        setBallPossession(passReceiver, "pass", passReceiver);
        setChoiceListVisible(false);
        pendingActionTimeout = setTimeout(function() {
            options(passReceiver);
        }, ACTION_PAUSE_MS);
        return;
    }

    var pair = duel(passReceiver);
    if (!pair) {
        renderVisualizer([
            { name: "Action", value: "pass" },
            { name: "Status", value: "no defender found for the receiver" }
        ]);
        return;
    }

    // la marca del receptor está expulsada: la celda está libre, no hay intercepción ni disputa.
    // El receptor queda como si hubiese superado a su marca, pero sin bias (no se desgastó).
    if (isSentOff(pair.defender)) {
        receivePassUnmarked(passReceiver, pair.defender);
        return;
    }

    recieverPlayer = passReceiver;
    setBallContested(passReceiver, pair.defender, "pass", passReceiver);
    highlightRecieverPlayer();
    setActiveAttacker(passReceiver);
    setActiveDefender(pair.defender);
    var defendingTeam = getTeamForPlayer(pair.defender);
    var defendingTeamIndex = teams.indexOf(defendingTeam);
    matchController.setTurnPlayer(pair.defender);
    choiceList.innerHTML = "";

    [
        { id: "intercept", label: "Intercept the pass" },
        { id: "wait", label: "Wait and contest the dribble" }
    ].forEach(function(decision) {
        var button = document.createElement("button");
        button.type = "button";
        button.className = "choice-btn is-action";
        button.textContent = decision.label;
        button.addEventListener("click", function() {
            matchController.setComputerStatus("");
            resolvePassDefense(passReceiver, pair.defender, decision.id);
        });
        choiceList.appendChild(button);
    });

    var defendingSide = matchController.getSideLabel(defendingTeamIndex);
    setChoiceListVisible(true);
    setDicePanelVisible(false);
    renderVisualizer([
        { name: "Action", value: "pass" },
        { name: "Receiver", value: playerKey(passReceiver) },
        { name: "Defender", value: playerKey(pair.defender) },
        { name: "Step", value: defendingSide + " decide si intercepta o espera" }
    ]);

    if (defendingTeam && matchController.isComputerTeam(defendingTeam.id, selectedTeamIds[1])) {
        setChoiceListVisible(false);
        matchController.scheduleComputerPassDefense(function(status) {
            showComputerStatus(status, passReceiver);
        }, function(decision) {
            resolvePassDefense(passReceiver, pair.defender, decision);
        });
    } else {
        matchController.setComputerStatus("");
    }
}

function options(player) {
    // terminó la jugada: si era la última del tiempo, se cierra (con un aviso abierto, al cerrarlo)
    if (!activeAction && !visualizerSnackbarVisible) {
        closePeriodIfOver();
    }
    if (matchController.isMatchFinished()) {
        renderFullTimeSummary();
        return Promise.resolve(null);
    }

    if (activeAction) {
        updateActionControls();
        return Promise.resolve(null);
    }
    updateActionControls();

    if (visualizerSnackbarVisible) {
        setChoiceListVisible(false);
        setDicePanelVisible(false);
        return Promise.resolve(null);
    }

    var selectedPlayerName = player ? playerKey(player) : "jugador";
    var availableOptions = Object.keys(optionCatalog).map(function(optionId) {
        return optionCatalog[optionId];
    });

    setChoiceListVisible(true);
    setDicePanelVisible(false);
    syncFatigueBias(currentSelection.attacker || player);
    updateDribbleTargetHighlights(currentSelection.attacker || player);

    return new Promise(function(resolve) {
        var list = document.getElementById("choice-list");
        if (!list) {
            resolve(null);
            return;
        }

        list.innerHTML = "";

        if (matchStartPending || halftimePending) {
            var startMatchButton = document.createElement("button");
            startMatchButton.type = "button";
            startMatchButton.className = "choice-btn is-action";
            startMatchButton.textContent = getPendingPeriodLabel();
            startMatchButton.addEventListener("click", matchStartPending ? beginMatch : beginSecondHalf);
            // fin del primer tiempo: resumen con stats y vestuarios, que es cuando más se cambia
            if (!matchStartPending && gameTime === 45 && !shootoutState) {
                list.appendChild(renderHalftimeSummary(startMatchButton));
            } else {
                list.appendChild(startMatchButton);
            }
            if (matchController.getType() === "com-com") {
                // computadora contra computadora: el partido sigue solo, sin botones para avanzar
                setTimeout(function() {
                    if (matchStartPending) {
                        beginMatch();
                    } else if (halftimePending) {
                        beginSecondHalf();
                    }
                }, 2000);
            }
            resolve(null);
            return;
        }

        availableOptions.forEach(function(option) {
            var button = document.createElement("button");
            button.type = "button";
            button.className = "choice-btn is-action";
            var optionPlayer = currentSelection.attacker || player;
            var shotDistanceBias = option.id === "shot" ? getShotDistanceBias(optionPlayer) : 0;
            button.textContent = shotDistanceBias
                ? option.label + " (fatigue +" + shotDistanceBias + ")"
                : option.label;
            button.dataset.optionId = option.id;
            button.disabled = Boolean(activeAction);
            if (!isOptionAvailableForPosition(option.id, optionPlayer)) {
                button.classList.add("hidden");
            }
            button.addEventListener("click", function() {
                if (activeAction) {
                    return;
                }

                var optionAttacker = currentSelection.attacker || player || null;
                var setPieceAttacker = null;
                if (option.id === "free_kick" || option.id === "penalty_kick") {
                    var setPieceTeam = optionAttacker ? getTeamForPlayer(optionAttacker) : null;
                    var kickerRole = option.id === "penalty_kick" ? "forward" : "midfielder";
                    setPieceAttacker = getSetPieceTaker(setPieceTeam, kickerRole);
                    if (!setPieceAttacker) {
                        renderVisualizer([
                            { name: "Action", value: option.id },
                            { name: "Status", value: "The taker wasn't found in the formation" }
                        ]);
                        resolve(option);
                        return;
                    }
                    optionAttacker = setPieceAttacker;
                    selectedPlayerName = playerKey(setPieceAttacker);
                }
                if (option.id === "dribble" &&
                    !isAllowedDribbleDefender(optionAttacker, currentSelection.defender)) {
                    var dribbleStatus = bypassedDribbleOwner === optionAttacker
                        ? "pick the only available opponent further ahead"
                        : "pick the opponent right before or after his marker";
                    renderVisualizer([
                        { name: "Action", value: "dribble" },
                        { name: "Status", value: dribbleStatus }
                    ]);
                    return;
                }

                // Avanzar: el defensor lo fija el motor (el siguiente de la fila) y se iluminan atacante y defensor
                if (option.id === "forward") {
                    var forwardTarget = getForwardTarget(optionAttacker);
                    if (!forwardTarget) {
                        renderVisualizer([
                            { name: "Action", value: "forward" },
                            { name: "Status", value: "no defender ahead" }
                        ]);
                        return;
                    }
                    setActiveAttacker(optionAttacker);
                    setActiveDefender(forwardTarget);
                    highlightPlayerSlots([optionAttacker, forwardTarget]);
                }

                visualizerActionId = option.id;
                visualizerResultText = null;
                var shotDistanceBias = option.id === "shot"
                    ? getShotDistanceBias(currentSelection.attacker || player)
                    : 0;
                var useFreeKickAsLongBall = option.id === "free_kick" && freeKickFromDefenseLine;
                matchController.beginAction(
                    option.id === "forward" ? "dribble" : option.id,
                    optionAttacker,
                    currentSelection.defender || null
                );
                if (option.id !== "dribble" && option.id !== "forward") {
                    clearBypassedDribbleOpponent();
                    updateDribbleTargetHighlights(optionAttacker);
                }
                if (option.id !== "dribble" && option.id !== "forward" && option.id !== "shot" && option.id !== "dribble_gk") {
                    resetFatigue();
                    resetBias();
                }
                setAvailableSetPiece(null); // la pelota parada se consume al elegir cualquier jugada
                freeKickFromDefenseLine = false;
                attackerWonDuel = false; // la ventaja de la disputa ganada también se consume
                forcedOption = null; // la jugada obligada se consume al elegirla
                foulActionRestriction = null;
                headerAvailable = false;
                if (kickoffReceiver) {
                    recieverPlayer = kickoffReceiver;
                    kickoffReceiver = null;
                }
                syncBallControl();
                if (currentPlayerContainer) {
                    currentPlayerContainer.textContent = "Active player: " + selectedPlayerName;
                }
                if (currentPlayerLabel) {
                    currentPlayerLabel.textContent = selectedPlayerName;
                }

                list.innerHTML = "";
                setChoiceListVisible(false);
                setDicePanelVisible(true);

                var selectionInfo = document.createElement("div");
                selectionInfo.textContent = "Chosen option: " + option.label;
                selectionInfo.style.marginTop = "12px";
                selectionInfo.style.fontSize = "0.9rem";
                selectionInfo.style.color = "#f9fafb";
                list.appendChild(selectionInfo);

                if (option.id === "corner_kick" || option.id === "penalty_kick" || option.id === "free_kick") {
                    var actionAttacker = optionAttacker;
                    if (!actionAttacker) {
                        renderVisualizer([
                            { name: "Action", value: option.id },
                            { name: "Status", value: "select an attacker" }
                        ]);
                        resolve(option);    
                        return;
                    }

                    // córner: mostrar desde ya quiénes disputan la pelota (sin avanzar el contador)
                    var actionDefender = null;
                    if (option.id === "corner_kick") {
                        var cornerMatch = getCornerPair(actionAttacker, true);
                        if (cornerMatch) {
                            actionAttacker = cornerMatch.attacker;
                            actionDefender = cornerMatch.defender;
                            setActiveAttacker(actionAttacker);
                            setActiveDefender(actionDefender);
                        }
                    } else {
                        setActiveAttacker(actionAttacker);
                        setActiveDefender(null);
                    }

                    resetDiceButtons();
                    setDicePanelVisible(true);
                    setActiveAction({
                        type: option.id,
                        attacker: actionAttacker,
                        defender: actionDefender,
                        freeKickFromDefenseLine: useFreeKickAsLongBall,
                        attackerDice: null,
                        defenderDice: null,
                        attackerRollComplete: false,
                        defenderRollComplete: false
                    });
                    if (actionDefender) {
                        setBallContested(actionAttacker, actionDefender, option.id, actionDefender);
                    }
                    attackerDieButton.dataset.action = option.id;
                    defenderDieButton.dataset.action = option.id;
                    attackerDieButton.disabled = false;
                    defenderDieButton.disabled = option.id !== "corner_kick";
                    attackerDieButton.textContent = "";
                    defenderDieButton.textContent = "";

                    var setPieceEntries = [
                        { name: "Action", value: option.id },
                        { name: "Attacker", value: playerKey(actionAttacker) }
                    ];
                    if (actionDefender) {
                        setPieceEntries.push({ name: "Defender", value: playerKey(actionDefender) });
                    }
                    setPieceEntries.push({
                        name: "Step",
                        value: option.id === "corner_kick"
                            ? "roll the attacker's or defender's die"
                            : "roll the attacker's die"
                    });
                    renderVisualizer(setPieceEntries);
                    scheduleComputerActionDice();
                    resolve(option);
                    return;
                }

                
                if (option.id === "waste") {
                    queueComputerDiceRoll("waste");
                    resolve(option);
                    return;
                }

                if (option.id === "kickup" || option.id === "goal_kick") {
                    var kickupAttacker = currentSelection.attacker || player || null;
                    if (!kickupAttacker) {
                        renderVisualizer([
                            { name: "Action", value: option.id },
                            { name: "Status", value: "select an attacker" }
                        ]);
                        resolve(option);
                        return;
                    }

                    resetDiceButtons();
                    setDicePanelVisible(true);
                    setActiveAction({
                        type: option.id,
                        attacker: kickupAttacker,
                        attackerDice: null
                    });
                    attackerDieButton.dataset.action = option.id;
                    defenderDieButton.dataset.action = option.id;
                    attackerDieButton.disabled = false;
                    defenderDieButton.disabled = true;
                    attackerDieButton.textContent = "";
                    defenderDieButton.textContent = "";
                    renderVisualizer([
                        { name: "Action", value: option.id },
                        { name: "Attacker", value: playerKey(kickupAttacker) },
                        { name: "Step", value: "roll the attacker's die" }
                    ]);
                    scheduleComputerActionDice();
                    resolve(option);
                    return;
                }

                if (option.id === "cabezazo") {
                    var aerialAttacker = currentSelection.attacker || player || null;
                    var aerialDefender = currentSelection.defender || null;
                    if (!aerialAttacker || !aerialDefender) {
                        renderVisualizer([
                            { name: "Action", value: "cabezazo" },
                            { name: "Status", value: "select attacker and defender" }
                        ]);
                        resolve(option);
                        return;
                    }

                    resetDiceButtons();
                    setDicePanelVisible(true);
                    setActiveAction({
                        type: "cabezazo",
                        attacker: aerialAttacker,
                        defender: aerialDefender,
                        attackerDice: null,
                        defenderDice: null,
                        attackerRollComplete: false,
                        defenderRollComplete: false
                    });
                    setBallContested(aerialAttacker, aerialDefender, "cabezazo", aerialDefender);
                    attackerDieButton.dataset.action = "cabezazo";
                    defenderDieButton.dataset.action = "cabezazo";
                    attackerDieButton.disabled = false;
                    defenderDieButton.disabled = false;
                    attackerDieButton.textContent = "";
                    defenderDieButton.textContent = "";
                    renderVisualizer([
                        { name: "Action", value: "cabezazo" },
                        { name: "Attacker", value: playerKey(aerialAttacker) },
                        { name: "Defender", value: playerKey(aerialDefender) },
                        { name: "Step", value: "roll the attacker's or defender's die" }
                    ]);
                    scheduleComputerActionDice();
                    resolve(option);
                    return;
                }

                if (option.id === "dribble" || option.id === "forward") {
                    var biasInput = document.getElementById("bias-input");
                    var biasValue = Number(biasInput ? biasInput.value : 0) || 0;
                    var attacker = currentSelection.attacker || player || null;
                    var defender = currentSelection.defender || null;

                    if (!attacker || !defender) {
                        renderVisualizer([
                            { name: "Action", value: option.id },
                            { name: "Status", value: "attacker or defender foul" }
                        ]);
                        resolve(option);
                        return;
                    }

                    foulFromCorner = ballState.status === "contested" && ballState.action === "corner_kick";
                    setBallContested(attacker, defender, "dribble", defender);
                    setActiveAction({
                        type: "dribble",
                        isForward: option.id === "forward",
                        attacker: attacker,
                        defender: defender,
                        bias: biasValue,
                        attackerDice: null,
                        defenderDice: null,
                        attackerRollComplete: false,
                        defenderRollComplete: false
                    });
                    attackerDieButton.dataset.action = "dribble";
                    defenderDieButton.dataset.action = "dribble";
                    attackerDieButton.disabled = false;
                    defenderDieButton.disabled = false;
                    attackerDieButton.textContent = "";
                    defenderDieButton.textContent = "";
                    renderVisualizer([
                        { name: "Action", value: option.id },
                        { name: "Attacker", value: playerKey(attacker) },
                        { name: "Defender", value: playerKey(defender) },
                        { name: "Fatigue", value: biasValue },
                        { name: "Step", value: "roll the attacker's or defender's die" }
                    ]);
                    scheduleComputerActionDice();
                    resolve(option);
                    return;
                }

                if (option.id === "dribble_gk") {
                    var gkBiasInput = document.getElementById("bias-input");
                    var gkBiasValue = Number(gkBiasInput ? gkBiasInput.value : 0) || 0;
                    var gkAttacker = currentSelection.attacker || player || null;
                    var gkDefender = null;

                    if (!gkAttacker) {
                        renderVisualizer([
                            { name: "Action", value: "dribble_gk" },
                            { name: "Status", value: "attacking foul" }
                        ]);
                        resolve(option);
                        return;
                    }

                    var gkTeam = getTeamForPlayer(gkAttacker);
                    var gkOpposingTeam = gkTeam ? getOpposingTeam(gkTeam) : null;
                    if (gkOpposingTeam) {
                        gkDefender = gkOpposingTeam.lineup[0] || null;
                    }

                    if (!gkDefender) {
                        renderVisualizer([
                            { name: "Action", value: "dribble_gk" },
                            { name: "Status", value: "no opposing keeper available" }
                        ]);
                        resolve(option);
                        return;
                    }

                    setBallContested(gkAttacker, gkDefender, "dribble_gk", gkDefender);
                    setActiveAction({
                        type: "dribble_gk",
                        attacker: gkAttacker,
                        defender: gkDefender,
                        bias: gkBiasValue,
                        attackerDice: null,
                        defenderDice: null,
                        attackerRollComplete: false,
                        defenderRollComplete: false
                    });
                    attackerDieButton.dataset.action = "dribble_gk";
                    defenderDieButton.dataset.action = "dribble_gk";
                    attackerDieButton.disabled = false;
                    defenderDieButton.disabled = false;
                    attackerDieButton.textContent = "";
                    defenderDieButton.textContent = "";
                    renderVisualizer([
                        { name: "Action", value: "dribble_gk" },
                        { name: "Attacker", value: playerKey(gkAttacker) },
                        { name: "Defender", value: playerKey(gkDefender) },
                        { name: "Fatigue", value: gkBiasValue },
                        { name: "Step", value: "roll the attacker's or defender's die" }
                    ]);
                    scheduleComputerActionDice();
                    resolve(option);
                    return;
                }

                if (option.id === "shot") {
                    var shotBiasInput = document.getElementById("bias-input");
                    var shotBiasValue = Number(shotBiasInput ? shotBiasInput.value : 0) || 0;
                    var shotAttacker = currentSelection.attacker || player || null;
                    var shotDefender = null;

                    if (!shotAttacker) {
                        renderVisualizer([
                            { name: "Action", value: "shot" },
                            { name: "Status", value: "attacking foul" }
                        ]);
                        resolve(option);
                        return;
                    }

                    var shotTeam = getTeamForPlayer(shotAttacker);
                    var opposingShotTeam = shotTeam ? getOpposingTeam(shotTeam) : null;
                    if (opposingShotTeam) {
                        shotDefender = opposingShotTeam.lineup[0] || null;
                    }

                    if (!shotDefender) {
                        renderVisualizer([
                            { name: "Action", value: "shot" },
                            { name: "Status", value: "no opposing keeper available" }
                        ]);
                        resolve(option);
                        return;
                    }

                    setBallContested(shotAttacker, shotDefender, "shot", shotAttacker);
                    setActiveAction({
                        type: "shot",
                        attacker: shotAttacker,
                        defender: shotDefender,
                        bias: shotBiasValue,
                        distanceBias: shotDistanceBias,
                        attackerDice: null,
                        defenderDice: null,
                        attackerRollComplete: false,
                        defenderRollComplete: false
                    });
                    attackerDieButton.dataset.action = "shot";
                    defenderDieButton.dataset.action = "shot";
                    attackerDieButton.disabled = false;
                    defenderDieButton.disabled = false;
                    attackerDieButton.textContent = "";
                    defenderDieButton.textContent = "";
                    renderVisualizer([
                        { name: "Action", value: "shot" },
                        { name: "Attacker", value: playerKey(shotAttacker) },
                        { name: "Defender", value: playerKey(shotDefender) },
                        { name: "Fatigue", value: shotBiasValue + shotDistanceBias },
                        { name: "Step", value: "roll the attacker's or defender's die" }
                    ]);
                    scheduleComputerActionDice();
                    resolve(option);
                    return;
                }

                if (option.id === "intercept") {
                    var interceptAttacker = currentSelection.attacker || player || null;
                    var interceptDefender = currentSelection.defender || null;

                    if (!interceptAttacker || !interceptDefender) {
                        renderVisualizer([
                            { name: "Action", value: "intercept" },
                            { name: "Status", value: "select an attacker–defender pair" }
                        ]);
                        resolve(option);
                        return;
                    }

                    setBallContested(interceptAttacker, interceptDefender, "intercept", interceptAttacker);
                    setActiveAction({
                        type: "intercept",
                        attacker: interceptAttacker,
                        defender: interceptDefender,
                        defenderDice: null
                    });
                    attackerDieButton.disabled = true;
                    defenderDieButton.disabled = false;
                    attackerDieButton.dataset.action = "intercept";
                    defenderDieButton.dataset.action = "intercept";
                    attackerDieButton.textContent = "";
                    defenderDieButton.textContent = "";
                    renderVisualizer([
                        { name: "Action", value: "intercept" },
                        { name: "Attacker", value: playerKey(interceptAttacker) },
                        { name: "Defender", value: playerKey(interceptDefender) },
                        { name: "Step", value: "roll the defender's die" }
                    ]);
                    scheduleComputerActionDice();
                    resolve(option);
                    return;
                }

                if (option.id === "pass") {
                    var passAttacker = currentSelection.attacker || player || null;

                    if (!passAttacker) {
                        renderVisualizer([
                            { name: "Action", value: "pass" },
                            { name: "Status", value: "select an attacker" }
                        ]);
                        resolve(option);
                        return;
                    }

                    var passCandidates = pass(passAttacker);
                    var passTeam = getTeamForPlayer(passAttacker);
                    if (passTeam && matchController.isComputerTeam(passTeam.id, selectedTeamIds[1])) {
                        matchController.scheduleComputerPass(
                            passCandidates,
                            getNextLinePassCandidates(passAttacker, passCandidates),
                            function(status) {
                                showComputerStatus(status, passAttacker);
                            },
                            function(receiverKey) {
                                var passReceiver = getPlayerFromRef(receiverKey);
                                if (!passReceiver) {
                                    return;
                                }
                                var receiverTeam = getTeamForPlayer(passReceiver);
                                recieverPlayer = passReceiver;
                                setActiveAttacker(passReceiver);
                                setActiveDefender(null);
                                highlightRecieverPlayer();
                                visualizerActionId = "pass";
                                visualizerResultText = null;
                                renderVisualizer([
                                    { name: "Action", value: "pass" },
                                    { name: "Attacker", value: playerKey(passReceiver) }
                                ]);
                                if (receiverTeam) {
                                    beginPassDefense(passReceiver);
                                }
                            }
                        );
                    } else {
                        matchController.beginPass(passAttacker, passCandidates);
                    }
                    var playerSlots = field.querySelectorAll(".player-slot");
                    playerSlots.forEach(function(slot) {
                        var slotName = playerKey(slot.dataset.player);
                        var isCandidate = passCandidates.indexOf(slotName) !== -1;
                        slot.classList.remove("pass-eligible", "pass-blocked");
                        slot.classList.add(isCandidate ? "pass-eligible" : "pass-blocked");
                    });

                    renderVisualizer([
                        { name: "Action", value: "pass" },
                        { name: "Attacker", value: playerKey(passAttacker) },
                        { name: "Reachable players", value: passCandidates.join(", ") || "none" }
                    ]);
                    resolve(option);
                    return;
                }

                if (option.id === "cross") {
                    var crossBase = currentSelection.attacker || player || null;
                    var crossPair = crossBase ? getCrossPair(crossBase) : null;

                    if (!crossPair) {
                        renderVisualizer([
                            { name: "Action", value: "cross" },
                            { name: "Status", value: "select an attacker" }
                        ]);
                        resolve(option);
                        return;
                    }

                    crossOrigin = crossBase;
                    setActiveAttacker(crossPair.attacker);
                    setActiveDefender(crossPair.defender);
                    enableDiceForAction("cross", crossPair.attacker);
                    renderVisualizer([
                        { name: "Action", value: "cross" },
                        { name: "Attacker", value: playerKey(crossPair.attacker) },
                        { name: "Defender", value: playerKey(crossPair.defender) },
                        { name: "Step", value: "roll the attacker's or defender's die" }
                    ]);
                    resolve(option);
                    return;
                }

                enableDiceForAction(option.id, player);
                resolve(option);
            });
            list.appendChild(button);
        });
        queueComputerTurn(player || currentSelection.attacker);
    });
}

function executeComputerHalftimeSubstitution(team) {
    var substitutionRule = matchController.getComputerRules().substitutions.halftime;
    if (!substitutionRule || substitutionRule.count < 1) {
        return null;
    }
    return executeComputerEnergySubstitution(team, substitutionRule);
}

// cambio de la Computadora por energía: misma posición; primero el que más mejora al equipo
// (suplente con igual o más energía) y, si no hay ninguno, el que menos pierde
function executeComputerEnergySubstitution(team, substitutionRule) {
    if (!team || !matchController.isComputerTeam(team.id, selectedTeamIds[1])) {
        return null;
    }
    var maxSubstitutions = Number((matchController.getComputerRules().substitutions || {}).max) || 3;
    if ((retiredSubstituteIds[team.id] || []).length >= maxSubstitutions) {
        return null;
    }

    var substitutes = Array.isArray(team.substitutes) ? team.substitutes : [];
    var retiredPlayers = retiredSubstituteIds[team.id] || [];
    var possibleChanges = [];

    team.lineup.forEach(function(outgoingPlayer, lineupIndex) {
        if (!outgoingPlayer || isSentOff(outgoingPlayer)) {
            return;
        }

        substitutes.forEach(function(incomingPlayer, substituteIndex) {
            if (retiredPlayers.indexOf(incomingPlayer.key) !== -1 ||
                isInjured(incomingPlayer) ||
                (substitutionRule.samePosition &&
                    incomingPlayer.position !== outgoingPlayer.position)) {
                return;
            }

            var skillDifference = (Number(incomingPlayer.energy) || 0) -
                (Number(outgoingPlayer.energy) || 0);
            possibleChanges.push({
                outgoingPlayer: outgoingPlayer,
                incomingPlayer: incomingPlayer,
                lineupIndex: lineupIndex,
                substituteIndex: substituteIndex,
                skillDifference: skillDifference
            });
        });
    });

    var preferredChanges = substitutionRule.preferEqualOrHigherSkill
        ? possibleChanges.filter(function(change) {
            return change.skillDifference >= 0;
        })
        : [];
    var changesToChooseFrom = preferredChanges.length
        ? preferredChanges
        : substitutionRule.fallbackToLowerSkill ? possibleChanges : [];
    if (!changesToChooseFrom.length) {
        return null;
    }

    changesToChooseFrom.sort(function(first, second) {
        return second.skillDifference - first.skillDifference;
    });
    var selectedChange = changesToChooseFrom[0];
    team.lineup[selectedChange.lineupIndex] = selectedChange.incomingPlayer;
    substitutes.splice(selectedChange.substituteIndex, 1);
    substitutes.push(selectedChange.outgoingPlayer);
    team.substitutes = substitutes;
    retiredPlayers.push(selectedChange.outgoingPlayer.key);
    retiredSubstituteIds[team.id] = retiredPlayers;
    var outgoing = selectedChange.outgoingPlayer;
    var incoming = selectedChange.incomingPlayer;
    if (kickoffReceiver === outgoing) {
        kickoffReceiver = incoming;
    }
    if (recieverPlayer === outgoing) {
        recieverPlayer = incoming;
    }
    if (currentSelection.attacker === outgoing) {
        setActiveAttacker(incoming);
    }
    syncPositionEnergy(team);
    renderTeamColumns();
    return selectedChange;
}

// segundo tiempo: la Computadora que recibe un gol hace un cambio (una vez por partido)
var computerGoalSubstitutionDone = {};

function executeComputerGoalSubstitution(concedingTeam) {
    if (!concedingTeam || !secondHalfStarted || computerGoalSubstitutionDone[concedingTeam.id]) {
        return;
    }
    var change = executeComputerEnergySubstitution(concedingTeam, {
        samePosition: true,
        preferEqualOrHigherSkill: true,
        fallbackToLowerSkill: true
    });
    if (!change) {
        return;
    }
    computerGoalSubstitutionDone[concedingTeam.id] = true;
    // queda en la crónica y se avisa junto con los demás incidentes (como los cambios por lesión)
    chronicle.push({
        minute: getMinute(),
        type: "s",
        team: concedingTeam.name,
        player: change.incomingPlayer.name + " for " + change.outgoingPlayer.name
    });
    pendingCardIncidents.push({
        type: "s",
        player: "On: " + change.incomingPlayer.name + " · off: " + change.outgoingPlayer.name,
        team: concedingTeam
    });
}

// la Computadora, cuando le expulsan a un defensor o al arquero: saca a un delantero y pone a un
// defensor (o arquero) del banco en la celda del expulsado (el expulsado pasa a la celda del delantero,
// que queda vacía). Si no tiene a quién poner o ya usó todos los cambios, no hace nada.
function executeComputerRedCardSubstitution(team, sentOffPlayer) {
    if (!team || !matchController.isComputerTeam(team.id, selectedTeamIds[1])) {
        return null;
    }

    var sentOffIndex = team.lineup.indexOf(sentOffPlayer);
    var sentOffRole = sentOffIndex === -1 ? null : getFormationRole(team, sentOffIndex);
    var incomingPosition = sentOffRole === "goalkeeper" ? "Q" : sentOffRole === "defender" ? "D" : null;
    if (!incomingPosition) {
        return null;
    }

    var substitutionRules = matchController.getComputerRules().substitutions || {};
    var maxSubstitutions = Number(substitutionRules.max) || 3;
    var retiredPlayers = retiredSubstituteIds[team.id] || [];
    if (retiredPlayers.length >= maxSubstitutions) {
        return null;
    }

    var substitutes = Array.isArray(team.substitutes) ? team.substitutes : [];
    var incomingPlayer = substitutes.filter(function(candidate) {
        return candidate.position === incomingPosition &&
            retiredPlayers.indexOf(candidate.key) === -1 &&
            !isInjured(candidate);
    }).sort(function(first, second) {
        return (Number(second.energy) || 0) - (Number(first.energy) || 0);
    })[0];

    // sale el delantero de menor energía que siga en cancha
    var outgoingIndex = -1;
    team.lineup.forEach(function(candidate, index) {
        if (getFormationRole(team, index) !== "forward" || isSentOff(candidate)) {
            return;
        }
        if (outgoingIndex === -1 ||
            (Number(candidate.energy) || 0) < (Number(team.lineup[outgoingIndex].energy) || 0)) {
            outgoingIndex = index;
        }
    });

    if (!incomingPlayer || outgoingIndex === -1) {
        return null;
    }

    var outgoingPlayer = team.lineup[outgoingIndex];
    team.lineup[sentOffIndex] = incomingPlayer;
    team.lineup[outgoingIndex] = sentOffPlayer;
    substitutes.splice(substitutes.indexOf(incomingPlayer), 1);
    substitutes.push(outgoingPlayer);
    team.substitutes = substitutes;
    retiredPlayers.push(outgoingPlayer.key);
    retiredSubstituteIds[team.id] = retiredPlayers;

    if (recieverPlayer === outgoingPlayer) {
        recieverPlayer = incomingPlayer;
    }
    if (kickoffReceiver === outgoingPlayer) {
        kickoffReceiver = incomingPlayer;
    }
    if (ballState.holder === outgoingPlayer) {
        setBallPossession(incomingPlayer, ballState.action);
    }

    chronicle.push({
        minute: getMinute(),
        type: "s",
        team: team.name,
        player: incomingPlayer.name + " for " + outgoingPlayer.name
    });
    syncPositionEnergy(team);
    renderTeamColumns();
    refreshBallPosition();
    return { team: team, incomingPlayer: incomingPlayer, outgoingPlayer: outgoingPlayer };
}

// energía de quien ataja sin ser arquero (está ocupando una posición que no es la suya)
var MAKESHIFT_KEEPER_ENERGY = 4; // igual que REDUCED_ENERGY

// arquero expulsado sin cambio (equipo humano, o la Computadora sin arquero suplente / sin cambios):
// el último delantero va al arco y el expulsado queda en la celda del delantero, que queda vacía.
function moveLastForwardToGoal(team, sentOffKeeper) {
    if (!team || team.lineup[0] !== sentOffKeeper) {
        return null;
    }

    var forwardIndex = -1;
    for (var index = team.lineup.length - 1; index > 0; index--) {
        if (getFormationRole(team, index) === "forward" && !isSentOff(team.lineup[index])) {
            forwardIndex = index;
            break;
        }
    }
    if (forwardIndex === -1) {
        return null;
    }

    var newKeeper = team.lineup[forwardIndex];
    team.lineup[0] = newKeeper;
    team.lineup[forwardIndex] = sentOffKeeper;
    syncMakeshiftKeeperEnergy(team);
    renderTeamColumns();
    refreshBallPosition();
    return { team: team, player: newKeeper };
}

// ---- energía reducida: un titular juega con 4 si está lesionado o fuera de su posición natural ----
// (un mediocampista de delantero, un delantero al arco, etc.). Su energía natural se guarda en
// naturalEnergy y vuelve apenas deja de estar en esa situación (o al empezar otro partido).
var REDUCED_ENERGY = 4;
var INJURED_ENERGY = REDUCED_ENERGY;
var POSITION_ROLES = { Q: "goalkeeper", D: "defender", M: "midfielder", A: "forward" };

function getNaturalEnergy(player) {
    return player && player.naturalEnergy !== undefined ? player.naturalEnergy : player && player.energy;
}

function isOutOfPosition(team, player, lineupIndex) {
    var naturalRole = player ? POSITION_ROLES[player.position] : null;
    return Boolean(naturalRole) && lineupIndex >= 0 && naturalRole !== getFormationRole(team, lineupIndex);
}

// recalcula la energía de los titulares (según su lugar en la formación) y de los suplentes.
// options: starters / substitutes (para la alineación antes del partido) e ignoreInjuries.
function syncPositionEnergy(team, options) {
    if (!team || !team.lineup) {
        return;
    }
    options = options || {};
    var starters = options.starters || team.lineup;
    var substitutes = options.substitutes || team.substitutes || [];
    starters.forEach(function(player, index) {
        if (!player) {
            return;
        }
        if (player.naturalEnergy === undefined) {
            player.naturalEnergy = player.energy;
        }
        var reduced = !isSentOff(player) &&
            ((!options.ignoreInjuries && isInjured(player)) || isOutOfPosition(team, player, index));
        player.energy = reduced ? REDUCED_ENERGY : player.naturalEnergy;
    });
    substitutes.forEach(function(player) {
        if (player && player.naturalEnergy !== undefined) {
            player.energy = player.naturalEnergy;
        }
    });
}

// el arquero improvisado es un caso de jugador fuera de posición
function syncMakeshiftKeeperEnergy(team) {
    syncPositionEnergy(team);
}

// al empezar un partido nuevo todos vuelven a su energía natural
function restoreMakeshiftKeeperEnergy(teamList) {
    (teamList || []).forEach(function(team) {
        (team.lineup || []).concat(team.substitutes || []).forEach(function(player) {
            if (player && player.naturalEnergy !== undefined) {
                player.energy = player.naturalEnergy;
                delete player.naturalEnergy;
            }
        });
    });
}

// la Computadora saca a su lesionado: entra el suplente de la misma posición con más energía.
// Si no tiene suplente de esa posición o ya usó todos los cambios, el lesionado sigue jugando con 4.
function executeComputerInjurySubstitution(team, injuredPlayer) {
    if (!team || !matchController.isComputerTeam(team.id, selectedTeamIds[1])) {
        return null;
    }
    var lineupIndex = team.lineup.indexOf(injuredPlayer);
    if (lineupIndex === -1 || isSentOff(injuredPlayer)) {
        return null;
    }
    var substitutionRules = matchController.getComputerRules().substitutions || {};
    var maxSubstitutions = Number(substitutionRules.max) || 3;
    var retiredPlayers = retiredSubstituteIds[team.id] || [];
    if (retiredPlayers.length >= maxSubstitutions) {
        return null;
    }
    var substitutes = Array.isArray(team.substitutes) ? team.substitutes : [];
    var incomingPlayer = substitutes.filter(function(candidate) {
        return candidate.position === injuredPlayer.position &&
            retiredPlayers.indexOf(candidate.key) === -1 &&
            !isInjured(candidate);
    }).sort(function(first, second) {
        return (Number(second.energy) || 0) - (Number(first.energy) || 0);
    })[0];
    if (!incomingPlayer) {
        return null;
    }

    team.lineup[lineupIndex] = incomingPlayer;
    substitutes.splice(substitutes.indexOf(incomingPlayer), 1);
    substitutes.push(injuredPlayer);
    team.substitutes = substitutes;
    retiredPlayers.push(injuredPlayer.key);
    retiredSubstituteIds[team.id] = retiredPlayers;

    if (recieverPlayer === injuredPlayer) {
        recieverPlayer = incomingPlayer;
    }
    if (kickoffReceiver === injuredPlayer) {
        kickoffReceiver = incomingPlayer;
    }
    if (ballState.holder === injuredPlayer) {
        setBallPossession(incomingPlayer, ballState.action);
    }
    if (currentSelection.attacker === injuredPlayer) {
        setActiveAttacker(incomingPlayer);
    }

    chronicle.push({
        minute: getMinute(),
        type: "s",
        team: team.name,
        player: incomingPlayer.name + " for " + injuredPlayer.name
    });
    syncPositionEnergy(team);
    return { team: team, incomingPlayer: incomingPlayer, outgoingPlayer: injuredPlayer };
}

function announceMatchSubstitution(team, incomingPlayer, outgoingPlayer, onComplete) {
    chronicle.push({
        minute: gameTime,
        type: "s",
        team: team.name,
        player: incomingPlayer.name + " for " + outgoingPlayer.name
    });
    showMatchIncident([{
        label: "SUBSTITUTION · " + team.name,
        detail: "On: " + incomingPlayer.name + " · off: " + outgoingPlayer.name,
        team: team,
        type: "substitution"
    }], onComplete || function() {});
}

function beginSecondHalf() {
    if (!halftimePending) {
        return;
    }

    if (gameTime === 90 || gameTime === 105) {
        var extraTimeTeam = gameTime === 90 ? homeTeam : awayTeam;
        var extraTimeReceiver = getFirstMidfielder(extraTimeTeam);
        if (!extraTimeReceiver) {
            showFunctionResult("time", "Couldn't find the first midfielder of " + extraTimeTeam.name);
            return;
        }

        halftimePending = false;
        if (gameTime === 90) {
            extraTimeStarted = true;
        } else {
            extraTimeSecondHalfStarted = true;
        }
        startKickoff(extraTimeReceiver, "Extra-time kick-off");
        return;
    }

    if (gameTime === 120) {
        startShootout();
        return;
    }

    halftimePending = false;
    // cada equipo manejado por la computadora puede hacer su cambio de entretiempo
    var halftimeSubstitutions = [];
    [homeTeam, awayTeam].forEach(function(team) {
        var substitution = executeComputerHalftimeSubstitution(team);
        if (substitution) {
            halftimeSubstitutions.push({ team: team, substitution: substitution });
        }
    });
    var startSecondHalf = function() {
        var receiver = getFirstMidfielder(awayTeam);
        if (!receiver) {
            halftimePending = true;
            showFunctionResult("time", "Couldn't find the away first midfielder");
            return;
        }

        secondHalfStarted = true;
        startKickoff(receiver, "Kick-off");
    };

    var announceHalftimeSubstitution = function(index) {
        if (index >= halftimeSubstitutions.length) {
            startSecondHalf();
            return;
        }
        var change = halftimeSubstitutions[index];
        announceMatchSubstitution(
            change.team,
            change.substitution.incomingPlayer,
            change.substitution.outgoingPlayer,
            function() {
                announceHalftimeSubstitution(index + 1);
            }
        );
    };
    announceHalftimeSubstitution(0);
}

function beginMatch() {
    if (!matchStartPending) {
        return;
    }

    var receiver = getFirstMidfielder(homeTeam);
    if (!receiver) {
        showFunctionResult("time", "Couldn't find the home first midfielder");
        return;
    }

    matchStartPending = false;
    startKickoff(receiver, "Opening kick-off");
}

function startKickoff(receiver, visualizerMessage) {
    kickoffReceiver = receiver;
    clearBypassedDribbleOpponent();
    matchController.setKickoff(receiver);
    recieverPlayer = receiver;
    setBallPossession(receiver, "kickoff");
    setAvailableSetPiece(null);
    freeKickFromDefenseLine = false;
    attackerWonDuel = false;
    foulActionRestriction = null;
    forcedOption = "pass";
    activeAction = null;
    visualizerActionId = "pass";
    visualizerResultText = visualizerMessage;
    if (clockElement) {
        clockElement.textContent = gameTime + "'";
    }
    resetDiceButtons();
    setActiveAttacker(receiver);
    setActiveDefender(null);
    renderVisualizer([]);
    options(receiver);
}

function playerKey(player) {
    if (!player) {
        return "";
    }

    if (typeof player === "string") {
        return player;
    }

    if (player.key) {
        return player.key;
    }

    var variableName = Object.keys(window).find(function(key) {
        return window[key] === player;
    });

    if (variableName) {
        return variableName;
    }

    return player.name || String(player);
}

var allPlayers = teams.reduce(function(players, team) {
    return players.concat(team.lineup);
}, []);
var defaultAttacker = getDefaultAttacker(homeTeam);

function getPlayerFromRef(playerRef) {
    if (typeof playerRef !== "string") {
        return allPlayers.indexOf(playerRef) !== -1 ? playerRef : null;
    }

    return allPlayers.find(function(player) {
        return playerKey(player) === playerRef || player.name === playerRef;
    }) || null;
}

function getTeamForPlayer(playerRef) {
    if (!playerRef) {
        return null;
    }

    var player = getPlayerFromRef(playerRef);
    return player ? teams.find(function(team) {
        return team.lineup.indexOf(player) !== -1;
    }) || null : null;
}

function getOpposingTeam(team) {
    return teams.find(function(candidate) {
        return candidate !== team;
    }) || null;
}

function getCrossPair(playerRef) {
    var player = getPlayerFromRef(playerRef);
    var team = player ? getTeamForPlayer(player) : null;
    var opposingTeam = team ? getOpposingTeam(team) : null;
    if (!team || !opposingTeam) {
        return null;
    }

    var lastForward = team.lineup[team.lineup.length - 1];
    var firstDefender = opposingTeam.lineup[1];
    if (!lastForward || !firstDefender) {
        return null;
    }

    return { attacker: lastForward, defender: firstDefender };
}

function getCornerPair(playerRef, peek) {
    var player = getPlayerFromRef(playerRef);
    var kickingTeam = player ? getTeamForPlayer(player) : null;
    var defendingTeam = kickingTeam ? getOpposingTeam(kickingTeam) : null;
    if (!kickingTeam || !defendingTeam) {
        return null;
    }

    // número de córner que toca (peek = true: solo mirar, sin avanzar el contador)
    var nextCount = (getCornerPair.count || 0) + 1;

    // 1ª, 2ª y 3ª pareja, y vuelta a empezar (equivale a dividir por 3 y quedarse con el resto)
    var pairIndex = (nextCount - 1) % 3;

    // los defensores están en los índices 1, 2 y 3 (el 0 es el arquero)
    var lineupIndex = pairIndex + 1;
    var kickerPlayer = kickingTeam.lineup[lineupIndex];
    var defenderPlayer = defendingTeam.lineup[lineupIndex];
    if (!kickerPlayer || !defenderPlayer) {
        return null;
    }

    if (!peek) {
        getCornerPair.count = nextCount;
    }

    return {
        attacker: kickerPlayer,   // siempre primero: el equipo que tira el córner
        defender: defenderPlayer, // segundo: el equipo que defiende
        pair: pairIndex + 1,
        summary: playerKey(kickerPlayer) + ": " + (kickerPlayer.energy || 0) + " - " +
            playerKey(defenderPlayer) + ": " + (defenderPlayer.energy || 0)
    };
}

function resolveCrossAttacker(playerRef) {
    var pair = getCrossPair(playerRef);
    return pair ? pair.attacker : null;
}

var field = document.getElementById("field");
field.innerHTML = "";
field.style.display = "flex";
field.style.gap = "0";
field.style.alignItems = "flex-start";
field.style.justifyContent = "center";
field.addEventListener("click", function(event) {
    if (!event.target || !event.target.closest) {
        return;
    }

    field.querySelectorAll(".pass-eligible, .pass-blocked").forEach(function(slot) {
        slot.classList.remove("pass-eligible", "pass-blocked");
    });
});

function highlightPlayerSlots(players) {
    var highlightedPlayers = (Array.isArray(players) ? players : [players]).filter(Boolean);
    markDuelResult(highlightedPlayers);

    field.querySelectorAll(".player-slot").forEach(function(slot) {
        var isHighlighted = highlightedPlayers.some(function(player) {
            return player === slot.playerRef || playerKey(player) === slot.dataset.player;
        });
        slot.classList.remove("pass-eligible", "pass-blocked");
        slot.classList.add(isHighlighted ? "pass-eligible" : "pass-blocked");
    });
}

function highlightRecieverPlayer() {
    var highlightedReceiver = recieverPlayer || kickoffReceiver;
    if (!highlightedReceiver) {
        return;
    }

    highlightPlayerSlots([highlightedReceiver]);
}

if (optionsResetButton) {
    optionsResetButton.addEventListener("click", function() {
        if (activeAction) {
            return;
        }

        resetDiceButtons();
        matchSubstitutionTeam = null;
        pendingMatchSubstitution = null;
        visualizerActionId = null;
        visualizerResultText = null;
        field.querySelectorAll(".pass-eligible, .pass-blocked").forEach(function(slot) {
            slot.classList.remove("pass-eligible", "pass-blocked");
        });

        var optionsPlayer = currentSelection.attacker || attacker || defaultAttacker;
        options(optionsPlayer);
        renderVisualizer([
            { name: "Status", value: "Functions reset" },
            { name: "Attacker", value: playerKey(optionsPlayer) }
        ]);
    });
}

if (lockerHomeButton) {
    lockerHomeButton.addEventListener("click", function() {
        if (!isLockerWindowOpen() || matchController.isComputerTeam(homeTeam.id, selectedTeamIds[1])) {
            return;
        }
        resetDiceButtons();
        matchSubstitutionTeam = homeTeam;
        pendingMatchSubstitution = null;
        renderMatchSubstitution(matchSubstitutionTeam);
    });
}

if (lockerAwayButton) {
    lockerAwayButton.addEventListener("click", function() {
        if (!isLockerWindowOpen() || matchController.isComputerTeam(awayTeam.id, selectedTeamIds[1])) {
            return;
        }
        resetDiceButtons();
        matchSubstitutionTeam = awayTeam;
        pendingMatchSubstitution = null;
        renderMatchSubstitution(matchSubstitutionTeam);
    });
}

var teamGoals = {};
teams.forEach(function(team) {
    teamGoals[team.id] = 0;
});
var gameTime = 0;
var matchStartPending = true;
var halftimePending = false;
var secondHalfStarted = false;
var extraTimeStarted = false;
var extraTimeSecondHalfStarted = false;
var shootoutState = null;
var clockElement = document.getElementById("clock");

function finishMatch() {
    halftimePending = false;
    matchController.setMatchFinished(true);
    if (cupCurrentMatch && !cupCurrentMatch.result) {
        var homeGoals = teamGoals[cupCurrentMatch.homeTeamId] || 0;
        var awayGoals = teamGoals[cupCurrentMatch.awayTeamId] || 0;
        var winnerTeamId = cupShootoutWinnerTeamId ||
            (homeGoals > awayGoals
                ? cupCurrentMatch.homeTeamId
                : awayGoals > homeGoals
                    ? cupCurrentMatch.awayTeamId
                    : null);
        if (isEliminationCupSelected() &&
            !winnerTeamId) {
            throw new Error((getSelectedCup() ? getSelectedCup().name : "The cup") + " needs a winner to advance in the bracket.");
        }
        cupCurrentMatch.result = {
            homeGoals: homeGoals,
            awayGoals: awayGoals,
            winnerTeamId: winnerTeamId,
            shootout: cupShootoutWinnerTeamId !== null
        };
    }
    if (computerActionTimeout !== null) {
        clearTimeout(computerActionTimeout);
        computerActionTimeout = null;
    }
    resetDiceButtons();
    setChoiceListVisible(false);
    setDicePanelVisible(false);
    var finishedVisualizer = document.getElementById("visualizer-content");
    if (finishedVisualizer) {
        finishedVisualizer.innerHTML = "";
    }
    if (choiceList) {
        choiceList.innerHTML = "";
    }
    // botón de vuelta: a Story (o a la copa) si el partido era de ahí; a la home si era un amistoso
    cupReturnButton.textContent = storyCurrentFixture
        ? "Back to Story"
        : cupCurrentMatch ? "Back to the cup" : "Back to home";
    cupReturnButton.classList.remove("hidden");
    setMatchFinishedMenu(true);
    // al terminar se muestra el resumen con las stats (después de que cierre la jugada en curso)
    setTimeout(function() {
        if (matchController.isMatchFinished()) {
            renderFullTimeSummary();
        }
    }, 0);
}

function advanceMatchClock(minutes) {
    if (shootoutState) {
        return "penalty shootout";
    }

    gameTime += minutes;
    if (!secondHalfStarted && gameTime >= 45) {
        gameTime = 45;
        halftimePending = true;
        return "entretiempo";
    }

    if (!extraTimeStarted && gameTime >= 90) {
        gameTime = 90;
        if (matchController.getAllowTie() && teamGoals[homeTeam.id] === teamGoals[awayTeam.id]) {
            finishMatch();
            return "end of the match";
        }
        if (teamGoals[homeTeam.id] !== teamGoals[awayTeam.id]) {
            finishMatch();
            return "end of the match";
        }
        halftimePending = true;
        return "start of extra time";
    }

    if (extraTimeStarted && !extraTimeSecondHalfStarted && gameTime >= 105) {
        gameTime = 105;
        halftimePending = true;
        return "extra-time break";
    }

    if (extraTimeSecondHalfStarted && gameTime >= 120) {
        gameTime = 120;
        if (teamGoals[homeTeam.id] === teamGoals[awayTeam.id]) {
            halftimePending = true;
            return "start of the penalty shootout";
        }
        finishMatch();
        return "end of the match";
    }

    return gameTime + "'";
}

function getPendingPeriodLabel() {
    if (matchStartPending) {
        return "Start the match";
    }
    if (gameTime === 45) {
        return "Start second half";
    }
    if (gameTime === 90) {
        return "Start extra time";
    }
    if (gameTime === 105) {
        return "Start second half of extra time";
    }
    return "Start penalty shootout";
}

function getNextShootoutTeamIndex() {
    if (shootoutState.suddenDeath) {
        return shootoutState.suddenDeathAttempts[0] === shootoutState.suddenDeathAttempts[1]
            ? 0
            : shootoutState.suddenDeathAttempts[0] < shootoutState.suddenDeathAttempts[1] ? 0 : 1;
    }
    return shootoutState.attempts[0] === shootoutState.attempts[1]
        ? 0
        : shootoutState.attempts[0] < shootoutState.attempts[1] ? 0 : 1;
}

function startShootout() {
    halftimePending = false;
    matchStartPending = false;
    kickoffReceiver = null;
    matchController.setKickoff(null);
    shootoutState = {
        attempts: [0, 0],
        goals: [0, 0],
        history: [[], []],
        suddenDeath: false,
        suddenDeathAttempts: [0, 0],
        suddenDeathGoals: [0, 0]
    };
    startNextShootoutKick();
}

var shootoutBoardElement = document.getElementById("shootout-board");

function hideShootoutBoard() {
    if (shootoutBoardElement) {
        shootoutBoardElement.classList.add("hidden");
        shootoutBoardElement.textContent = "";
    }
}

// marcador de la tanda: una fila por equipo con un punto por penal, más el aviso de lo que pasa ahora
// tone: "next" (va a patear), "goal", "miss" o "final"; shootingIndex: equipo que patea (-1 si ninguno)
function renderShootoutBoard(state, message, tone, shootingIndex) {
    if (!shootoutBoardElement || !state) {
        return;
    }

    shootoutBoardElement.classList.remove("hidden");
    shootoutBoardElement.textContent = "";

    var title = document.createElement("div");
    title.className = "shootout-title";
    title.textContent = "Penalty shootout" + (state.suddenDeath ? " · Sudden death" : "");
    shootoutBoardElement.appendChild(title);

    var slotCount = Math.max(5, state.history[0].length, state.history[1].length);
    if (state.suddenDeath && state.history[0].length === state.history[1].length && tone !== "final") {
        slotCount += 1;
    }

    [homeTeam, awayTeam].forEach(function(team, teamIndex) {
        var row = document.createElement("div");
        row.className = "shootout-row" + (teamIndex === shootingIndex ? " is-shooting" : "");
        row.setAttribute("aria-label", team.name + ": " + state.goals[teamIndex] + " goles en " +
            state.history[teamIndex].length + " penales");

        var name = document.createElement("span");
        name.className = "shootout-team";
        name.textContent = team.name;
        row.appendChild(name);

        var kicks = document.createElement("span");
        kicks.className = "shootout-kicks";
        for (var slot = 0; slot < slotCount; slot++) {
            var dot = document.createElement("span");
            var kicked = slot < state.history[teamIndex].length;
            dot.className = "shootout-dot " + (kicked
                ? (state.history[teamIndex][slot] ? "goal" : "miss")
                : "pending");
            if (!kicked && teamIndex === shootingIndex && slot === state.history[teamIndex].length) {
                dot.classList.add("is-next");
            }
            dot.textContent = kicked ? (state.history[teamIndex][slot] ? "✓" : "✕") : "";
            kicks.appendChild(dot);
        }
        row.appendChild(kicks);

        var score = document.createElement("strong");
        score.className = "shootout-score";
        score.textContent = String(state.goals[teamIndex]);
        row.appendChild(score);
        shootoutBoardElement.appendChild(row);
    });

    var announcement = document.createElement("div");
    announcement.className = "shootout-message" + (tone ? " is-" + tone : "");
    announcement.textContent = message || "";
    shootoutBoardElement.appendChild(announcement);
}

function startNextShootoutKick() {
    if (!shootoutState) {
        return;
    }

    var teamIndex = getNextShootoutTeamIndex();
    var team = teamIndex === 0 ? homeTeam : awayTeam;
    var shooters = team.lineup.slice().reverse();
    var shooter = shooters[shootoutState.attempts[teamIndex] % shooters.length];
    if (!shooter) {
        throw new Error("No taker available for the penalty shootout.");
    }

    resetDiceButtons();
    visualizerActionId = "shootout_penalty";
    visualizerResultText = null;
    matchController.beginAction("shootout_penalty", shooter, null);
    matchController.setTurnPlayer(shooter);
    setActiveAttacker(shooter);
    setActiveDefender(null);
    // durante la tanda no hay jugadas para elegir: solo el dado del pateador
    setChoiceListVisible(false);
    // la pelota pasa al pateador (si no, queda marcado el último que la tuvo en el partido)
    setBallPossession(shooter, "shootout_penalty");
    highlightPlayerSlots([shooter]);
    setActiveAction({
        type: "shootout_penalty",
        attacker: shooter,
        attackerDice: null,
        defenderDice: null,
        teamIndex: teamIndex
    });
    attackerDieButton.dataset.action = "shootout_penalty";
    defenderDieButton.dataset.action = "shootout_penalty";
    attackerDieButton.disabled = false;
    defenderDieButton.disabled = true;
    attackerDieButton.textContent = "";
    defenderDieButton.textContent = "";
    setDicePanelVisible(true);

    var attemptsLabel = shootoutState.suddenDeath
        ? "Sudden death · pair " +
            (Math.min(shootoutState.suddenDeathAttempts[0], shootoutState.suddenDeathAttempts[1]) + 1)
        : "Shootout · penalty " + (shootoutState.attempts[teamIndex] + 1) + " of 5";
    var shooterName = shooter.name || playerKey(shooter);
    renderShootoutBoard(
        shootoutState,
        "Taking it: " + shooterName + " (" + team.name + ") · roll the die",
        "next",
        teamIndex
    );
    renderVisualizer([
        { name: "Action", value: "Penalty shootout" },
        { name: "Attacker", value: playerKey(shooter) },
        { name: "Result", value: "Taking it: " + shooterName + " (" + team.name + ") · " + attemptsLabel },
        { name: "Step", value: "roll the attacker's die" }
    ]);
    scheduleComputerActionDice();
}

function resolveShootoutKick(dice) {
    if (!shootoutState || !activeAction || activeAction.type !== "shootout_penalty") {
        return;
    }

    var teamIndex = activeAction.teamIndex;
    var team = teamIndex === 0 ? homeTeam : awayTeam;
    var shooter = activeAction.attacker;
    var scored = dice > 2;
    shootoutState.attempts[teamIndex] += 1;
    shootoutState.history[teamIndex].push(scored);
    if (scored) {
        shootoutState.goals[teamIndex] += 1;
    }

    var roundResult = scored ? "convertido" : "errado";
    chronicle.push({
        minute: gameTime,
        type: scored ? "shootout_goal" : "shootout_miss",
        team: team.name,
        player: playerKey(shooter)
    });

    activeAction.resultResolved = true;
    var kickerName = shooter.name || playerKey(shooter);
    renderShootoutBoard(
        shootoutState,
        scored
            ? "GOAL by " + kickerName + "! (die " + dice + ")"
            : "¡" + kickerName + " missed! (die " + dice + ")",
        scored ? "goal" : "miss",
        -1
    );
    renderVisualizer([
        { name: "Action", value: "Penalty shootout" },
        { name: "Attacker", value: playerKey(shooter) },
        { name: "Attacker die", value: dice },
        { name: "Result", value: team.name + " · " + playerKey(shooter) + " " + roundResult },
        { name: "Shootout", value: homeTeam.name + " " + shootoutState.goals[0] +
            " - " + shootoutState.goals[1] + " " + awayTeam.name }
    ]);

    var winnerIndex = null;
    if (!shootoutState.suddenDeath) {
        var homeRemaining = 5 - shootoutState.attempts[0];
        var awayRemaining = 5 - shootoutState.attempts[1];
        if (shootoutState.goals[0] > shootoutState.goals[1] + awayRemaining) {
            winnerIndex = 0;
        } else if (shootoutState.goals[1] > shootoutState.goals[0] + homeRemaining) {
            winnerIndex = 1;
        } else if (shootoutState.attempts[0] === 5 && shootoutState.attempts[1] === 5) {
            if (shootoutState.goals[0] !== shootoutState.goals[1]) {
                winnerIndex = shootoutState.goals[0] > shootoutState.goals[1] ? 0 : 1;
            } else {
                shootoutState.suddenDeath = true;
            }
        }
    } else {
        shootoutState.suddenDeathAttempts[teamIndex] += 1;
        if (scored) {
            shootoutState.suddenDeathGoals[teamIndex] += 1;
        }
        if (shootoutState.suddenDeathAttempts[0] === shootoutState.suddenDeathAttempts[1] &&
            shootoutState.suddenDeathGoals[0] !== shootoutState.suddenDeathGoals[1]) {
            winnerIndex = shootoutState.suddenDeathGoals[0] > shootoutState.suddenDeathGoals[1] ? 0 : 1;
        }
    }

    pendingActionTimeout = setTimeout(function() {
        if (winnerIndex !== null) {
            finishShootout(winnerIndex);
            return;
        }
        resetDiceButtons();
        startNextShootoutKick();
    }, 2200);
}

function finishShootout(winnerIndex) {
    var winner = winnerIndex === 0 ? homeTeam : awayTeam;
    cupShootoutWinnerTeamId = winner.id;
    chronicle.push({
        minute: gameTime,
        type: "shootout_decision",
        team: winner.name,
        player: homeTeam.name + " " + shootoutState.goals[0] +
            " - " + shootoutState.goals[1] + " " + awayTeam.name
    });
    renderShootoutBoard(
        shootoutState,
        "Winner: " + winner.name + " on penalties · " + shootoutState.goals[0] + " - " + shootoutState.goals[1],
        "final",
        -1
    );
    shootoutState = null;
    finishMatch();
    if (clockElement) {
        clockElement.textContent = "end of the match";
    }
    renderVisualizer([
        { name: "Action", value: "End of the penalty shootout" },
        { name: "Result", value: "Winner: " + winner.name + " on penalties" }
    ]);
}

function updateScoreboard() {
    teams.forEach(function(team) {
        teamGoalElements[team.id].textContent = String(teamGoals[team.id]);
    });
    renderScoreboard();
}

var snackbarMessage = "";
var snackbarTimeout = null;
var visualizerSnackbarVisible = false;
var pendingCardIncidents = [];

function showWithSnackbar(renderResult) {
    var visualizer = document.getElementById("visualizer-content");

    if (!snackbarMessage || !visualizer) {
        renderResult();
        return;
    }

    var message = snackbarMessage;
    snackbarMessage = "";

    visualizer.innerHTML = "";
    var snackbar = document.createElement("div");
    snackbar.className = "visualizer-snackbar";
    snackbar.textContent = message;
    visualizer.appendChild(snackbar);

    clearTimeout(snackbarTimeout);
    snackbarTimeout = setTimeout(function() {
        snackbarTimeout = null;
        renderResult();
    }, 3000);
}

function showMatchIncident(notices, onComplete) {
    var visualizer = document.getElementById("visualizer-content");
    if (!visualizer) {
        onComplete();
        return;
    }
    var incidentContainer = document.getElementById("visualizer") || visualizer;

    clearTimeout(snackbarTimeout);
    snackbarTimeout = null;
    visualizerSnackbarVisible = true;

    var incidentIndex = 0;
    var dismissIncident = null;

    function showNextIncident() {
        if (incidentIndex >= notices.length) {
            visualizerSnackbarVisible = false;
            onComplete();
            return;
        }

        var notice = notices[incidentIndex++];
        visualizer.innerHTML = "";
        var incident = document.createElement("button");
        incident.type = "button";
        incident.className = "visualizer-incident";
        incident.setAttribute(
            "aria-label",
            notice.label + (notice.detail ? ": " + notice.detail : "") + ". Click to continue."
        );
        incident.setAttribute("aria-live", "assertive");

        var item = document.createElement("span");
        item.className = "visualizer-incident-item";
        if (notice.team) {
            var kitColors = getSelectedKit(notice.team);
            item.style.setProperty("--incident-background", kitColors[0]);
            item.style.setProperty("--incident-foreground", kitColors[1]);
        }
        if (notice.type === "y" || notice.type === "r") {
            item.dataset.cardType = notice.type;
        }
        item.dataset.incidentType = notice.type || "";

        var title = document.createElement("span");
        title.className = "visualizer-incident-title";
        title.textContent = notice.label;
        item.appendChild(title);

        if (notice.detail) {
            var detail = document.createElement("span");
            detail.className = "visualizer-incident-detail";
            detail.textContent = notice.detail;
            item.appendChild(detail);
        }
        incident.appendChild(item);
        visualizer.appendChild(incident);

        incidentContainer.addEventListener("click", dismissIncident);
        snackbarTimeout = setTimeout(dismissIncident, 3000);
    }

    dismissIncident = function() {
        if (!visualizerSnackbarVisible) {
            return;
        }
        clearTimeout(snackbarTimeout);
        snackbarTimeout = null;
        incidentContainer.removeEventListener("click", dismissIncident);
        showNextIncident();
    };

    showNextIncident();
}

// concedingTeam: el que recibió el gol; si es la Computadora puede hacer su cambio antes del saque
function showGoalSnackbar(team, scorer, concedingTeam) {
    // el número del marcador late una vez
    var goalElement = teamGoalElements[team.id];
    if (goalElement) {
        goalElement.classList.remove("goal-pulse");
        void goalElement.offsetWidth;
        goalElement.classList.add("goal-pulse");
    }
    showMatchIncident([{
        label: "GOAL! · " + team.name,
        detail: scorer ? (scorer.name || playerKey(scorer)) : "Scorer not specified",
        team: team,
        type: "goal"
    }], function() {
        // si el gol fue en la última jugada del partido o del tiempo, no hay saque y tampoco cambio
        closePeriodIfOver();
        var notices = [];
        if (!matchController.isMatchFinished() && !halftimePending) {
            executeComputerGoalSubstitution(concedingTeam);
            pendingCardIncidents = pendingCardIncidents.filter(function(card) {
                if (card.type === "s" && card.team === concedingTeam) {
                    notices.push({
                        label: "SUBSTITUTION · " + card.team.name,
                        detail: card.player,
                        team: card.team,
                        type: "substitution"
                    });
                    return false;
                }
                return true;
            });
        }
        var continueToKickoff = function() {
            renderVisualizer([]);
            if (kickoffReceiver) {
                options(kickoffReceiver);
            }
        };
        if (notices.length) {
            showMatchIncident(notices, continueToKickoff);
        } else {
            continueToKickoff();
        }
    });
}

function renderVisualizer(entries) {
    var visualizer = document.getElementById("visualizer-content");
    if (!visualizer) {
        return;
    }
    if (visualizerSnackbarVisible) {
        return;
    }

    entries = entries || [];
    var actionEntry = entries.find(function(entry) {
        return entry.name === "Action";
    });
    var resultEntry = entries.find(function(entry) {
        return entry.name === "Result";
    });
    var actionId = kickoffReceiver
        ? "pass"
        : (activeAction ? activeAction.type : (visualizerActionId || (actionEntry && actionEntry.value)));

    if (kickoffReceiver) {
        visualizerResultText = "Kick-off";
    } else if (resultEntry) {
        visualizerResultText = String(resultEntry.value);
    } else if (activeAction && entries.length === 1 && entries[0].name !== "Action") {
        visualizerResultText = String(entries[0].value);
    }

    var attackerEntry = entries.find(function(entry) {
        return entry.name === "Attacker";
    });
    var defenderEntry = entries.find(function(entry) {
        return entry.name === "Defender";
    });
    var selectedAttacker = kickoffReceiver || (activeAction && activeAction.attacker) || currentSelection.attacker ||
        (attackerEntry ? resolveVisualizerPlayer(attackerEntry.value) : null);
    var singlePlayerAction = ["kickup", "goal_kick", "penalty_kick", "free_kick", "shootout_penalty"].indexOf(actionId) !== -1;
    var selectedDefender = kickoffReceiver || singlePlayerAction
        ? null
        : (activeAction && activeAction.defender || currentSelection.defender ||
            (defenderEntry ? resolveVisualizerPlayer(defenderEntry.value) : null));

    if (actionId || selectedAttacker || selectedDefender) {
        renderActionVisualizer(actionId, selectedAttacker, selectedDefender, entries);
        return;
    }

    visualizer.innerHTML = "";

    var heading = document.createElement("strong");
    heading.textContent = "";
    heading.style.marginBottom = "8px";
    visualizer.appendChild(heading);

    if (!entries || !entries.length) {
        var emptyState = document.createElement("span");
        emptyState.textContent = "No results yet.";
        visualizer.appendChild(emptyState);
        return;
    }

    entries.forEach(function(entry) {
        var row = document.createElement("div");
        row.style.fontSize = "0.8rem";
        row.style.lineHeight = "1.4";
        row.style.color = "#e5e7eb";
        row.style.wordBreak = "break-word";

        var label = document.createElement("strong");
        label.textContent = entry.name + ": ";
        var value = document.createElement("span");
        value.textContent = String(entry.value);

        row.appendChild(label);
        row.appendChild(value);
        visualizer.appendChild(row);
    });
}

function resolveVisualizerPlayer(playerRef) {
    if (!playerRef || typeof playerRef !== "string") {
        return playerRef;
    }

    return getPlayerFromRef(playerRef) || playerRef;
}

function playerAbility(playerRef) {
    if (!playerRef || typeof playerRef !== "object") {
        return null;
    }

    var ability = playerRef.habilidad !== undefined
        ? playerRef.habilidad
        : (playerRef.skill !== undefined ? playerRef.skill : playerRef.energy);
    var numericAbility = Number(ability);
    return Number.isFinite(numericAbility) ? numericAbility : null;
}

function renderActionVisualizer(actionId, selectedAttacker, selectedDefender, entries) {
    var visualizer = document.getElementById("visualizer-content");
    if (!visualizer) {
        return;
    }

    var attackerDiceEntry = entries.find(function(entry) {
        return entry.name === "Attacker die";
    });
    var defenderDiceEntry = entries.find(function(entry) {
        return entry.name === "Defender die";
    });
    var attackerDice = activeAction && activeAction.attackerDice != null
        ? Number(activeAction.attackerDice)
        : (attackerDiceEntry ? Number(attackerDiceEntry.value) : null);
    var defenderDice = activeAction && activeAction.defenderDice != null
        ? Number(activeAction.defenderDice)
        : (defenderDiceEntry ? Number(defenderDiceEntry.value) : null);
    if (kickoffReceiver) {
        attackerDice = null;
        defenderDice = null;
    }
    if (activeAction && activeAction.attackerRollComplete === false) {
        attackerDice = null;
    }
    if (activeAction && activeAction.defenderRollComplete === false) {
        defenderDice = null;
    }
    var usesAbilityInRoll = actionId === "dribble" || actionId === "forward" || actionId === "shot" || actionId === "dribble_gk";
    var appliesBias = usesAbilityInRoll;
    var biasInput = document.getElementById("bias-input");
    var biasValue = appliesBias
        ? Number(activeAction && activeAction.bias !== undefined
            ? activeAction.bias
            : (biasInput ? biasInput.value : 0)) || 0
        : 0;
    if (actionId === "shot" && activeAction) {
        biasValue += Number(activeAction.distanceBias) || 0;
    }

    function baseAbility(playerRef, role, diceValue) {
        var value = playerAbility(playerRef);
        if (value === null) {
            return null;
        }

        var savedBase = activeAction && activeAction[role === "attacker" ? "attackerBaseEnergy" : "defenderBaseEnergy"];
        if (savedBase !== undefined && savedBase !== null) {
            value = Number(savedBase);
        }

        if (role === "attacker") {
            return value - biasValue;
        }

        // el atacante que perdió y pasó a defensor conserva el bias que usó en la jugada
        return value - (Number(activeAction && activeAction.defenderBias) || 0);
    }



    visualizer.innerHTML = "";
    // partido terminado: no se muestran las tarjetas de la jugada
    if (matchController.isMatchFinished()) {
        return;
    }
    var layout = document.createElement("div");
    layout.className = "visualizer-layout";

    var players = [];
    var turnPlayer = matchController.getTurnPlayer(selectedAttacker || selectedDefender);
    var currentTurnPlayer = matchController.getCurrentTurnPlayer(selectedAttacker || selectedDefender);
    var turnTeam = currentTurnPlayer ? getTeamForPlayer(currentTurnPlayer) : null;
    var turnLabel = matchController.getTurnLabel(
        turnTeam ? turnTeam.id : null,
        selectedTeamIds[0],
        selectedTeamIds[1]
    );
    // indicador de turno: franja con el color del equipo que juega, y su columna destacada en la cancha
    turnLabel = "";
    if (turnTeam) {
        var turnBanner = document.createElement("div");
        turnBanner.className = "visualizer-turn";
        turnBanner.style.setProperty("--turn-color", getSelectedKit(turnTeam)[0]);
        var turnSide = matchController.getSideLabel(teams.indexOf(turnTeam));
        var isHumanTurn = !matchController.isComputerTeam(turnTeam.id, selectedTeamIds[1]);
        turnBanner.textContent = "Playing: " + turnTeam.name + " · " + turnSide +
            (isHumanTurn ? " · Your turn" : "");
        layout.appendChild(turnBanner);
    }
    highlightTurnColumn(turnTeam);
    if (selectedAttacker) {
        players.push({ player: selectedAttacker, role: "Attacker" });
    }
    if (selectedDefender) {
        players.push({ player: selectedDefender, role: "Defender" });
    }
    // en el visor los equipos no se mueven: el local siempre a la izquierda y el visitante a la derecha;
    // lo que cambia de lado es quién ataca y quién defiende
    if (players.length === 2 && getTeamForPlayer(players[0].player) !== homeTeam &&
        getTeamForPlayer(players[1].player) === homeTeam) {
        players.reverse();
    }

    // ---- tarjetas de jugador: la pieza base del visor ----
    // esperando: un box con quien tiene la pelota · duelo: dos boxes enfrentados con barras y totales ·
    // un jugador (penal, tiro libre, saque de meta, pelotazo): un box a todo el ancho con su dado
    if (players.length) {
        var DICE_ACTIONS = DUEL_ACTIONS.concat(["kickup", "goal_kick", "penalty_kick", "free_kick", "shootout_penalty"]);
        // la barra del dado solo aparece con una tirada en curso o recién resuelta, no mientras se espera
        // la próxima decisión (por ejemplo, elegir el cabezazo después de un pelotazo)
        var showsRoll = Boolean(actionId) && DICE_ACTIONS.indexOf(actionId) !== -1 && !kickoffReceiver &&
            (Boolean(activeAction) || attackerDice !== null || defenderDice !== null);
        var isDuel = players.length === 2;
        // cada tarjeta lleva el dado y la energía de su rol (atacante o defensor), esté del lado que esté
        var rolls = players.map(function(item) {
            var role = item.role === "Defender" ? "defender" : "attacker";
            var dice = role === "attacker" ? attackerDice : defenderDice;
            var base = usesAbilityInRoll ? baseAbility(item.player, role, dice) : null;
            var hasDice = Number.isFinite(dice);
            return {
                base: base === null || !Number.isFinite(Number(base)) ? null : Number(base),
                dice: hasDice ? Number(dice) : null,
                total: hasDice ? (usesAbilityInRoll && base !== null ? Number(base) + Number(dice) : Number(dice)) : null
            };
        });
        // con los dos dados tirados se ve quién gana (la intercepción se define por par / impar, no por total)
        var outcome = null;
        if (isDuel && actionId !== "intercept" && rolls[0].total !== null && rolls[1].total !== null) {
            outcome = rolls[0].total === rolls[1].total ? "tie" : (rolls[0].total > rolls[1].total ? 0 : 1);
        }

        var playerRow = document.createElement("div");
        playerRow.className = "visualizer-player-row" + (isDuel ? " is-duel" : "");

        players.forEach(function(item, index) {
            var playerCard = document.createElement("div");
            playerCard.className = "visualizer-player" + (isDuel && index === 1 ? " is-mirrored" : "");
            if (outcome !== null && outcome !== "tie") {
                playerCard.classList.add(outcome === index ? "is-winner" : "is-loser");
            }
            var playerTeam = getTeamForPlayer(item.player);
            if (playerTeam) {
                var playerKit = getSelectedKit(playerTeam);
                playerCard.style.setProperty("--home-kit-background", playerKit[0]);
                playerCard.style.setProperty("--home-kit-foreground", playerKit[1]);
            }
            var playerName = document.createElement("span");
            playerName.className = "visualizer-player-name";
            playerName.textContent = item.player && item.player.name ? item.player.name : playerKey(item.player);
            var position = document.createElement("span");
            position.className = "visualizer-player-position";
            var shownAbility = playerAbility(item.player);
            if (activeAction && !activeAction.resultResolved && activeAction.attacker === item.player && activeAction.attackerBaseEnergy !== undefined) {
                shownAbility = Number(activeAction.attackerBaseEnergy);
            } else if (activeAction && !activeAction.resultResolved && activeAction.defender === item.player && activeAction.defenderBaseEnergy !== undefined) {
                shownAbility = Number(activeAction.defenderBaseEnergy);
            }
            position.textContent = getPositionLabel(item.player && item.player.position) + " " +
                (shownAbility === null ? "—" : shownAbility) +
                (item.player && isInjured(item.player) ? " · injured"
                    : item.player && playerTeam && isOutOfPosition(playerTeam, item.player, playerTeam.lineup.indexOf(item.player))
                        ? " · out of position" : "");
            // en los duelos, una etiqueta chica dice quién ataca y quién defiende (cambian de lado)
            if (isDuel) {
                var roleTag = document.createElement("span");
                roleTag.className = "visualizer-player-tag";
                roleTag.textContent = item.role === "Defender" ? "DEF" : "ATT";
                roleTag.title = item.role === "Defender" ? "Defender" : "Attacker";
                playerCard.appendChild(roleTag);
            }
            playerCard.appendChild(playerName);
            playerCard.appendChild(position);

            if (showsRoll) {
                // barra verde: la energía (verde apagado) y el dado (verde pleno), sobre una pista oscura
                var roll = rolls[index];
                var scale = usesAbilityInRoll ? 16 : 6;
                var rollRow = document.createElement("div");
                rollRow.className = "visualizer-roll";
                var bar = document.createElement("div");
                bar.className = "visualizer-roll-bar";
                if (roll.base !== null) {
                    var energyPart = document.createElement("span");
                    energyPart.className = "visualizer-roll-energy";
                    energyPart.style.width = Math.max(0, Math.min(100, roll.base / scale * 100)) + "%";
                    bar.appendChild(energyPart);
                }
                if (roll.dice !== null) {
                    var dicePart = document.createElement("span");
                    dicePart.className = "visualizer-roll-die";
                    dicePart.style.width = Math.max(0, Math.min(100, roll.dice / scale * 100)) + "%";
                    bar.appendChild(dicePart);
                }
                var total = document.createElement("strong");
                total.className = "visualizer-roll-total";
                total.textContent = roll.total !== null ? String(roll.total) : (roll.base !== null ? String(roll.base) : "—");
                rollRow.appendChild(bar);
                rollRow.appendChild(total);
                playerCard.appendChild(rollRow);

                var breakdown = document.createElement("span");
                breakdown.className = "visualizer-roll-breakdown";
                breakdown.textContent = roll.base !== null
                    ? "energy " + roll.base + " + die " + (roll.dice !== null ? roll.dice : "?")
                    : "die " + (roll.dice !== null ? roll.dice : "?");
                playerCard.appendChild(breakdown);
            } else if (!isDuel && ballState.status === "controlled" && ballState.holder === item.player) {
                var status = document.createElement("span");
                status.className = "visualizer-player-status";
                status.textContent = "Has the ball · choose an action";
                playerCard.appendChild(status);
            }
            playerRow.appendChild(playerCard);

            if (isDuel && index === 0) {
                var versus = document.createElement("span");
                versus.className = "visualizer-versus";
                versus.textContent = "vs";
                playerRow.appendChild(versus);
            }
        });
        layout.appendChild(playerRow);
    }

    var actionRow = document.createElement("div");
    actionRow.className = "visualizer-action";
    var actionName = document.createElement("span");
    actionName.className = "visualizer-action-name";
    var displayedActionId = visualizerActionId ||
        (activeAction && (activeAction.computerActionId || activeAction.type));
    var actionLabel = actionId === "shootout_penalty"
        ? "Penalty shootout"
        : actionId && optionCatalog[actionId] ? optionCatalog[actionId].label : "Choose an action";
    var displayedActionLabel = displayedActionId === "shootout_penalty"
        ? "Penalty shootout"
        : displayedActionId && optionCatalog[displayedActionId] ? optionCatalog[displayedActionId].label : "";
    // simple: mientras COM piensa, "Thinking..."; después, solo el nombre de la acción elegida
    actionName.textContent = matchController.getComputerStatus()
        ? (displayedActionLabel || "Thinking...")
        : actionLabel;
    actionRow.appendChild(actionName);

    if (visualizerResultText) {
        actionName.textContent += " > ";
        var result = document.createElement("span");
        result.className = "visualizer-result";
        result.textContent = visualizerResultText;
        actionRow.appendChild(result);
    }

    layout.appendChild(actionRow);

    var stakesText = getActionStakes(activeAction);
    if (stakesText) {
        var stakes = document.createElement("div");
        // oculto por ahora: los valores ya se ven en la cancha
        stakes.className = "visualizer-stakes hidden";
        stakes.textContent = stakesText;
        layout.appendChild(stakes);
    }
    visualizer.appendChild(layout);
}

function highlightTurnColumn(turnTeam) {
    if (!field) {
        return;
    }
    field.classList.toggle("has-turn", Boolean(turnTeam));
    field.querySelectorAll(".team-column").forEach(function(column) {
        column.classList.toggle("is-turn", Boolean(turnTeam) && column.dataset.teamId === turnTeam.id);
    });
}

// qué pasa con cada resultado, antes de tirar los dados
function getActionStakes(action) {
    if (!action || action.resultResolved) {
        return "";
    }
    var attackerTeam = action.attacker ? getTeamForPlayer(action.attacker) : null;
    var rivalTeam = attackerTeam ? getOpposingTeam(attackerTeam) : null;
    var rivalName = rivalTeam ? rivalTeam.name : "the rival";
    var formation = attackerTeam ? getTeamFormation(attackerTeam).split("-").map(Number) : [0, 0, 0];
    switch (action.type) {
        case "dribble":
        case "forward":
            return "Win: beats his marker and keeps going · Lose: ball to " + rivalName + " · Tie: foul";
        case "intercept":
            return "Even die: the defender steals it · Odd die: the receiver keeps it";
        case "shot":
            return "Win: goal · Lose: saved · Tie: corner";
        case "dribble_gk":
            return "Win by 2+: goal · Win by 1: wide · Tie: penalty and red card · Lose: saved";
        case "cabezazo":
            return "Win: keeps it and can shoot · Lose: ball to " + rivalName + " · Tie: foul";
        case "cross":
            return "Attacker wins: goal · Tie: attacking foul · Defender wins: ball back";
        case "corner_kick":
            return "+3: goal · +2: another corner · +1: wide · Tie: penalty · Lose: ball to " + rivalName;
        case "penalty_kick":
            return "3 to 6: goal · 2: saved · 1: corner";
        case "free_kick":
            return action.freeKickFromDefenseLine
                ? "Long ball: lands on a teammate for a header"
                : "5 or 6: goal · 4: corner · 1 to 3: saved";
        case "goal_kick":
            return "1 to " + formation[1] + ": lands on a midfielder for a header · more: ball to " + rivalName;
        case "kickup":
            return "Lands on a teammate further ahead for a header";
        default:
            return "";
    }
}


var biasInputControl = document.getElementById("bias-input");
if (biasInputControl) {
    biasInputControl.addEventListener("input", function() {
        if (activeAction && (activeAction.type === "dribble" || activeAction.type === "shot" || activeAction.type === "dribble_gk")) {
            activeAction.bias = Number(biasInputControl.value) || 0;
            visualizerResultText = null;
            renderVisualizer([]);
        }
    });
}

// si el panel de Stats está abierto, se vuelve a dibujar con los números al día.
// Solo el panel de Stats (.stats-group): el resumen del entretiempo también tiene una tabla de stats y
// no hay que reemplazarlo (eso abría unas stats de más, sin vestuarios, al llegar al 45')
function refreshStatsPanelIfOpen() {
    if (document.querySelector("#choice-list .stats-group .stats-board")) {
        renderChronicle();
    }
}

function showFunctionResult(name, value) {
    setTimeout(refreshStatsPanelIfOpen, 0);
    var incidentActions = ["dribble", "dribble_gk", "shot", "cabezazo", "cross", "corner_kick"];
    if (incidentActions.indexOf(name) !== -1 && !visualizerSnackbarVisible) {
        var notices = pendingCardIncidents.map(function(card) {
            if (card.type === "j") {
                return {
                    label: "INJURY · " + card.team.name,
                    detail: card.player,
                    team: card.team,
                    type: "injury"
                };
            }
            if (card.type === "k") {
                return {
                    label: "IN GOAL · " + card.team.name,
                    detail: card.player,
                    team: card.team,
                    type: "substitution"
                };
            }
            if (card.type === "s") {
                return {
                    label: "SUBSTITUTION · " + card.team.name,
                    detail: card.player,
                    team: card.team,
                    type: "substitution"
                };
            }
            return {
                label: card.type === "r" ? "RED CARD" : "YELLOW CARD",
                detail: card.player + " · " + card.team.name,
                team: card.team,
                type: card.type
            };
        });
        pendingCardIncidents = [];

        if (snackbarMessage.indexOf("PENALTY") !== -1 ||
            snackbarMessage.indexOf("FREE KICK") !== -1 ||
            snackbarMessage.indexOf("DEFENSIVE FOUL") !== -1) {
            var awardedTeam = getTeamForPlayer(recieverPlayer);
            notices.push({
                label: snackbarMessage.indexOf("PENALTY") !== -1 ? "PENALTY" : "FREE KICK",
                detail: awardedTeam ? awardedTeam.name : "",
                team: awardedTeam,
                type: "set-piece"
            });
            snackbarMessage = "";
        }

        if (notices.length) {
            showMatchIncident(notices, function() {
                renderVisualizer([{ name: name, value: value }]);
                var nextPlayer = recieverPlayer || currentSelection.attacker || defaultAttacker;
                if (recieverPlayer) {
                    setActiveAttacker(recieverPlayer);
                    setActiveDefender(null);
                }
                options(nextPlayer);
            });
            return;
        }
    }

    if (name === "getBooked" && pendingCardIncidents.length) {
        return;
    }

    renderVisualizer([
        { name: name, value: value }
    ]);
}

function load(timeValue, localScore, awayScore) {
    gameTime = Number(timeValue) || 0;
    teamGoals[homeTeam.id] = Number(localScore) || 0;
    teamGoals[awayTeam.id] = Number(awayScore) || 0;
    if (gameTime >= 120 && teamGoals[homeTeam.id] === teamGoals[awayTeam.id] &&
        !matchController.getAllowTie()) {
        gameTime = 120;
    }
    matchStartPending = gameTime === 0;
    secondHalfStarted = gameTime > 45;
    extraTimeStarted = gameTime > 90;
    extraTimeSecondHalfStarted = gameTime > 105;
    shootoutState = null;
    hideShootoutBoard();
    halftimePending = gameTime === 45 || gameTime === 90 ||
        gameTime === 105 ||
        (gameTime === 120 && teamGoals[homeTeam.id] === teamGoals[awayTeam.id] &&
            !matchController.getAllowTie());
    matchController.setMatchFinished(gameTime >= 90 && (
        matchController.getAllowTie() || teamGoals[homeTeam.id] !== teamGoals[awayTeam.id]
    ));

    if (matchController.isMatchFinished()) {
        finishMatch();
    }

    if (clockElement) {
        if (matchController.isMatchFinished()) {
            clockElement.textContent = "end of the match";
        } else if (halftimePending) {
            clockElement.textContent = "entretiempo";
        } else {
            clockElement.textContent = gameTime + "'";
        }
    }

    updateScoreboard();
    var result = {
        time: gameTime,
        local: teamGoals[homeTeam.id],
        away: teamGoals[awayTeam.id]
    };
    showFunctionResult("load", result);
    if (matchStartPending || halftimePending) {
        options(currentSelection.attacker || defaultAttacker);
    }
    return result;
}

function time() {
    if (matchController.isMatchFinished()) {
        return "end of the match";
    }

    if (matchStartPending) {
        options(currentSelection.attacker || defaultAttacker);
        return "press Start the match";
    }

    if (halftimePending) {
        options(currentSelection.attacker || defaultAttacker);
        return "entretiempo";
    }

    var displayTime = advanceMatchClock(3);

    if (clockElement) {
        clockElement.textContent = displayTime;
    }

    showFunctionResult("time", displayTime);
    if (halftimePending || isPeriodOver()) {
        options(currentSelection.attacker || defaultAttacker);
    }
    return displayTime;
}

if (clockElement) {
    clockElement.addEventListener("dblclick", function() {
        var value = time();
        showFunctionResult("clock", value);
    });
}

function createTeamColumn(team, values) {
    var column = document.createElement("div");
    column.className = "team-column";
    column.dataset.teamId = team.id;
    var kitColors = getSelectedKit(team);
    column.style.setProperty("--home-kit-background", kitColors[0]);
    column.style.setProperty("--home-kit-foreground", kitColors[1]);
    var label = document.createElement("strong");
    label.className = "team-column-title";
    label.textContent = team.name;
    var list = document.createElement("ul");
    list.className = "team-column-list";

    values.forEach(function(value) {
        var item = document.createElement("li");
        item.className = "team-cell";

        if (value === "X") {
            item.classList.add("team-cell-unpaired");
            item.textContent = "X";
            item.title = "unpaired goalkeeper";
            item.addEventListener("click", function() {
                clearActiveAttacker();
                renderVisualizer([
                    { name: "Active player", value: "none selected" }
                ]);
            });
            list.appendChild(item);
            return;
        }

        item.textContent = value.name;
        item.dataset.player = playerKey(value);
        item.playerRef = value;
        item.classList.add("player-slot");
        var formationRole = getFormationRole(team, team.lineup.indexOf(value));
        item.classList.add("team-cell-" + formationRole);
        item.title = formationRole === "goalkeeper" ? "Goalkeeper" :
            formationRole === "defender" ? "Defense" :
                formationRole === "midfielder" ? "Midfield" : "Attack";
        if (formationRole === "midfielder") {
            item.classList.add("team-cell-midfielder");
        } else if (formationRole === "goalkeeper") {
            item.classList.add("team-cell-goalkeeper");
        }
        var sentOff = isSentOff(value);
        if (sentOff) {
            item.classList.add("sent-off");
            item.title = "Sent off";
        } else if (isInjured(value)) {
            item.classList.add("injured");
            item.title = "Injured";
        }
        item.addEventListener("click", function(event) {
            if (sentOff) {
                return;
            }

            var activePossessionPlayer = currentSelection.attacker || attacker;
            if (bypassedDribbleOwner === activePossessionPlayer &&
                getTeamForPlayer(value) !== getTeamForPlayer(activePossessionPlayer) &&
                !isAllowedDribbleDefender(activePossessionPlayer, value)) {
                renderVisualizer([
                    { name: "Action", value: "dribble" },
                    { name: "Status", value: "pick the only available opponent further ahead" }
                ]);
                return;
            }

            visualizerActionId = null;
            visualizerResultText = null;
            var selection = setCurrentSelection(value);
            updateDribbleTargetHighlights(selection.attacker);
            var selectedPassReceiver = matchController.selectPlayer(
                value,
                selection.attacker,
                playerKey(value)
            );
            if (selectedPassReceiver) {
                beginPassDefense(value);
                return;
            }
            renderVisualizer([
                { name: "Attacker", value: normalizeSelectionValue(selection.attacker) },
                { name: "Defender", value: normalizeSelectionValue(selection.defender) }
            ]);
        });

        list.appendChild(item);
    });

    column.appendChild(label);
    column.appendChild(list);
    return column;
}

function renderTeamColumns() {
    field.innerHTML = "";
    rebuildPitchPositions();
    refreshBallPosition();
    teams.forEach(function(team, index) {
        var lineup = team.lineup.slice();
        if (index === 0) {
            lineup.push("X");
        } else {
            lineup.reverse();
            lineup.unshift("X");
        }
        field.appendChild(createTeamColumn(team, lineup));
    });
    updateBallMarkers();
    updateDribbleTargetHighlights(currentSelection.attacker || attacker);
}

function getMinute() {
    return gameTime;
}

function isYellowCarded(playerRef) {
    var player = getPlayerFromRef(playerRef);
    var team = player ? getTeamForPlayer(player) : null;
    if (!player || !team) {
        return false;
    }

    var key = playerKey(player);
    var playerCards = chronicle.filter(function(entry) {
        return entry.player === key && entry.team === team.name &&
            (entry.type === "y" || entry.type === "r");
    });
    return playerCards.some(function(entry) {
        return entry.type === "y";
    }) && !playerCards.some(function(entry) {
        return entry.type === "r";
    });
}

function getBooked(player) {
    var bookedPlayer = typeof player === "string" ? getPlayerFromRef(player) : player;
    var bookedTeam = bookedPlayer ? getTeamForPlayer(bookedPlayer) : null;
    var previousChronicleLength = chronicle.length;
    var result;

    if (bookedPlayer && bookedTeam) {
        var bookedKey = playerKey(bookedPlayer);

        // eventos previos de este jugador (se compara también el equipo, por si hay nombres repetidos)
        var previousCards = chronicle.filter(function(entry) {
            return entry.player === bookedKey && entry.team === bookedTeam.name &&
                (entry.type === "y" || entry.type === "r");
        });
        var alreadySentOff = previousCards.some(function(entry) {
            return entry.type === "r";
        });
        var alreadyBooked = previousCards.some(function(entry) {
            return entry.type === "y";
        });

        if (alreadySentOff) {
            result = bookedKey + " (" + bookedTeam.name + ") ya fue expulsado";
        } else if (alreadyBooked) {
            // segunda amarilla: se convierte en roja
            result = "Second yellow: red card for " + bookedKey + " (" + bookedTeam.name + ")";

            // chronicle: minuto, "r" (red), equipo, jugador expulsado
            chronicle.push({
                minute: getMinute(),
                type: "r",
                team: bookedTeam.name,
                player: bookedKey
            });
            renderTeamColumns();
        } else {
            result = "Yellow card for " + bookedKey + " (" + bookedTeam.name + ")";

            // chronicle: minuto, "y" (yellow), equipo, jugador amonestado
            chronicle.push({
                minute: getMinute(),
                type: "y",
                team: bookedTeam.name,
                player: bookedKey
            });
        }
    } else {
        result = "Couldn't find the booked player";
    }

    var newCard = chronicle.length > previousChronicleLength
        ? chronicle[chronicle.length - 1]
        : null;
    if (newCard && (newCard.type === "y" || newCard.type === "r")) {
        pendingCardIncidents.push({
            type: newCard.type,
            player: newCard.player,
            team: bookedTeam
        });
        if (newCard.type === "r") {
            var redCardChange = executeComputerRedCardSubstitution(bookedTeam, bookedPlayer);
            if (redCardChange) {
                pendingCardIncidents.push({
                    type: "s",
                    player: "On: " + redCardChange.incomingPlayer.name + " · off: " + redCardChange.outgoingPlayer.name,
                    team: bookedTeam
                });
            } else if (bookedTeam.lineup[0] === bookedPlayer) {
                var makeshiftKeeper = moveLastForwardToGoal(bookedTeam, bookedPlayer);
                if (makeshiftKeeper) {
                    pendingCardIncidents.push({
                        type: "k",
                        player: makeshiftKeeper.player.name + " goes in goal (energy " + MAKESHIFT_KEEPER_ENERGY + ")",
                        team: bookedTeam
                    });
                }
            }
        }
    }

    showFunctionResult("getBooked", result);
    return result;
}

function isSentOff(playerRef) {
    var player = getPlayerFromRef(playerRef);
    var team = player ? getTeamForPlayer(player) : null;
    if (!player || !team) {
        return false;
    }

    var key = playerKey(player);
    return chronicle.some(function(entry) {
        return entry.type === "r" && entry.player === key && entry.team === team.name;
    });
}

function isInjured(playerRef) {
    var player = getPlayerFromRef(playerRef);
    var team = player ? getTeamForPlayer(player) : null;
    if (!player || !team) {
        return false;
    }

    var key = playerKey(player);
    return chronicle.some(function(entry) {
        return entry.type === "k" && entry.player === key && entry.team === team.name;
    });
}

function getInjured(player) {
    var injuredPlayer = typeof player === "string" ? getPlayerFromRef(player) : player;
    var injuredTeam = injuredPlayer ? getTeamForPlayer(injuredPlayer) : null;
    var result;

    if (injuredPlayer && injuredTeam) {
        var injuredKey = playerKey(injuredPlayer);

        // eventos previos de este jugador (se compara también el equipo, por si hay nombres repetidos)
        var previousFouls = chronicle.filter(function(entry) {
            return entry.player === injuredKey && entry.team === injuredTeam.name &&
                (entry.type === "i" || entry.type === "k");
        });
        var alreadyInjured = previousFouls.some(function(entry) {
            return entry.type === "k";
        });
        var alreadyFouled = previousFouls.some(function(entry) {
            return entry.type === "i";
        });

        if (alreadyInjured) {
            result = injuredKey + " (" + injuredTeam.name + ") was already injured";
        } else if (alreadyFouled) {
            // segunda falta recibida: queda lesionado y juega con energía 4
            result = "Second foul: " + injuredKey + " (" + injuredTeam.name + ") is injured";

            // chronicle: minuto, "k" (lesionado), equipo, jugador lesionado
            chronicle.push({
                minute: getMinute(),
                type: "k",
                team: injuredTeam.name,
                player: injuredKey
            });
            syncPositionEnergy(injuredTeam);
            pendingCardIncidents.push({
                type: "j",
                player: (injuredPlayer.name || injuredKey) + " plays on with energy " + INJURED_ENERGY,
                team: injuredTeam
            });
            var injuryChange = executeComputerInjurySubstitution(injuredTeam, injuredPlayer);
            if (injuryChange) {
                // sale del campo: el aviso de lesión ya no dice que sigue jugando
                pendingCardIncidents[pendingCardIncidents.length - 1].player = (injuredPlayer.name || injuredKey) + " is injured";
                pendingCardIncidents.push({
                    type: "s",
                    player: "On: " + injuryChange.incomingPlayer.name + " · off: " + injuryChange.outgoingPlayer.name,
                    team: injuredTeam
                });
            }
            renderTeamColumns();
        } else {
            result = injuredKey + " (" + injuredTeam.name + ") was fouled";

            // chronicle: minuto, "i" (falta recibida), equipo, jugador que recibió la falta
            chronicle.push({
                minute: getMinute(),
                type: "i",
                team: injuredTeam.name,
                player: injuredKey
            });
        }
    } else {
        result = "Couldn't find the fouled player";
    }

    console.log(chronicle);

    showFunctionResult("getInjured", result);
    return result;
}

// tabla de estadísticas al estilo de los joysticks: local | etiqueta | visitante
// resumen del entretiempo: marcador, stats, vestuarios de los equipos humanos y arrancar el segundo tiempo
function renderHalftimeSummary(startButton) {
    return createPeriodSummary("Half time", "Half time · 45'", startButton);
}

// resumen del final: igual al del entretiempo, con la crónica y el botón de vuelta
function renderFullTimeSummary() {
    var decision = chronicle.find(function(entry) {
        return entry.type === "shootout_decision";
    });
    var returnButton = document.createElement("button");
    returnButton.type = "button";
    returnButton.className = "choice-btn is-action";
    returnButton.textContent = cupReturnButton.textContent;
    returnButton.addEventListener("click", function() {
        cupReturnButton.click();
    });
    var summary = createPeriodSummary(
        "Full time",
        "Full time · " + gameTime + "'" + (decision ? " · " + decision.team + " won on penalties" : ""),
        returnButton
    );
    var logButton = document.createElement("button");
    logButton.type = "button";
    logButton.className = "choice-btn";
    logButton.textContent = "Match log";
    logButton.addEventListener("click", renderChronicle);
    summary.appendChild(logButton);

    choiceList.innerHTML = "";
    choiceList.appendChild(summary);
    setChoiceListVisible(true);
    setDicePanelVisible(false);
}

function createPeriodSummary(label, eyebrowText, startButton) {
    var summary = document.createElement("section");
    summary.className = "halftime-summary";
    summary.setAttribute("aria-label", label);

    var eyebrow = document.createElement("span");
    eyebrow.className = "halftime-eyebrow";
    eyebrow.textContent = eyebrowText;
    summary.appendChild(eyebrow);

    var score = document.createElement("div");
    score.className = "halftime-score";
    var homeName = document.createElement("span");
    homeName.textContent = homeTeam.name;
    var goals = document.createElement("strong");
    goals.textContent = (teamGoals[homeTeam.id] || 0) + " - " + (teamGoals[awayTeam.id] || 0);
    var awayName = document.createElement("span");
    awayName.textContent = awayTeam.name;
    score.appendChild(homeName);
    score.appendChild(goals);
    score.appendChild(awayName);
    summary.appendChild(score);

    var stats = renderMatchStatsBoard();
    stats.classList.add("halftime-stats");
    summary.appendChild(stats);

    var lockers = document.createElement("div");
    lockers.className = "halftime-lockers";
    [
        { team: homeTeam, button: lockerHomeButton, controller: selectedTeamIds[1] },
        { team: awayTeam, button: lockerAwayButton, controller: selectedTeamIds[1] }
    ].forEach(function(entry) {
        // la computadora hace sus cambios sola: su vestuario no aparece
        if (matchController.isMatchFinished() || !entry.button || matchController.isComputerTeam(entry.team.id, entry.controller)) {
            return;
        }
        var locker = document.createElement("button");
        locker.type = "button";
        locker.className = "choice-btn halftime-locker";
        locker.textContent = "Locker · " + entry.team.name;
        locker.style.borderLeftColor = getSelectedKit(entry.team)[0];
        locker.addEventListener("click", function() {
            entry.button.click();
        });
        lockers.appendChild(locker);
    });
    if (lockers.childNodes.length) {
        summary.appendChild(lockers);
    }

    startButton.classList.add("halftime-start");
    summary.appendChild(startButton);
    return summary;
}

function renderMatchStatsBoard() {
    var board = document.createElement("div");
    board.className = "stats-board";
    board.setAttribute("role", "table");
    board.setAttribute("aria-label", "Match stats");

    function addCell(text, className, role) {
        var cell = document.createElement("span");
        cell.className = className;
        cell.setAttribute("role", role);
        cell.textContent = text;
        board.appendChild(cell);
        return cell;
    }

    // resultado del partido, discreto, arriba de la tabla
    var score = document.createElement("p");
    score.className = "stats-score";
    score.textContent = homeTeam.name + " " + teamGoals[homeTeam.id] + " – " + teamGoals[awayTeam.id] + " " + awayTeam.name;
    score.style.gridColumn = "1 / -1";
    board.appendChild(score);

    // encabezados con una franja del color de cada equipo
    addCell(homeTeam.name, "stats-head", "columnheader").style.setProperty("--team-kit", getSelectedKit(homeTeam)[0]);
    addCell("", "stats-head", "columnheader");
    addCell(awayTeam.name, "stats-head", "columnheader").style.setProperty("--team-kit", getSelectedKit(awayTeam)[0]);

    matchStatTypes.forEach(function(stat) {
        var homeValue = getMatchStat(stat.id, homeTeam);
        var awayValue = getMatchStat(stat.id, awayTeam);
        addCell(homeValue, "stats-value" + (homeValue > awayValue ? " is-leading" : ""), "cell");
        addCell(stat.label, "stats-label", "rowheader");
        addCell(awayValue, "stats-value" + (awayValue > homeValue ? " is-leading" : ""), "cell");
    });

    return board;
}

// la crónica muestra lo que pasa en el partido; los cambios y las faltas recibidas quedan registrados
// (el juego los usa para contar cambios y lesiones) pero no se listan. Las lesiones sí.
var HIDDEN_MATCH_LOG_TYPES = ["s", "i"];

function getMatchLogEntries() {
    var entries = typeof chronicle !== "undefined" && Array.isArray(chronicle) ? chronicle : [];
    return entries.filter(function(entry) {
        return HIDDEN_MATCH_LOG_TYPES.indexOf(entry.type) === -1;
    });
}

function getMatchLogPlayerName(entry) {
    if (!entry.player) {
        return "";
    }
    var player = typeof getPlayerFromRef === "function" ? getPlayerFromRef(entry.player) : null;
    return player && player.name ? player.name : entry.player;
}

function renderChronicle() {
    var list = document.getElementById("choice-list");
    var entries = getMatchLogEntries();
    var typeLabels = {
        g: "Goal", y: "Yellow card", i: "Foul suffered", r: "Red card", k: "Injured", s: "Substitution",
        shootout_goal: "Penalty scored", shootout_miss: "Penalty missed", shootout_decision: "Won on penalties"
    };

    list.innerHTML = "";
    setChoiceListVisible(true);
    setDicePanelVisible(false);

    var status = document.createElement("p");
    status.className = "substitution-status";
    status.textContent = entries.length
        ? "Match events: " + entries.length
        : "No events in the log yet.";
    list.appendChild(status);

    var statsSection = document.createElement("section");
    statsSection.className = "substitution-group stats-group";
    statsSection.style.gridColumn = "1 / -1";
    var statsHeading = document.createElement("h3");
    statsHeading.textContent = "Stats";
    statsSection.appendChild(statsHeading);
    statsSection.appendChild(renderMatchStatsBoard());
    list.appendChild(statsSection);

    var section = document.createElement("section");
    section.className = "substitution-group";
    section.style.gridColumn = "1 / -1";
    var heading = document.createElement("h3");
    heading.textContent = "Match log";
    section.appendChild(heading);

    if (matchController.isMatchFinished()) {
        var copyButton = document.createElement("button");
        copyButton.type = "button";
        copyButton.className = "options-reset-button";
        copyButton.textContent = "Copy match sheet";
        var copyStatus = document.createElement("span");
        copyStatus.className = "substitution-status";
        copyStatus.setAttribute("aria-live", "polite");
        copyButton.addEventListener("click", function() {
            copyMatchSheet(copyStatus);
        });
        section.appendChild(copyButton);
        section.appendChild(copyStatus);
    }

    // una fila por evento: minuto, qué pasó y quién, con una franja del color del equipo
    var log = document.createElement("ol");
    log.className = "match-log";
    entries.forEach(function(entry) {
        var team = teams.find(function(candidate) {
            return candidate.name === entry.team;
        });
        var row = document.createElement("li");
        row.className = "match-log-row" + (entry.type === "g" || entry.type === "shootout_decision" ? " is-highlight" : "");
        if (team) {
            row.style.setProperty("--team-kit", getSelectedKit(team)[0]);
        }
        var minute = document.createElement("span");
        minute.className = "match-log-minute";
        minute.textContent = entry.minute + "'";
        var eventLabel = document.createElement("span");
        eventLabel.className = "match-log-event";
        eventLabel.textContent = typeLabels[entry.type] || entry.type;
        var detail = document.createElement("span");
        detail.className = "match-log-detail";
        var playerName = getMatchLogPlayerName(entry);
        detail.textContent = playerName ? playerName + " · " + entry.team : entry.team;
        row.appendChild(minute);
        row.appendChild(eventLabel);
        row.appendChild(detail);
        log.appendChild(row);
    });
    if (entries.length) {
        section.appendChild(log);
    }

    list.appendChild(section);
}

function createMatchSheetText() {
    var typeLabels = {
        g: "Goal", y: "Yellow card", i: "Foul suffered", r: "Red card", k: "Injured", s: "Substitution",
        shootout_goal: "Penalty scored", shootout_miss: "Penalty missed", shootout_decision: "Won on penalties"
    };
    var lines = [
        "MATCH SHEET",
        "Result: " + homeTeam.name + " " + teamGoals[homeTeam.id] +
            " - " + teamGoals[awayTeam.id] + " " + awayTeam.name,
        "",
        "STATS (" + homeTeam.name + " - " + awayTeam.name + ")"
    ];
    matchStatTypes.forEach(function(stat) {
        lines.push(stat.label + ": " + getMatchStat(stat.id, homeTeam) + " - " + getMatchStat(stat.id, awayTeam));
    });
    lines.push("", "MATCH LOG");

    var logEntries = getMatchLogEntries();
    if (!logEntries.length) {
        lines.push("No events recorded.");
    } else {
        logEntries.forEach(function(entry) {
            var playerName = getMatchLogPlayerName(entry);
            lines.push(entry.minute + "' - " +
                (typeLabels[entry.type] || entry.type) + " - " +
                entry.team +
                (playerName ? " - " + playerName : ""));
        });
    }

    return lines.join("\n");
}

// copia un texto al portapapeles; onResult(true/false)
function copyTextToClipboard(text, onResult) {
    var clipboard = window.navigator && window.navigator.clipboard;
    if (clipboard && clipboard.writeText) {
        clipboard.writeText(text).then(function() {
            onResult(true);
        }, function() {
            onResult(copyTextWithTextArea(text));
        });
        return;
    }
    onResult(copyTextWithTextArea(text));
}

function copyTextWithTextArea(text) {
    var textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.setAttribute("readonly", "");
    textArea.style.position = "fixed";
    textArea.style.left = "-9999px";
    document.body.appendChild(textArea);
    textArea.select();
    var copied = false;
    try {
        copied = document.execCommand("copy");
    } catch (error) {
        copied = false;
    } finally {
        document.body.removeChild(textArea);
    }
    return copied;
}

function copyMatchSheet(statusElement) {
    var text = createMatchSheetText();
    var clipboard = window.navigator && window.navigator.clipboard;

    if (clipboard && clipboard.writeText) {
        clipboard.writeText(text).then(function() {
            statusElement.textContent = "Match sheet copied.";
        }, function() {
            statusElement.textContent = "Couldn't copy. Check the clipboard permissions.";
        });
        return;
    }

    var textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.setAttribute("readonly", "");
    textArea.style.position = "fixed";
    textArea.style.left = "-9999px";
    document.body.appendChild(textArea);
    textArea.select();

    var copied = false;
    try {
        copied = document.execCommand("copy");
    } catch (error) {
        console.error("The match sheet couldn't be copied.", error);
    } finally {
        document.body.removeChild(textArea);
    }
    statusElement.textContent = copied
        ? "Match sheet copied."
        : "Couldn't copy. Check the clipboard permissions.";
}

if (chronicleButton) {
    chronicleButton.addEventListener("click", function() {
        // Stats se puede abrir siempre; con una jugada en curso los dados quedan como estaban
        if (!activeAction) {
            resetDiceButtons();
        }
        matchSubstitutionTeam = null;
        pendingMatchSubstitution = null;
        renderChronicle();
    });
}

function goal(teamName) {
    var normalizedTeamName = String(teamName || "").trim().toLowerCase();
    var scoringTeam = teams.find(function(team) {
        return team.id.toLowerCase() === normalizedTeamName ||
            team.name.trim().toLowerCase() === normalizedTeamName;
    }) || getTeamForPlayer(teamName);
    var result;

    if (scoringTeam) {
        teamGoals[scoringTeam.id] += 1;
        result = "Goal by " + scoringTeam.name;
        var kickoffTeam = getOpposingTeam(scoringTeam);
        kickoffReceiver = kickoffTeam ? getFirstMidfielder(kickoffTeam) : null;
        if (kickoffReceiver) {
            setAvailableSetPiece(null);
            freeKickFromDefenseLine = false;
            attackerWonDuel = false;
            foulActionRestriction = null;
            forcedOption = "pass";
            syncBallControl();
            recieverPlayer = kickoffReceiver;
            setActiveAttacker(kickoffReceiver);
            setActiveDefender(null);
        }

        // si llegó un jugador, es el autor del gol; si llegó el nombre de un equipo, no hay autor
        var scorer = typeof teamName === "string" ? getPlayerFromRef(teamName) : teamName;

        // chronicle: minuto, "g" (goal), equipo, autor del gol; cada gol se agrega al final de la lista
        chronicle.push({
            minute: getMinute(),
            type: "g",
            team: scoringTeam.name,
            player: scorer ? playerKey(scorer) : null
        });
        // el cambio de la Computadora que recibió el gol se decide al cerrar el aviso del gol,
        // antes del saque (ver showGoalSnackbar)
        showGoalSnackbar(scoringTeam, scorer, kickoffTeam);
    } else {
        result = "Couldn't find the scorer's team";
    }

    console.log(chronicle);

    updateScoreboard();
    showFunctionResult("goal", result);
    return result;
}

updateScoreboard();

function duel(player, providedDefender) {
    var activePlayer = player || currentSelection.attacker || attacker;
    var selectedDefender = currentSelection.defender !== activePlayer
        ? currentSelection.defender
        : defender !== activePlayer ? defender : null;
    var opponent = providedDefender || selectedDefender || null;

    if (!opponent && activePlayer) {
        if (typeof playerPairs !== "undefined" &&
            playerPairs &&
            typeof playerPairs.has === "function" &&
            playerPairs.has(activePlayer)) {
            opponent = playerPairs.get(activePlayer);
        } else {
            var team = getTeamForPlayer(activePlayer);
            var playerIndex = team ? team.lineup.indexOf(activePlayer) : -1;

            if (team === null || playerIndex === -1 || playerIndex === 0) {
                return null;
            }

            var otherTeam = getOpposingTeam(team);
            var otherLineup = otherTeam.lineup || [];
            var opponentIndex = otherLineup.length - playerIndex;

            if (opponentIndex < 0 || opponentIndex >= otherLineup.length) {
                return null;
            }

            opponent = otherLineup[opponentIndex];
        }
    }

    if (!activePlayer || !opponent) {
        return null;
    }

    var result = {
        attacker: activePlayer,
        defender: opponent,
        summary: playerKey(activePlayer) + ": " + (activePlayer.energy || 0) + " - " + playerKey(opponent) + ": " + (opponent.energy || 0)
    };
    showFunctionResult("duel", result.summary);
    return result;
}

// JavaScript code can be added here
console.log("Motor page loaded");  

function cabezazo(attacker, defender, attackerDice, defenderDice) {
    var attackerRoll = Number(attackerDice);
    var defenderRoll = Number(defenderDice);
    if (!Number.isInteger(attackerRoll) || attackerRoll < 1 || attackerRoll > 6 ||
        !Number.isInteger(defenderRoll) || defenderRoll < 1 || defenderRoll > 6) {
        showFunctionResult("cabezazo", "Invalid rolls: enter dice from 1 to 6");
        return null;
    }

    var difference = attackerRoll - defenderRoll;
    var winningPlayer = difference > 0 ? attacker : (difference < 0 ? defender : null);
    var summary = winningPlayer
        ? playerKey(winningPlayer) + " wins the header"
        : "Header tied";
    var result = {
        attacker: attacker,
        defender: defender,
        attackerDice: attackerRoll,
        defenderDice: defenderRoll,
        winner: winningPlayer,
        difference: difference,
        summary: summary
    };

    recieverPlayer = winningPlayer || attacker;
    if (difference > 0) {
        attackerWonDuel = true;
    }

    if (difference === 0) {
        // falta del defensor sobre el atacante: penal o tiro libre según el puesto del defensor
        var foulResult = checkPenalty(attacker, defender);
        result.foul = foulResult;
        summary = "Foul on the header: " + foulResult;
        result.summary = summary;
        recieverPlayer = attacker;
        getBooked(defender);
        getInjured(attacker);
    }

    highlightPlayerSlots(winningPlayer ? [winningPlayer] : [attacker, defender]);
    if (difference === 0) {
        highlightRecieverPlayer();
    }
    showFunctionResult("cabezazo", summary);
    return result;
}

function getFirstMidfielder(team) {
    if (!team || !team.lineup) {
        return null;
    }

    var defenderCount = Number((team.strategy || "1").split("-")[0]) || 0;
    return team.lineup[defenderCount + 1] || null;
}

// ejecutante de tiro libre (último mediocampista) o penal (último delantero). Si está expulsado,
// patea el que le sigue para atrás en la lista, yendo hacia el propio arquero.
function getSetPieceTaker(team, role) {
    var designated = getLastPlayerInFormationRole(team, role);
    var index = designated ? team.lineup.indexOf(designated) : -1;
    for (; index >= 0; index--) {
        if (!isSentOff(team.lineup[index])) {
            return team.lineup[index];
        }
    }
    return null;
}

function getLastPlayerInFormationRole(team, role) {
    if (!team || !team.lineup) {
        return null;
    }

    for (var index = team.lineup.length - 1; index > 0; index--) {
        if (getFormationRole(team, index) === role) {
            return team.lineup[index];
        }
    }
    return null;
}

    function cross(attackerRef, attackerDice, defenderDice) {
        // 1) detectar el atacante seleccionado actualmente
        var selectedAttacker = (attackerRef && typeof attackerRef === "object" && "attacker" in attackerRef)
            ? attackerRef.attacker
            : attackerRef;
        selectedAttacker = selectedAttacker || currentSelection.attacker || attacker;
        // quien tiró el centro (no el delantero que cabecea): su pareja recibe la pelota si pierde el atacante
        var crosser = crossOrigin || selectedAttacker;
        var crossTarget = getCrossPair(selectedAttacker);
        if (crossTarget) {
            showBallPath(getPlayerFromRef(crosser), crossTarget.attacker, "cross");
        }
        crossOrigin = null;

        // 2) último delantero del equipo atacante vs primer defensor del rival
        var pair = getCrossPair(selectedAttacker);
        if (!pair) {
            var noPairResult = "Couldn't find the cross attacker";
            showFunctionResult("cross", noPairResult);
            return { summary: noPairResult, outcome: "Error" };
        }

        var actualAttacker = pair.attacker;
        var resolvedDefender = pair.defender;

        // 3) dejarlos seleccionados para que aparezcan en el visualizer
        setActiveAttacker(actualAttacker);
        setActiveDefender(resolvedDefender);

        var finalAttackerDice = Number(attackerDice) || Math.floor(Math.random() * 6) + 1;
        var finalDefenderDice = Number(defenderDice) || Math.floor(Math.random() * 6) + 1;
        var difference = finalAttackerDice - finalDefenderDice;

        var result = {
            attacker: actualAttacker,
            defender: resolvedDefender,
            attackerDice: finalAttackerDice,
            defenderDice: finalDefenderDice,
            difference: difference,
            summary: ""
        };

        recieverPlayer = null;

        // difference = -10;

        // celda con un expulsado: no hay cabezazo. Si el expulsado es el delantero, la agarra el defensor;
        // si es el defensor, el delantero queda solo y es gol.
        var attackerSentOff = isSentOff(actualAttacker);
        var defenderSentOff = !attackerSentOff && isSentOff(resolvedDefender);

        if (attackerSentOff) {
            var crossDefendingTeam = getTeamForPlayer(resolvedDefender);
            var crossKeeper = isSentOff(resolvedDefender) && crossDefendingTeam
                ? crossDefendingTeam.lineup[0] || null
                : resolvedDefender;
            result.outcome = "Turnover";
            result.summary = playerKey(actualAttacker) + " is sent off: nobody heads it and the ball goes to " +
                playerKey(crossKeeper);
            recieverPlayer = crossKeeper;
            result.contested = null;
            difference = -1;
        } else if (defenderSentOff) {
            result.outcome = "Goal";
            result.summary = playerKey(resolvedDefender) + " is sent off: " + playerKey(actualAttacker) +
                " cabecea solo y convierte";
            addMatchStat("shots", actualAttacker);
            goal(actualAttacker);
            recieverPlayer = kickoffReceiver;
            difference = 1;
        } else if (difference > 2) {
            result.outcome = "Goal";
            result.summary = playerKey(actualAttacker) + " wins the header and scores";
            addMatchStat("shots", actualAttacker);
            goal(actualAttacker);
            recieverPlayer = kickoffReceiver;
        } else if (difference === 2) {
            // gana por dos: el cabezazo se va al córner
            result.outcome = "Corner";
            setAvailableSetPiece("corner_kick");
            addMatchStat("corners", getTeamForPlayer(actualAttacker));
            result.summary = playerKey(actualAttacker) + " wins by two and the header goes out for a corner";
            recieverPlayer = actualAttacker;
        } else if (difference === 1) {
            // gana por uno: cabezazo flojo, la agarra el arquero
            var crossSaveTeam = getTeamForPlayer(resolvedDefender);
            result.outcome = "Save";
            result.summary = playerKey(actualAttacker) + " wins narrowly and the keeper takes the header";
            addMatchStat("shots", actualAttacker);
            recieverPlayer = crossSaveTeam && crossSaveTeam.lineup ? crossSaveTeam.lineup[0] || null : null;
        } else if (difference === 0) {
            result.outcome = "Attacking foul";
            result.summary = "Header tied: attacking foul, yellow card for " + playerKey(actualAttacker) + " and the ball goes to " + playerKey(resolvedDefender);
            getBooked(actualAttacker);
            recieverPlayer = resolvedDefender;
        } else {
            // la pelota vuelve a la pareja de quien tiró el centro, con control pero sin poder volver a centrar
            var crosserPair = getDribbleMarker(crosser) || resolvedDefender;
            result.outcome = "Turnover";
            result.summary = playerKey(resolvedDefender) +
                " wins the header and the ball goes back to " + playerKey(crosserPair);
            recieverPlayer = crosserPair;
            result.contested = null;
            result.availableActions = ["pass"];
            if (getForwardTarget(crosserPair)) {
                result.availableActions.push("forward");
            }
            foulActionRestriction = result.availableActions.slice();
        }

        result.recieverPlayer = recieverPlayer;

        var crossWinners = difference > 0
            ? [actualAttacker]
            : (difference < 0 ? [resolvedDefender] : [actualAttacker, resolvedDefender]);
        highlightPlayerSlots(crossWinners);
        highlightRecieverPlayer();
        showFunctionResult("cross", result.summary);
        return result;
    }

function checkPenalty(attacker, defender) {
    var foulPlayer = typeof defender === "string" ? getPlayerFromRef(defender) : defender;
    var attackerPlayer = typeof attacker === "string" ? getPlayerFromRef(attacker) : attacker;
    var foulTeam = getTeamForPlayer(foulPlayer);
    var attackingTeam = getTeamForPlayer(attackerPlayer) || getOpposingTeam(foulTeam);
    var attackerIndex = attackingTeam && attackingTeam.lineup ? attackingTeam.lineup.indexOf(attackerPlayer) : -1;
    var attackerRole = attackerIndex === -1 ? null : getFormationRole(attackingTeam, attackerIndex);

    foulActionRestriction = null;
    freeKickFromDefenseLine = false;
    var foulInCorner = foulFromCorner;
    foulFromCorner = false;
    if (foulInCorner || isDefenderInOwnPenaltyArea(foulPlayer, attackingTeam)) {
        snackbarMessage = "PENALTY!!!";
        setAvailableSetPiece("penalty_kick");
        addMatchStat("fouls", attackingTeam);
    } else if (attackerRole === "goalkeeper") {
        snackbarMessage = "DEFENSIVE FOUL!!!";
        setAvailableSetPiece(null);
        foulActionRestriction = ["pass", "goal_kick"];
    } else if (attackerRole === "defender") {
        snackbarMessage = "FREE KICK!!!";
        setAvailableSetPiece("free_kick");
        freeKickFromDefenseLine = true;
        addMatchStat("fouls", attackingTeam);
    } else {
        snackbarMessage = "FREE KICK!!!";
        setAvailableSetPiece("free_kick");
        addMatchStat("fouls", attackingTeam);
    }

    syncBallControl();
    return snackbarMessage;
}

// siguiente defensor rival en la fila hacia el arquero: el que está inmediatamente después del marcador
// (o del último rival superado). El arquero queda fuera: eso se resuelve con "Dribble al arquero".
function getForwardTarget(player) {
    if (!player) {
        return null;
    }

    var opposingTeam = getOpposingTeam(getTeamForPlayer(player));
    if (!opposingTeam || !opposingTeam.lineup) {
        return null;
    }

    var marker = bypassedDribbleOwner === player && bypassedDribbleOpponent
        ? bypassedDribbleOpponent
        : getDribbleMarker(player);
    var markerIndex = opposingTeam.lineup.indexOf(marker);
    if (markerIndex === -1) {
        return null;
    }

    var nextIndex = getNextActiveDefenderIndex(opposingTeam, markerIndex - 1);
    return nextIndex === -1 ? null : opposingTeam.lineup[nextIndex];
}

// desde fromIndex hacia el arco, primer rival que no esté expulsado (los expulsados se saltean).
// El arquero queda fuera: si no queda nadie antes que él, devuelve -1.
function getNextActiveDefenderIndex(team, fromIndex) {
    for (var index = fromIndex; index >= 0; index--) {
        if (getFormationRole(team, index) === "goalkeeper") {
            return -1;
        }
        if (!isSentOff(team.lineup[index])) {
            return index;
        }
    }
    return -1;
}

// Avanzar: igual que el dribble, pero elegido por el atacante para seguir avanzando con la pelota
function forward(attacker, defender, bias, attackerDice, defenderDice) {
    return dribble(attacker, defender, bias, attackerDice, defenderDice);
}

function dribble(attacker, defender, bias, attackerDice, defenderDice) {
    if (typeof attacker === "string") {
        attacker = getPlayerFromRef(attacker) || attacker;
    }

    if (typeof defender === "string") {
        defender = getPlayerFromRef(defender) || defender;
    }

    // bias = cada jugador que pasa de manera exitosa, suma 1 de bias para enfrentar al siguiente
    if (typeof defender === "number" && typeof bias === "undefined") {
        bias = defender;
        defender = undefined;
    }

    if (typeof defender === "undefined") {
        var duelInfo = duel(attacker);
        defender = duelInfo ? duelInfo.defender : null;
    }

    if (!bias) {
        bias = 0;
    }

    if (!defender || !attacker || typeof attacker !== "object" || typeof defender !== "object") {
        var noDuelResult = "No pair available";
        showFunctionResult("dribble", noDuelResult);
        return noDuelResult;
    }

    if (duel && typeof duel === "function") {
        var duelInfo = duel(attacker);
        if (duelInfo && duelInfo.summary) {
            console.log("duel", duelInfo.summary);
        }
    }

    var attackerRoll = Number(attackerDice);
    var defenderRoll = Number(defenderDice);

    if (isNaN(attackerRoll)) {
        attackerRoll = Math.floor(Math.random() * 6) + 1;
    }

    if (isNaN(defenderRoll)) {
        defenderRoll = Math.floor(Math.random() * 6) + 1;
    }

    var attackerEnergy = Number(attacker.energy) || 0;
    var defenderEnergy = Number(defender.energy) || 0;

    var attackerFinalEnergy = attackerEnergy + attackerRoll;
    var defenderFinalEnergy = defenderEnergy + defenderRoll;

    var attacker_power = attackerFinalEnergy - bias;
    var defender_power = defenderFinalEnergy;

    console.log("attacker_power", attacker_power, "defender_power", defender_power);

    var result = attacker_power - defender_power;

    // Debug Descomentar   para forzar una falta y probar checkPenalty.
    // result = 0; 

    if(result > 0) {
        winner = playerKey(attacker);
        highlightPlayerSlots([attacker]);
        recieverPlayer = attacker;
        attackerWonDuel = true;
        // cansancio: cada duelo ganado seguido suma 1
        if (fatigue.key === playerKey(attacker)) {
            fatigue.count += 1;
        } else {
            fatigue = { key: playerKey(attacker), count: 1 };
        }
    } else if(result < 0) {
        winner = playerKey(defender);
        highlightPlayerSlots([defender]);
        recieverPlayer = defender;
        resetFatigue();
    } else {
        winner = checkPenalty(attacker, defender);
        highlightPlayerSlots([attacker, defender]);
        recieverPlayer = attacker;
        getBooked(defender);
        getInjured(attacker);
        resetFatigue();
    }

    highlightRecieverPlayer();
    resetBias();
    var outcome = winner;
    showFunctionResult("dribble", outcome);
    return outcome;
}

function resetBias() {
    var biasInput = document.getElementById("bias-input");
    if (biasInput) {
        biasInput.value = 0;
    }
}

var fatigue = { key: null, count: 0 };

function resetFatigue() {
    fatigue = { key: null, count: 0 };
}

// precarga el input con el cansancio del atacante actual
function syncFatigueBias(attacker) {
    var biasInput = document.getElementById("bias-input");
    if (!biasInput) {
        return;
    }
    var amount = attacker && fatigue.key === playerKey(attacker) ? fatigue.count : 0;
    biasInput.value = amount;
    biasInput.placeholder = String(amount);
}

function kickup(attacker, diceRoll) {
    var team = null;
    var teamLineup = null;
    var playerIndex = -1;
    var selectedAttacker = attacker;

    if (typeof selectedAttacker === "string") {
        selectedAttacker = getPlayerFromRef(selectedAttacker);
    }

    diceRoll = Number(diceRoll);
    if (!Number.isInteger(diceRoll) || diceRoll < 1 || diceRoll > 6) {
        showFunctionResult("kickup", "Invalid roll: enter a die from 1 to 6");
        return null;
    }

    team = getTeamForPlayer(selectedAttacker);
    if (team) {
        teamLineup = team.lineup;
        playerIndex = teamLineup.indexOf(selectedAttacker);
    }

    if (!team || !teamLineup || playerIndex === -1) {
        showFunctionResult("kickup", "No progress");
        return null;
    }

    var parts = (team.strategy || "1").split("-");
    var defenderCount = Number(parts[0]) || 0;
    var midfieldStartIndex = defenderCount + 1;
    var otherTeam = getOpposingTeam(team);
    var otherLineup = otherTeam.lineup || [];

    var targetIndex = midfieldStartIndex + diceRoll - 2;
    if (targetIndex >= teamLineup.length) {
        targetIndex = teamLineup.length - 1;
    }

    var advancedPlayer = teamLineup[targetIndex];
    var rivalIndex = otherLineup.length - targetIndex;

    if (rivalIndex < 0 || rivalIndex >= otherLineup.length) {
        showFunctionResult("kickup", "No progress");
        return null;
    }

    var rivalPlayer = otherLineup[rivalIndex];

    if (!advancedPlayer || !rivalPlayer) {
        showFunctionResult("kickup", "No progress");
        return null;
    }

    // el pelotazo de un jugador de campo siempre cae en disputa; el arquero usa goal_kick
    var possessionLost = false;

    var result = {
        dice: diceRoll,
        attacker: advancedPlayer,
        defender: rivalPlayer,
        possessionLost: possessionLost,
        summary: playerKey(advancedPlayer) + ": " + (advancedPlayer.energy || 0) + " - " + playerKey(rivalPlayer) + ": " + (rivalPlayer.energy || 0) +
            (possessionLost ? " (ball to the opponent)" : "")
    };

    recieverPlayer = possessionLost ? rivalPlayer : advancedPlayer;
    if (possessionLost) {
        setBallPossession(rivalPlayer, "kickup");
    } else {
        setBallContested(advancedPlayer, rivalPlayer, "kickup", advancedPlayer);
    }

    showBallPath(selectedAttacker, possessionLost ? rivalPlayer : advancedPlayer, "air");

    // todo pelotazo que cae dentro de la cancha deja la pelota en disputa aérea
    if (!possessionLost) {
        setActiveAttacker(advancedPlayer);
        setActiveDefender(rivalPlayer);
        forcedOption = "cabezazo";
    }

    highlightPlayerSlots([advancedPlayer, rivalPlayer]);
    highlightRecieverPlayer();

    showFunctionResult("kickup", result.summary);
    return result;
}

// Saque de meta: el arquero tira un dado y la pelota cae en la celda del mediocampo que marca
// (1 = primer mediocampista). Si el dado no supera la cantidad de mediocampistas, ese compañero
// la disputa de cabeza con su marca. Si la supera, se siguen contando celdas hacia adelante y la
// pelota queda controlada por el rival de la celda donde cae, con las opciones de su posición.
// diceRoll es opcional: sin él, se tira un dado al azar.
function goal_kick(attacker, diceRoll) {
    var keeper = typeof attacker === "string" ? getPlayerFromRef(attacker) : attacker;
    var team = keeper ? getTeamForPlayer(keeper) : null;
    var teamLineup = team ? team.lineup : null;
    var opposingTeam = team ? getOpposingTeam(team) : null;
    var opposingLineup = opposingTeam ? opposingTeam.lineup || [] : [];

    if (!team || !teamLineup || teamLineup.indexOf(keeper) === -1 || !opposingTeam) {
        showFunctionResult("goal_kick", "Couldn't find the goalkeeper's team");
        return null;
    }

    var dice = diceRoll === undefined ? Math.floor(Math.random() * 6) + 1 : Number(diceRoll);
    if (!Number.isInteger(dice) || dice < 1 || dice > 6) {
        showFunctionResult("goal_kick", "Invalid roll: enter a die from 1 to 6");
        return null;
    }

    var formation = getTeamFormation(team).split("-").map(function(count) {
        return Number(count) || 0;
    });
    var midfieldStartIndex = formation[0] + 1;
    var midfielderCount = formation[1];

    // celda donde cae: se cuenta desde el primer mediocampista y, si hace falta, se sigue hacia adelante
    var targetIndex = Math.min(midfieldStartIndex + dice - 1, teamLineup.length - 1);
    var landingPlayer = teamLineup[targetIndex];
    var rivalPlayer = opposingLineup[opposingLineup.length - targetIndex] || null;
    var possessionLost = dice > midfielderCount;

    if (!rivalPlayer || (!possessionLost && !landingPlayer)) {
        showFunctionResult("goal_kick", "No progress");
        return null;
    }

    var result = {
        dice: dice,
        attacker: landingPlayer,
        defender: rivalPlayer,
        possessionLost: possessionLost,
        recieverPlayer: null,
        summary: ""
    };

    if (possessionLost) {
        // la pelota pasa la línea de mediocampistas y la controla el rival de esa celda
        recieverPlayer = rivalPlayer;
        result.recieverPlayer = rivalPlayer;
        forcedOption = null;
        setBallPossession(rivalPlayer, "goal_kick");
        setActiveAttacker(rivalPlayer);
        setActiveDefender(null);
        result.summary = "Goal kick (die " + dice + ") goes past the midfield: " +
            playerKey(rivalPlayer) + " controls the ball";
        highlightPlayerSlots([rivalPlayer]);
        showBallPath(keeper, rivalPlayer, "air");
    } else {
        // cae en un mediocampista propio: disputa aérea con su marca
        recieverPlayer = landingPlayer;
        result.recieverPlayer = landingPlayer;
        setBallContested(landingPlayer, rivalPlayer, "goal_kick", landingPlayer);
        setActiveAttacker(landingPlayer);
        setActiveDefender(rivalPlayer);
        forcedOption = "cabezazo";
        result.summary = "Goal kick (die " + dice + ") lands on " + playerKey(landingPlayer) +
            ": header against " + playerKey(rivalPlayer);
        highlightPlayerSlots([landingPlayer, rivalPlayer]);
        showBallPath(keeper, landingPlayer, "air");
    }

    highlightRecieverPlayer();
    showFunctionResult("goal_kick", result.summary);
    return result;
}

function passingTime(minutes) {
    minutes = Number(minutes);
    if (!Number.isFinite(minutes) || minutes < 0) {
        showFunctionResult("passingTime", "Invalid minutes");

        if(minutes === 42) {
            snackbarMessage = "3 minutes left";
            showWithSnackbar(function() {
                renderVisualizer([]);
            });
        }



        return null;
    }

    if (matchStartPending || halftimePending) {
        return gameTime;
    }

    if (matchController.isMatchFinished()) {
        return gameTime;
    }

    if (shootoutState) {
        return gameTime;
    }

    // los minutos se suman al empezar la jugada: lo que pase en ella queda con ese minuto
    gameTime += minutes;
    if (clockElement) {
        clockElement.textContent = gameTime + "'";
    }
    return gameTime;
}

function getPeriodEnd() {
    if (!secondHalfStarted) {
        return 45;
    }
    if (!extraTimeStarted) {
        return 90;
    }
    return extraTimeSecondHalfStarted ? 120 : 105;
}

// true si ya se jugó la última jugada del tiempo (la del 42, 87, 102 o 117): otra llegaría al final
function isPeriodOver() {
    return !matchStartPending && !halftimePending && !shootoutState &&
        !matchController.isMatchFinished() && gameTime + 3 >= getPeriodEnd();
}

// al terminar la última jugada, el reloj pasa a 45, 90, 105 o 120 y se cierra el tiempo
function closePeriodIfOver() {
    if (!isPeriodOver()) {
        return;
    }
    var displayTime = advanceMatchClock(3);
    if (clockElement) {
        clockElement.textContent = displayTime;
    }
    showFunctionResult("passingTime", displayTime);
}

function pass(attacker) {
    var resolvedAttacker = getPlayerFromRef(attacker);
    if (resolvedAttacker) {
        attacker = resolvedAttacker;
    }
    var team = getTeamForPlayer(attacker);
    var teamLineup = team ? team.lineup : null;
    var playerIndex = teamLineup ? teamLineup.indexOf(attacker) : -1;
    var attackerName = playerKey(attacker);

    if (!team || !teamLineup || playerIndex === -1) {
        showFunctionResult("pass", []);
        return [];
    }

    var strategyParts = (team.strategy || "1").split("-").map(function(part) {
        return Number(part) || 0;
    });

    var lines = [{
        start: 0,
        end: 0
    }];
    var cursor = 1;

    strategyParts.forEach(function(length) {
        lines.push({
            start: cursor,
            end: cursor + length - 1
        });
        cursor += length;
    });

    var currentLineIndex = lines.findIndex(function(line) {
        return playerIndex >= line.start && playerIndex <= line.end;
    });

    if (currentLineIndex === -1) {
        showFunctionResult("pass", []);
        return [];
    }

    var availableLines = [currentLineIndex];

    if (currentLineIndex > 0) {
        availableLines.push(currentLineIndex - 1);
    }

    if (currentLineIndex < lines.length - 1) {
        availableLines.push(currentLineIndex + 1);
    }

    var candidates = [];
    availableLines.forEach(function(lineIndex) {
        var line = lines[lineIndex];
        if (!line) {
            return;
        }

        for (var i = line.start; i <= line.end; i++) {
            var player = teamLineup[i];
            if (!player) {
                continue;
            }

            var playerName = playerKey(player);
            if (playerName !== attackerName && !isSentOff(player)) {
                candidates.push(playerName);
            }
        }
    });

    showFunctionResult("pass", candidates);
    passingTime(3);
    return candidates;
}

function intercept(attacker, defender, defenderDice) {
    var dice = Number(defenderDice);
    if (isNaN(dice) || dice < 1 || dice > 6) {
        dice = Math.floor(Math.random() * 6) + 1;
    }

    var attackerName = playerKey(attacker);
    var defenderName = playerKey(defender);
    var result = null;
    if (dice % 2 === 0) {
        result = defenderName + " won the ball";
        recieverPlayer = defender;
    } else {
        result = attackerName + " keeps the ball";
        recieverPlayer = attacker;
        attackerWonDuel = true;
    }

    highlightRecieverPlayer();
    if (recieverPlayer === defender) {
        drawFieldArrow(attacker, defender, "steal");
    }
    showFunctionResult("intercept", result);
    return result;
}

function shot(attacker, bias, attackerDice, defenderDice) {
    // bias = cuando un jugador patea desde fuera del área, tiene 2 de bias por la distancia
    var defender = null;

    var attackingTeam = getTeamForPlayer(attacker);
    var opposingTeam = attackingTeam ? getOpposingTeam(attackingTeam) : null;
    defender = opposingTeam && opposingTeam.lineup[0] || null;

    bias = Number(bias) || 0;

    if (!defender) {
        var noDefenderResult = "No opposing keeper available";
        showFunctionResult("shot", noDefenderResult);
        return noDefenderResult;
    }

    var attackerRoll = Number(attackerDice);
    var defenderRoll = Number(defenderDice);

    if (isNaN(attackerRoll)) {
        attackerRoll = Math.floor(Math.random() * 6) + 1;
    }

    if (isNaN(defenderRoll)) {
        defenderRoll = Math.floor(Math.random() * 6) + 1;
    }

    var attackerEnergy = Number(attacker.energy) || 0;
    var defenderEnergy = Number(defender.energy) || 0;

    var attackerFinalEnergy = attackerEnergy + attackerRoll;
    var defenderFinalEnergy = defenderEnergy + defenderRoll;

    var attacker_power = attackerFinalEnergy - bias;
    var defender_power = defenderFinalEnergy;

    var result = attacker_power - defender_power;
    addMatchStat("shots", attackingTeam);

    if (result > 0) {
        winner = "Goal";
        goal(attacker);
        highlightPlayerSlots([attacker]);
        recieverPlayer = kickoffReceiver || attacker;
    } else if (result < 0) {
        winner = "Saved";
        highlightPlayerSlots([defender]);
        recieverPlayer = defender;
    } else {
        winner = "Corner";
        setAvailableSetPiece("corner_kick");
        addMatchStat("corners", attackingTeam);
        highlightPlayerSlots([attacker, defender]);
        recieverPlayer = attacker;
    }

    highlightRecieverPlayer();
    resetBias();
    resetFatigue();
    var outcome = winner + " " + attacker_power + "-" + defender_power;
    showFunctionResult("shot", outcome);
    return outcome;
}

function dribbleGoalkeeper(attacker, bias, attackerDice, defenderDice) {

    // bias = cansancio acumulado del atacante, igual que en dribble y shot
    var attackingTeam = getTeamForPlayer(attacker);
    var opposingTeam = attackingTeam ? getOpposingTeam(attackingTeam) : null;
    var defender = opposingTeam && opposingTeam.lineup[0] || null;

    if (!bias) {
        bias = 0;
    }

    if (!defender) {
        var noDefenderResult = "No opposing keeper available";
        showFunctionResult("dribble_gk", noDefenderResult);
        return noDefenderResult;
    }

    var attackerRoll = Number(attackerDice);
    var defenderRoll = Number(defenderDice);

    if (isNaN(attackerRoll)) {
        attackerRoll = Math.floor(Math.random() * 6) + 1;
    }

    if (isNaN(defenderRoll)) {
        defenderRoll = Math.floor(Math.random() * 6) + 1;
    }

    var attackerEnergy = Number(attacker.energy) || 0;
    var defenderEnergy = Number(defender.energy) || 0;

    var attacker_power = attackerEnergy + attackerRoll - bias;
    var defender_power = defenderEnergy + defenderRoll;

    var result = attacker_power - defender_power;
    var winner;
    addMatchStat("shots", attackingTeam);

    if (result >= 2) {
        winner = "Goal";
        goal(attacker);
        highlightPlayerSlots([attacker]);
        recieverPlayer = kickoffReceiver || attacker;
    } else if (result === 1) {
        winner = "Wide";
        highlightPlayerSlots([attacker, defender]);
        recieverPlayer = defender;
    } else if (result === 0) {
        winner = "PENALTY!!!";
        snackbarMessage = "PENALTY AND RED CARD FOR THE KEEPER!!!";
        setAvailableSetPiece("penalty_kick");
        addMatchStat("fouls", attackingTeam);
        highlightPlayerSlots([attacker, defender]);
        recieverPlayer = attacker;
        getBooked(defender); // amarilla
        getBooked(defender); // segunda amarilla = roja
        getInjured(attacker);
    } else {
        winner = "Saved";
        highlightPlayerSlots([defender]);
        recieverPlayer = defender;
    }

    highlightRecieverPlayer();
    resetBias();
    resetFatigue();
    var outcome = winner + " " + attacker_power + "-" + defender_power;
    showFunctionResult("dribble_gk", outcome);
    return outcome;
}

function free_kick(attacker, attackerDice, fromDefenseLine) {
    var dice = Number(attackerDice);
    if (!Number.isInteger(dice) || dice < 1 || dice > 6) {
        return "Invalid roll: enter a die from 1 to 6";
    }

    if (fromDefenseLine) {
        return kickup(attacker, dice);
    }

    var winner;
    if (dice > 4) {
        winner = "Goal";
        goal(attacker);
        recieverPlayer = kickoffReceiver || attacker;
    } else if (dice === 4) {
        winner = "Corner";
        setAvailableSetPiece("corner_kick");
        addMatchStat("corners", attacker);
        recieverPlayer = attacker;
    } else {
        winner = "Saved";
        recieverPlayer = getOpposingTeam(getTeamForPlayer(attacker)).lineup[0] || null;
    }

    var result = winner;
    highlightRecieverPlayer();
    showFunctionResult("free_kick", result);
    return result;
}

function penalty_kick(attacker, attackerDice) {
    var dice = Number(attackerDice);
    if (!Number.isInteger(dice) || dice < 1 || dice > 6) {
        var invalidResult = "Invalid roll: enter a die from 1 to 6";
        showFunctionResult("penalty_kick", invalidResult);
        return invalidResult;
    }

    var winner;
    if (dice > 1) {
        winner = "Goal";
        recieverPlayer = attacker;
    } else {
        winner = "Saved";
        // el arquero del equipo rival se queda con la pelota
        var shooter = getPlayerFromRef(attacker);
        var shootingTeam = shooter ? getTeamForPlayer(shooter) : null;
        var defendingTeam = shootingTeam ? getOpposingTeam(shootingTeam) : null;
        recieverPlayer = defendingTeam && defendingTeam.lineup ? defendingTeam.lineup[0] || null : null;
    }

    var result = winner === "Goal" ? "Goal by " + playerKey(attacker) : winner;
    if (winner === "Goal") {
        goal(attacker);
        highlightPlayerSlots([attacker]);
    }
    highlightRecieverPlayer();
    showFunctionResult("penalty_kick", result);
    return result;
}

function corner_kick(attacker, attackerDice, defenderDice) {
    var attackerRoll = Number(attackerDice);
    var defenderRoll = Number(defenderDice);
    if (!Number.isInteger(attackerRoll) || attackerRoll < 1 || attackerRoll > 6 ||
        !Number.isInteger(defenderRoll) || defenderRoll < 1 || defenderRoll > 6) {
        var invalidResult = "Invalid rolls: enter dice from 1 to 6";
        showFunctionResult("corner_kick", invalidResult);
        return { summary: invalidResult, outcome: "Error" };
    }

    // pareja de este córner: primero quien lo tira, segundo quien defiende
    var pair = getCornerPair(attacker);
    if (!pair) {
        var noPairResult = "Couldn't find the corner pair";
        showFunctionResult("corner_kick", noPairResult);
        return { summary: noPairResult, outcome: "Error" };
    }

    var actualAttacker = pair.attacker;
    var resolvedDefender = pair.defender;

    if (activeAction && activeAction.type === "corner_kick") {
        activeAction.attacker = actualAttacker;
        activeAction.defender = resolvedDefender;
    }
    setActiveAttacker(actualAttacker);
    setActiveDefender(resolvedDefender);

    var difference = attackerRoll - defenderRoll;

    var result = {
        attacker: actualAttacker,
        defender: resolvedDefender,
        attackerDice: attackerRoll,
        defenderDice: defenderRoll,
        difference: difference,
        summary: ""
    };

    var attackingTeam = getTeamForPlayer(actualAttacker);
    var defendingTeam = getOpposingTeam(attackingTeam);
    var firstMidfielder = getFirstMidfielder(defendingTeam);
    recieverPlayer = null;

    // celda con un expulsado, igual que en el centro: si el expulsado es el que cabecea, la agarra el
    // defensor (o el arquero si los dos están expulsados); si es el defensor, es gol.
    var cornerAttackerSentOff = isSentOff(actualAttacker);
    var cornerDefenderSentOff = isSentOff(resolvedDefender);

    if (cornerAttackerSentOff) {
        var cornerKeeper = cornerDefenderSentOff ? defendingTeam.lineup[0] || null : resolvedDefender;
        result.outcome = "Turnover";
        result.summary = playerKey(actualAttacker) + " is sent off: nobody heads it and the ball goes to " +
            playerKey(cornerKeeper);
        recieverPlayer = cornerKeeper;
        difference = -2;
    } else if (cornerDefenderSentOff) {
        result.outcome = "Goal";
        result.summary = playerKey(resolvedDefender) + " is sent off: " + playerKey(actualAttacker) +
            " cabecea solo y convierte";
        goal(actualAttacker);
        recieverPlayer = kickoffReceiver;
        difference = 3;
    } else if (difference > 2) {
        result.outcome = "Goal";
        result.summary = playerKey(actualAttacker) + " wins the header and scores";
        goal(actualAttacker);
        recieverPlayer = kickoffReceiver;
    } else if (difference === 2) {
        result.outcome = "Corner";
        setAvailableSetPiece("corner_kick");
        addMatchStat("corners", attackingTeam);
        result.summary = playerKey(actualAttacker) + " wins by two and the cross ends in a corner";
        recieverPlayer = actualAttacker;
    } else if (difference === 1) {
        result.outcome = "Wide";
        result.summary = playerKey(actualAttacker) + " wins narrowly and the cross goes wide";
        recieverPlayer = defendingTeam.lineup[0] || null;
    } else if (difference === 0) {
        result.outcome = "Penalty";
        setAvailableSetPiece("penalty_kick");
        addMatchStat("fouls", attackingTeam);
        result.summary = "Header tied: defender's foul and a penalty for the attacker";
        recieverPlayer = actualAttacker;
        getBooked(resolvedDefender);
        getInjured(actualAttacker);
    } else if (difference <= -3) {
        result.outcome = "Turnover";
        result.summary = playerKey(resolvedDefender) + " wins and the first midfielder gets the ball";
        recieverPlayer = firstMidfielder;
    } else {
        // -1 y -2: gana el defensor y se queda con la pelota
        result.outcome = "Turnover";
        result.summary = playerKey(resolvedDefender) + " wins and keeps the ball";
        recieverPlayer = resolvedDefender;
    }

    result.recieverPlayer = recieverPlayer;

    // se enciende al ganador de la disputa (o a los dos si empatan)
    var cornerWinners = difference > 0
        ? [actualAttacker]
        : (difference < 0 ? [resolvedDefender] : [actualAttacker, resolvedDefender]);
    highlightPlayerSlots(cornerWinners);
    highlightRecieverPlayer();
    showFunctionResult("corner_kick", result.summary);
    return result;
}