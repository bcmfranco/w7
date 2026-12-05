# Paper Soccer 2

Segunda versión de **Paper Soccer**, un juego de fútbol por turnos con dados que corre en el navegador.
Parte del juego terminado (repo `w6`, commit `61013e4`) y lo reutiliza como base, pero es un juego nuevo:
otros equipos, otros modos de torneo, otra complejidad y otro estilo.

> **Completar antes de empezar:** la visión de la versión 2 (sección "Qué cambia").

## Cómo trabajar conmigo

- Responder siempre en **español** (rioplatense). La interfaz del juego va en **inglés**.
- **No abrir la vista previa del navegador** para verificar cambios, salvo que lo pida. Verificar con
  `node --check` y scripts de Node, y decir qué no se pudo ver en pantalla.
- Si digo "no toques el código todavía" o "antes de codear", primero proponer o mostrar un boceto.
- **Commit solo cuando lo pida.**
- Cambios chicos y enfocados; no reescribir lo que funciona.

## Qué se mantiene (base de la versión 1)

Vanilla JS, sin build ni dependencias. Se abre `index.html` directo.

| Archivo | Qué tiene |
|---|---|
| `index.html` | Todo el CSS (tokens de tema en `:root` y `:root[data-theme="dark"]`), el markup y scripts chicos inline (pestañas mobile, botón Pause, pantalla 0). |
| `motor.js` | El motor: estado global, wizard previo al partido, jugadas, dados, reloj, crónica, stats, copas, Vault, guardado, gestos sobre la cancha. |
| `match.js` | Controlador del partido y reglas de la computadora (`computerRules`: pesos por línea, cambios). |
| `match-config.js` | Formatos y competiciones (amistoso, copas de todos contra todos y de eliminación, regiones permitidas). |
| `teams.js` | Equipos en `window.gameTeams`: `id`, `name`, `region`, `jersey` (colores en `hsl`), `strategy` (formación), `lineup` y `substitutes` con `key`, `name`, `position` (Q/D/M/A) y `energy`. |

### Conceptos clave del motor

- **Wizard** (`wizardStep`): 0 inicio, 1 controles, 2 equipos, 3 hub previo (alineaciones, camisetas,
  opciones), 4 alineaciones, 5 selección de equipos de copa, 6 lista de copas, 7 Vault, 8 Save / Load.
- **Jugadas** (`activeAction`): duelos de dados (energía + dado). `swapRolesToReceiver` invierte roles
  cuando gana el defensor. Las acciones están en `optionCatalog`.
- **Energía**: un titular lesionado o fuera de su posición natural juega con energía 4 (`syncPositionEnergy`).
- **Reloj**: cada jugada suma minutos pendientes (`passingTime`) que se aplican cuando la jugada termina
  (`flushPendingClock`), así el final del tiempo nunca corta una jugada.
- **Crónica** (`chronicle`): goles, tarjetas, lesiones, cambios; de ahí salen stats, expulsiones y lesiones.
- **Copas**: todos contra todos o eliminación directa, con pantalla 0 (`showCupTitleScreen`, dibujos en
  `CUP_TITLE_ART`) y pantalla de campeón (`showCupChampionScreen`).
- **Perfil** en `localStorage` (`w6.profile`): copa en curso, Vault y tema. Códigos de guardado en base 64
  con checksum (copa `W63`, perfil `W64`). Si cambian equipos o copas, revisar la compatibilidad de códigos.
- **Camisetas**: `colorsClash` / `suggestKits` detectan colores parecidos y sugieren la alternativa.
- **Gestos en la cancha**: capa SVG `.field-overlay` (flechas, arcos, chevrons, anillos), todo en el verde
  de acento.

## Directriz visual de la versión 1 (revisar para la 2)

- Metro minimalista en blanco y negro: plano, sin sombras ni bordes redondeados (salvo los dados).
- Verde de acento `#b3d334` (`--accent`): botones principales, íconos e indicadores.
- Los colores de cada equipo solo como acento (franjas, fondos de tarjetas de jugador).
- Modo día y noche con tokens CSS; todo color nuevo necesita su valor en ambos.

## Qué cambia en la versión 2

- **Equipos:** _(completar)_
- **Modos de torneo:** _(completar)_
- **Complejidad:** _(completar: reglas nuevas, más o menos acciones, etc.)_
- **Estilo visual:** _(completar)_
