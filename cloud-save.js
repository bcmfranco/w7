// Guardado de la Story en la nube: login con Google (Supabase Auth) y una fila por usuario en story_saves.
// La copia local (w7.story en localStorage, ver saveStoryProgress en motor.js) sigue siendo la caché offline;
// al entrar se comparan las dos y gana la de savedAt más reciente.
(function() {
    var config = window.cloudSaveConfig || {};
    var TABLE = "story_saves";
    var PUSH_DELAY_MS = 1500;
    var client = null;
    var user = null;
    // el usuario ya ingresó el código de invitación (tabla enabled_users); sin eso no se sube ni baja nada
    var enabled = false;
    var checking = false;
    var pushTimer = null;
    var pendingSnapshot = null;
    var status = "";

    var configured = !!(config.supabaseUrl && config.supabaseAnonKey && window.supabase && window.supabase.createClient);

    function rerenderHomeIfOpen() {
        if (typeof wizardStep !== "undefined" && wizardStep === 0 && typeof renderPreMatchWizard === "function") {
            renderPreMatchWizard();
        }
    }

    function push(snapshot) {
        if (!client || !user || !enabled || !snapshot) {
            return Promise.resolve();
        }
        return client.from(TABLE).upsert({
            user_id: user.id,
            data: snapshot,
            updated_at: new Date().toISOString()
        }).then(function(result) {
            status = result.error ? "Cloud save failed. Your career is still saved on this device." : "";
            if (result.error) {
                console.warn("cloud save", result.error);
            }
        });
    }

    // al entrar: baja la Story de la nube y se queda con la más nueva (la sube si la local es más nueva)
    function pullAndMerge() {
        return client.from(TABLE).select("data").eq("user_id", user.id).maybeSingle().then(function(result) {
            if (result.error) {
                console.warn("cloud load", result.error);
                status = "Could not reach the cloud save.";
                return;
            }
            var remote = result.data && result.data.data;
            var local = readStorySave();
            var remoteValid = remote && isValidStorySnapshot(remote);
            if (remoteValid && (!local || remote.savedAt > local.savedAt)) {
                storeStorySaveLocally(remote);
            } else if (local && (!remoteValid || local.savedAt > remote.savedAt)) {
                return push(local);
            }
        }).then(rerenderHomeIfOpen);
    }

    function checkEnabled() {
        checking = true;
        return client.from("enabled_users").select("user_id").eq("user_id", user.id).maybeSingle().then(function(result) {
            checking = false;
            enabled = !result.error && !!result.data;
            if (enabled) {
                return pullAndMerge();
            }
            rerenderHomeIfOpen();
        });
    }

    // código de invitación: se valida en Supabase (redeem_invite compara contra un hash; 5 intentos por hora)
    function redeemInvite(code) {
        var normalized = String(code || "").trim().normalize("NFC").toLowerCase();
        if (!normalized) {
            return;
        }
        client.rpc("redeem_invite", { code: normalized }).then(function(result) {
            var answer = result.error ? "error" : result.data;
            if (answer === "ok") {
                enabled = true;
                status = "";
                pullAndMerge();
                return;
            }
            status = answer === "locked"
                ? "Too many tries. Try again in an hour."
                : answer === "wrong"
                    ? "Wrong code."
                    : "Could not check the code. Try again later.";
            rerenderHomeIfOpen();
        });
    }

    function init() {
        if (!configured) {
            return;
        }
        client = window.supabase.createClient(config.supabaseUrl, config.supabaseAnonKey);
        client.auth.onAuthStateChange(function(event, session) {
            var previousId = user && user.id;
            user = session ? session.user : null;
            if (user && user.id !== previousId) {
                // fuera del callback: Supabase recomienda no esperar otras llamadas adentro de onAuthStateChange
                setTimeout(checkEnabled, 0);
            } else if (!user && previousId) {
                enabled = false;
                rerenderHomeIfOpen();
            }
        });
    }

    function signIn() {
        client.auth.signInWithOAuth({
            provider: "google",
            options: { redirectTo: window.location.origin + window.location.pathname }
        });
    }

    function signOut() {
        client.auth.signOut().then(rerenderHomeIfOpen);
    }

    window.cloudSave = {
        isEnabled: function() {
            return configured;
        },
        // motor.js avisa cada vez que guarda la Story: se sube con una pequeña espera para juntar cambios
        onStorySaved: function(snapshot) {
            if (!user || !enabled) {
                return;
            }
            pendingSnapshot = snapshot;
            clearTimeout(pushTimer);
            pushTimer = setTimeout(function() {
                push(pendingSnapshot);
                pendingSnapshot = null;
            }, PUSH_DELAY_MS);
        },
        renderAccount: function(container) {
            if (!configured) {
                return;
            }
            var box = document.createElement("div");
            box.className = "cloud-account";
            var text = document.createElement("p");
            text.className = "cloud-account-text";
            var button = document.createElement("button");
            button.type = "button";
            button.className = "wizard-choice cloud-account-button";
            if (user && !enabled) {
                if (checking) {
                    return;
                }
                text.textContent = "Enter your invite code to save your career online.";
                var form = document.createElement("form");
                form.className = "cloud-account-form";
                var input = document.createElement("input");
                input.type = "text";
                input.className = "cloud-account-input";
                input.autocomplete = "off";
                input.setAttribute("aria-label", "Invite code");
                input.placeholder = "Invite code";
                button.type = "submit";
                button.textContent = "Unlock";
                form.addEventListener("submit", function(event) {
                    event.preventDefault();
                    redeemInvite(input.value);
                });
                var signOutButton = document.createElement("button");
                signOutButton.type = "button";
                signOutButton.className = "wizard-choice cloud-account-button";
                signOutButton.textContent = "Sign out";
                signOutButton.addEventListener("click", signOut);
                form.appendChild(input);
                form.appendChild(button);
                box.appendChild(text);
                box.appendChild(form);
                box.appendChild(signOutButton);
                if (status) {
                    var codeNote = document.createElement("p");
                    codeNote.className = "cloud-account-status";
                    codeNote.textContent = status;
                    box.appendChild(codeNote);
                }
                container.appendChild(box);
                return;
            }
            if (user) {
                text.textContent = "Career synced · " + (user.email || "Google account");
                button.textContent = "Sign out";
                button.addEventListener("click", signOut);
            } else {
                text.textContent = "Sign in to keep your career on every device.";
                button.textContent = "Sign in with Google";
                button.addEventListener("click", signIn);
            }
            box.appendChild(text);
            box.appendChild(button);
            if (status) {
                var note = document.createElement("p");
                note.className = "cloud-account-status";
                note.textContent = status;
                box.appendChild(note);
            }
            container.appendChild(box);
        }
    };

    init();
    // motor.js dibuja el inicio antes de que cargue este archivo: se vuelve a dibujar para que aparezca la cuenta
    rerenderHomeIfOpen();
})();
