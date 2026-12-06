// match.js
        window.matchController = (function() {
            var matchConfig = window.matchConfig;
            if (!matchConfig || typeof matchConfig.allowTie !== "boolean") {
                throw new Error("match-config.js must define allowTie as a boolean.");
            }

            var matchType = null;
            var passReceiverSelectionPending = false;
            var passReceiverCandidates = [];
            var turnPlayer = null;
            var computerStatus = "";
            var matchFinished = false;
            var computerTurnTimer = null;
            var computerPassTimer = null;
            var computerTurnToken = 0;
            var computerStepDelay = 2000;
            var computerRules = {
                passDefense: {
                    intercept: 50,
                    wait: 50
                },
                goalkeeperLine: {
                    goalKick: 95,
                    pass: 5
                },
                defensiveLine: {
                    forward: 5,
                    kickup: 10,
                    pass: 85
                },
                passTarget: {
                    mostAdvancedInNextLine: 50,
                    secondMostAdvancedInNextLine: 30,
                    thirdMostAdvancedInNextLine: 15,
                    anyRemainingPlayer: 5
                },
                attackLine: {
                    pass: 2,
                    forward: 2,
                    shot: 95,
                    waste: 1
                },
                substitutions: {
                    max: 3,
                    halftime: {
                        count: 1,
                        samePosition: true,
                        preferEqualOrHigherSkill: true,
                        fallbackToLowerSkill: true
                    }
                },
                midfieldLine: {
                    kickup: 2,
                    pass: 70,
                    forward: 3,
                    shot: 10,
                    cross: 15
                }
            };

            function clearPassReceiverSelection() {
                passReceiverSelectionPending = false;
                passReceiverCandidates = [];
            }

            function chooseWeighted(options) {
                var total = options.reduce(function(sum, option) {
                    return sum + option.weight;
                }, 0);
                if (!total) {
                    return null;
                }

                var roll = Math.random() * total;
                for (var i = 0; i < options.length; i++) {
                    roll -= options[i].weight;
                    if (roll < 0) {
                        return options[i].value;
                    }
                }
                return options[options.length - 1].value;
            }

            function chooseComputerAction(context, availableActions) {
                if (context.forceDribble && availableActions.indexOf("dribble") !== -1) {
                    return "dribble";
                }

                var actionWeights;
                if (context.line === "goalkeeper") {
                    actionWeights = computerRules.goalkeeperLine;
                } else if (context.line === "defensive") {
                    actionWeights = computerRules.defensiveLine;
                } else if (context.line === "midfield") {
                    actionWeights = computerRules.midfieldLine;
                } else {
                    actionWeights = computerRules.attackLine;
                }

                var setPieceActions = ["penalty_kick", "free_kick", "corner_kick"];
                for (var setPieceIndex = 0; setPieceIndex < setPieceActions.length; setPieceIndex++) {
                    if (availableActions.indexOf(setPieceActions[setPieceIndex]) !== -1) {
                        return setPieceActions[setPieceIndex];
                    }
                }

                var actionIds = {
                    forward: "forward",
                    goalKick: "goal_kick",
                    kickup: "kickup",
                    pass: "pass",
                    shot: "shot",
                    dribbleGoalkeeper: "dribble_gk",
                    waste: "waste",
                    cross: "cross"
                };
                var weightedActions = Object.keys(actionWeights).reduce(function(options, ruleName) {
                    var actionId = actionIds[ruleName];
                    if (actionId && availableActions.indexOf(actionId) !== -1) {
                        options.push({ value: actionId, weight: actionWeights[ruleName] });
                    }
                    return options;
                }, []);
                if (!weightedActions.length) {
                    weightedActions = availableActions.map(function(actionId) {
                        return { value: actionId, weight: 1 };
                    });
                }
                return chooseWeighted(weightedActions);
            }

            function chooseComputerPassTarget(candidates, nextLineCandidates) {
                var targetWeights = computerRules.passTarget;
                var rankedTargets = (nextLineCandidates || []).filter(function(playerKey) {
                    return candidates.indexOf(playerKey) !== -1;
                });
                var targetOptions = [];
                var rankRules = [
                    { key: "mostAdvancedInNextLine", index: 0 },
                    { key: "secondMostAdvancedInNextLine", index: 1 },
                    { key: "thirdMostAdvancedInNextLine", index: 2 }
                ];

                rankRules.forEach(function(rule) {
                    var playerKey = rankedTargets[rankedTargets.length - 1 - rule.index];
                    if (playerKey && targetWeights[rule.key]) {
                        targetOptions.push({ value: playerKey, weight: targetWeights[rule.key] });
                    }
                });

                var rankedSet = rankedTargets.slice(-3);
                var remainingTargets = rankedTargets.filter(function(playerKey) {
                    return rankedSet.indexOf(playerKey) === -1;
                });
                if (remainingTargets.length && targetWeights.anyRemainingPlayer) {
                    targetOptions.push({
                        value: remainingTargets[Math.floor(Math.random() * remainingTargets.length)],
                        weight: targetWeights.anyRemainingPlayer
                    });
                }

                if (!targetOptions.length) {
                    return null;
                }
                return chooseWeighted(targetOptions);
            }

            function cancelComputerTurn() {
                computerTurnToken += 1;
                clearTimeout(computerTurnTimer);
                clearTimeout(computerPassTimer);
                computerTurnTimer = null;
                computerPassTimer = null;
                computerStatus = "";
            }

            return {
                getComputerRules: function() {
                    return computerRules;
                },

                getComputerStatus: function() {
                    return computerStatus;
                },

                setComputerStatus: function(status) {
                    computerStatus = status || "";
                },

                isMatchFinished: function() {
                    return matchFinished;
                },

                setMatchFinished: function(isFinished) {
                    matchFinished = Boolean(isFinished);
                    if (matchFinished) {
                        cancelComputerTurn();
                        clearPassReceiverSelection();
                        turnPlayer = null;
                    }
                },

                scheduleComputerTurn: function(context, availableActions, showStatus, executeAction) {
                    cancelComputerTurn();
                    if (matchFinished || !this.isComputerTeam(context.teamId, context.computerTeamId)) {
                        return;
                    }

                    var action = chooseComputerAction(context, availableActions);
                    if (!action) {
                        return;
                    }

                    var token = computerTurnToken;
                    computerStatus = "COM is thinking";
                    showStatus(computerStatus);
                    computerTurnTimer = setTimeout(function() {
                        if (token !== computerTurnToken) {
                            return;
                        }
                        computerStatus = "COM elige " + action;
                        showStatus(computerStatus);
                        computerTurnTimer = setTimeout(function() {
                            if (token !== computerTurnToken) {
                                return;
                            }
                            computerStatus = "";
                            executeAction(action);
                        }, computerStepDelay);
                    }, computerStepDelay);
                },

                cancelComputerTurn: cancelComputerTurn,

                scheduleComputerPass: function(candidates, nextLineCandidates, showStatus, receivePass) {
                    clearTimeout(computerPassTimer);
                    if (matchFinished) {
                        return;
                    }
                    var target = chooseComputerPassTarget(candidates, nextLineCandidates);
                    if (!target) {
                        return;
                    }

                    computerStatus = "COM is choosing a pass";
                    showStatus(computerStatus);
                    var token = computerTurnToken;
                    computerPassTimer = setTimeout(function() {
                        if (token !== computerTurnToken) {
                            return;
                        }
                        computerStatus = "";
                        receivePass(target);
                    }, computerStepDelay);
                },

                scheduleComputerPassDefense: function(showStatus, chooseAction) {
                    clearTimeout(computerPassTimer);
                    if (matchFinished) {
                        return;
                    }
                    var decision = chooseWeighted([
                        { value: "intercept", weight: computerRules.passDefense.intercept },
                        { value: "wait", weight: computerRules.passDefense.wait }
                    ]);
                    var token = computerTurnToken;
                    computerStatus = "COM is deciding whether to intercept";
                    showStatus(computerStatus);
                    computerPassTimer = setTimeout(function() {
                        if (token !== computerTurnToken) {
                            return;
                        }
                        computerStatus = "COM elige " +
                            (decision === "intercept" ? "interceptar" : "esperar");
                        showStatus(computerStatus);
                        computerPassTimer = setTimeout(function() {
                            if (token !== computerTurnToken) {
                                return;
                            }
                            computerStatus = "";
                            chooseAction(decision);
                        }, computerStepDelay);
                    }, computerStepDelay);
                },

                getType: function() {
                    return matchType;
                },

                getAllowTie: function() {
                    return matchConfig.allowTie;
                },

                setAllowTie: function(allowTie) {
                    if (typeof allowTie !== "boolean") {
                        throw new TypeError("allowTie must be a boolean.");
                    }
                    matchConfig.allowTie = allowTie;
                },

                setType: function(type) {
                    matchType = type;
                    // en computadora contra computadora el partido corre solo: pasos más ágiles
                    computerStepDelay = type === "com-com" ? 1000 : 2000;
                    clearPassReceiverSelection();
                    turnPlayer = null;
                    matchFinished = false;
                    cancelComputerTurn();
                },

                isComputerTeam: function(teamId, computerTeamId) {
                    if (matchType === "com-com") {
                        return Boolean(teamId);
                    }
                    return matchType === "p1-com" && Boolean(teamId) && teamId === computerTeamId;
                },

                getSideLabel: function(sideIndex) {
                    if (matchType === "com-com") {
                        return "COM";
                    }
                    if (sideIndex === 0) {
                        return "1P";
                    }
                    return matchType === "p1-com" ? "COM" : "2P";
                },

                beginAction: function(optionId, attacker, defender) {
                    cancelComputerTurn();
                    if (optionId === "intercept" && defender) {
                        turnPlayer = defender;
                    } else if (optionId === "pass") {
                        turnPlayer = attacker || null;
                    } else if (optionId === "dribble") {
                        turnPlayer = turnPlayer || attacker || null;
                    } else {
                        turnPlayer = null;
                    }

                    if (optionId !== "pass") {
                        clearPassReceiverSelection();
                    }
                },

                // control con teclado / joystick: si se está eligiendo a quién pasarla
                isPassReceiverPending: function() {
                    return passReceiverSelectionPending;
                },

                beginPass: function(attacker, candidates) {
                    passReceiverSelectionPending = true;
                    passReceiverCandidates = candidates.slice();
                    turnPlayer = attacker || null;
                },

                selectPlayer: function(player, attacker, playerKey) {
                    var isPassReceiver = passReceiverSelectionPending &&
                        passReceiverCandidates.indexOf(playerKey) !== -1;
                    if (isPassReceiver) {
                        turnPlayer = player;
                        clearPassReceiverSelection();
                        return true;
                    }

                    if (matchType === "p1-p2" && !passReceiverSelectionPending) {
                        turnPlayer = attacker || player;
                    }
                    return false;
                },

                setKickoff: function(receiver) {
                    turnPlayer = receiver || null;
                    clearPassReceiverSelection();
                },

                clearTurn: function() {
                    turnPlayer = null;
                },

                setTurnPlayer: function(player) {
                    turnPlayer = player || null;
                    },

                getTurnPlayer: function(fallbackPlayer) {
                    if (matchType !== "p1-p2") {
                        return null;
                    }
                    return turnPlayer || fallbackPlayer || null;
                },

                // jugador al que le toca, en cualquier tipo de partido (para el indicador de turno)
                getCurrentTurnPlayer: function(fallbackPlayer) {
                    return turnPlayer || fallbackPlayer || null;
                },

                isTurnPlayer: function(player, fallbackPlayer) {
                    return this.getTurnPlayer(fallbackPlayer) === player;
                },

                getTurnLabel: function(playerTeamId, player1TeamId, player2TeamId) {
                    if (matchType !== "p1-p2") {
                        return "";
                    }
                    if (playerTeamId === player1TeamId) {
                        return "P1 plays · ";
                    }
                    if (playerTeamId === player2TeamId) {
                        return "P2 plays · ";
                    }
                    return "";
                }
            };
        })();