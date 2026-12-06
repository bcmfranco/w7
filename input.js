// Control por teclado y joystick (Gamepad API), sin librerías.
// Traduce teclas y botones a acciones (up, down, left, right, confirm, back, prevTab, nextTab, pause) y
// las aplica sobre los botones que se ven: navegación espacial, confirmar = click. Mouse y táctil siguen igual;
// al usarlos se esconden el foco y la barra de ayudas.
(function() {
    var CANDIDATES = [
        "button", "[role=\"tab\"]", "[role=\"button\"]", "a[href]", "input:not([type=\"hidden\"])", "select",
        ".player-slot.pass-eligible", ".player-slot.dribble-target-available"
    ].join(",");
    var KEYS = {
        ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right",
        Enter: "confirm", " ": "confirm", Escape: "back", Backspace: "back",
        q: "prevTab", Q: "prevTab", e: "nextTab", E: "nextTab", p: "pause", P: "pause"
    };
    // mapeo "standard" del navegador: 0 A / ✕, 1 B / ○, 4 LB, 5 RB, 9 Start, 12-15 cruz
    var PAD_BUTTONS = { 0: "confirm", 1: "back", 4: "prevTab", 5: "nextTab", 9: "pause", 12: "up", 13: "down", 14: "left", 15: "right" };
    var LABELS = {
        keyboard: { confirm: "Enter", back: "Esc", tabs: "Q/E", pause: "P", move: "←↑→↓" },
        xbox: { confirm: "Ⓐ", back: "Ⓑ", tabs: "LB/RB", pause: "☰", move: "✚" },
        ps: { confirm: "✕", back: "○", tabs: "L1/R1", pause: "Options", move: "✚" }
    };

    var device = null; // null = mouse / táctil (sin foco a la vista)
    var current = null;
    var hints = null;
    var padState = {};
    var repeatState = {};
    var polling = false;

    function isVisible(element) {
        if (!element || !element.isConnected || element.disabled || element.getClientRects().length === 0) {
            return false;
        }
        if (element.closest(".hidden, [aria-hidden=\"true\"], [inert]")) {
            return false;
        }
        var style = window.getComputedStyle(element);
        return style.visibility !== "hidden" && style.pointerEvents !== "none" && Number(style.opacity) > 0.05;
    }

    // tapado por otra capa (banner, pantalla de entretiempo, menú de pausa): se descarta
    function isCovered(element, rect) {
        var x = rect.left + rect.width / 2;
        var y = rect.top + rect.height / 2;
        if (x < 0 || y < 0 || x > window.innerWidth || y > window.innerHeight) {
            return false;
        }
        var top = document.elementFromPoint(x, y);
        return !!top && top !== element && !element.contains(top) && !top.contains(element);
    }

    function getCandidates() {
        return Array.prototype.filter.call(document.querySelectorAll(CANDIDATES), function(element) {
            return isVisible(element) && !isCovered(element, element.getBoundingClientRect());
        });
    }

    function first(list, selector) {
        return list.find(function(element) {
            return element.matches(selector);
        }) || null;
    }

    // foco inicial de cada pantalla: el destino del pase o del dribble, el dado, el botón lima, la primera acción
    function getDefault(list) {
        var passPending = window.matchController && window.matchController.isPassReceiverPending &&
            window.matchController.isPassReceiverPending();
        return (passPending && first(list, ".player-slot.pass-eligible")) ||
            first(list, ".player-slot.dribble-target-available") ||
            first(list, ".die-button") ||
            first(list, ".action-column, #title-start, .is-featured") ||
            first(list, ".wizard-nav-button.primary, #cup-return-button") ||
            first(list, "#choice-list button") ||
            list[0] || null;
    }

    function setCurrent(element) {
        if (current) {
            current.classList.remove("nav-focus");
        }
        current = element;
        if (!element) {
            renderHints();
            return;
        }
        element.classList.add("nav-focus");
        if (element.tabIndex < 0 && !element.matches("button, a, input, select")) {
            element.setAttribute("tabindex", "-1");
        }
        element.focus({ preventScroll: true });
        element.scrollIntoView({ block: "nearest", inline: "nearest" });
        renderHints();
    }

    // botón más cercano en la dirección: distancia en el eje + el doble de la desviación al costado
    function move(direction) {
        var list = getCandidates();
        if (!current || list.indexOf(current) === -1) {
            setCurrent(getDefault(list));
            return;
        }
        var from = current.getBoundingClientRect();
        var fx = from.left + from.width / 2;
        var fy = from.top + from.height / 2;
        var best = null;
        var bestScore = Infinity;
        list.forEach(function(element) {
            if (element === current) {
                return;
            }
            var rect = element.getBoundingClientRect();
            var dx = rect.left + rect.width / 2 - fx;
            var dy = rect.top + rect.height / 2 - fy;
            var along = direction === "right" ? dx : direction === "left" ? -dx : direction === "down" ? dy : -dy;
            var across = direction === "left" || direction === "right" ? Math.abs(dy) : Math.abs(dx);
            if (along <= 2) {
                return;
            }
            var score = along + across * 2;
            if (score < bestScore) {
                bestScore = score;
                best = element;
            }
        });
        if (best) {
            setCurrent(best);
        }
    }

    function confirm() {
        var list = getCandidates();
        if (!current || list.indexOf(current) === -1) {
            setCurrent(getDefault(list));
            if (!current) {
                return;
            }
        }
        var target = current;
        target.click();
        // la pantalla se suele volver a dibujar: el foco pasa al botón principal de la nueva
        setTimeout(function() {
            if (device && (!current || !isVisible(current))) {
                setCurrent(getDefault(getCandidates()));
            } else {
                renderHints();
            }
        }, 60);
    }

    function findBack(list) {
        return first(list, "#overlay-close, #wizard-back") || list.find(function(element) {
            var text = (element.textContent || "").trim();
            return /^←|^back\b/i.test(text);
        }) || null;
    }

    function findTabs() {
        var selected = Array.prototype.find.call(document.querySelectorAll("[role=\"tab\"][aria-selected=\"true\"]"), isVisible);
        if (!selected) {
            return null;
        }
        var tabs = Array.prototype.filter.call(selected.parentElement.querySelectorAll("[role=\"tab\"]"), function(tab) {
            return !tab.disabled && tab.getClientRects().length > 0;
        });
        return tabs.length > 1 ? { tabs: tabs, index: tabs.indexOf(selected) } : null;
    }

    function switchTab(step) {
        var info = findTabs();
        if (!info) {
            return;
        }
        var next = info.tabs[(info.index + step + info.tabs.length) % info.tabs.length];
        next.click();
        setTimeout(function() {
            setCurrent(getDefault(getCandidates()));
        }, 60);
    }

    function run(action) {
        if (action === "up" || action === "down" || action === "left" || action === "right") {
            move(action);
        } else if (action === "confirm") {
            confirm();
        } else if (action === "back") {
            var back = findBack(getCandidates());
            if (back) {
                back.click();
                setTimeout(function() {
                    setCurrent(getDefault(getCandidates()));
                }, 60);
            }
        } else if (action === "prevTab" || action === "nextTab") {
            switchTab(action === "nextTab" ? 1 : -1);
        } else if (action === "pause") {
            var pause = document.getElementById("mobile-menu-button");
            if (isVisible(pause)) {
                pause.click();
                setTimeout(function() {
                    setCurrent(getDefault(getCandidates()));
                }, 60);
            }
        }
    }

    function setDevice(next) {
        if (device === next) {
            return;
        }
        device = next;
        document.documentElement.classList.toggle("input-nav", !!device);
        if (!device) {
            setCurrent(null);
        }
        renderHints();
    }

    // barra de ayudas abajo: "Ⓐ Kick off · Ⓑ Back · LB/RB Tabs"
    function renderHints() {
        if (!hints) {
            hints = document.createElement("div");
            hints.id = "input-hints";
            hints.setAttribute("aria-hidden", "true");
            document.body.appendChild(hints);
        }
        hints.textContent = "";
        if (!device) {
            return;
        }
        var labels = LABELS[device];
        var list = getCandidates();
        var items = [];
        var confirmText = current ? (current.textContent || current.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ") : "";
        items.push([labels.confirm, confirmText.length > 0 && confirmText.length <= 24 ? confirmText : "Select"]);
        if (findBack(list)) {
            items.push([labels.back, "Back"]);
        }
        if (findTabs()) {
            items.push([labels.tabs, "Tabs"]);
        }
        if (isVisible(document.getElementById("mobile-menu-button"))) {
            items.push([labels.pause, "Pause"]);
        }
        items.forEach(function(item) {
            var span = document.createElement("span");
            span.className = "input-hint";
            var key = document.createElement("b");
            key.textContent = item[0];
            span.appendChild(key);
            span.appendChild(document.createTextNode(" " + item[1]));
            hints.appendChild(span);
        });
    }

    document.addEventListener("keydown", function(event) {
        var action = KEYS[event.key];
        if (!action || event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) {
            return;
        }
        var typing = event.target && event.target.matches && event.target.matches("input, textarea, select, [contenteditable=\"true\"]");
        // escribiendo: las letras van al campo; ↑ ↓ salen del campo hacia otros botones, Esc lo suelta
        if (typing && event.key === "Escape") {
            event.target.blur();
            return;
        }
        if (typing && action !== "up" && action !== "down") {
            return;
        }
        event.preventDefault();
        var wasActive = !!device;
        setDevice("keyboard");
        if (!wasActive && action !== "confirm" && action !== "back" && action !== "pause" && action !== "prevTab" && action !== "nextTab") {
            setCurrent(getDefault(getCandidates()));
            return;
        }
        run(action);
    });

    // Espacio hace click nativo al soltarse: se frena para no confirmar dos veces
    document.addEventListener("keyup", function(event) {
        if (event.key === " " && device === "keyboard" &&
            !(event.target.matches && event.target.matches("input, textarea, select"))) {
            event.preventDefault();
        }
    });

    ["mousedown", "touchstart", "pointerdown"].forEach(function(type) {
        document.addEventListener(type, function(event) {
            setDevice(null);
        }, { passive: true, capture: true });
    });

    function padDevice(pad) {
        return /054c|playstation|dualsense|dualshock|wireless controller/i.test(pad.id) ? "ps" : "xbox";
    }

    // cada cuadro: botones con detección de flanco; cruz y stick con repetición al mantener
    function poll() {
        var pads = navigator.getGamepads ? navigator.getGamepads() : [];
        var any = false;
        var now = performance.now();
        Array.prototype.forEach.call(pads, function(pad) {
            if (!pad) {
                return;
            }
            any = true;
            var pressed = {};
            Object.keys(PAD_BUTTONS).forEach(function(index) {
                var button = pad.buttons[index];
                if (button && button.pressed) {
                    pressed[PAD_BUTTONS[index]] = true;
                }
            });
            var x = pad.axes[0] || 0;
            var y = pad.axes[1] || 0;
            if (x < -0.5) { pressed.left = true; }
            if (x > 0.5) { pressed.right = true; }
            if (y < -0.5) { pressed.up = true; }
            if (y > 0.5) { pressed.down = true; }
            var state = padState[pad.index] || (padState[pad.index] = {});
            var repeats = repeatState[pad.index] || (repeatState[pad.index] = {});
            Object.keys(pressed).concat(Object.keys(state)).forEach(function(action) {
                var isDown = !!pressed[action];
                var wasDown = !!state[action];
                var isMove = action === "up" || action === "down" || action === "left" || action === "right";
                if (isDown && !wasDown) {
                    var wasActive = !!device;
                    setDevice(padDevice(pad));
                    if (!wasActive && isMove) {
                        setCurrent(getDefault(getCandidates()));
                    } else {
                        run(action);
                    }
                    repeats[action] = now + 400;
                } else if (isDown && isMove && now >= repeats[action]) {
                    run(action);
                    repeats[action] = now + 150;
                }
                state[action] = isDown;
            });
        });
        if (any) {
            window.requestAnimationFrame(poll);
        } else {
            polling = false;
        }
    }

    window.addEventListener("gamepadconnected", function() {
        if (!polling) {
            polling = true;
            window.requestAnimationFrame(poll);
        }
    });

    window.paperInput = { run: run, getCandidates: getCandidates, getDefault: getDefault };
})();
