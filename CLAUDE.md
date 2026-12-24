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
- **Reloj**: cada jugada suma sus 3 minutos al empezar (`passingTime`) y se registra con ese minuto. La
  última de cada tiempo es la del 42 / 87 (102 / 117 en el alargue): cuando termina, `closePeriodIfOver`
  lleva el reloj a 45 / 90 y cierra el tiempo sin ofrecer otra jugada.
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
- **Estilo visual:** Metro minimalista con fotos tenues de fondo en menús; ver "Guía de estilo v2".

## Guía de estilo v2 (menús y pantallas fuera del partido)

Alcance: todo lo previo y posterior al partido (pantalla 0, wizard, hub, alineaciones, copas, Vault,
Save / Load, campeón). **La cancha y la pantalla de partido no cambian por ahora**; se ajustan de a poco
y aparte. Referencia visual: el lienzo "PS Argentina, bocetos de estética v2" (direcciones A y B).

**Base: Metro minimalista + fotos tenues de fondo**
- Plano: sin sombras, sin degradés decorativos, sin bordes redondeados (salvo los dados). Nada de
  Material Design: ni elevación, ni ripples, ni botones flotantes, ni tarjetas con sombra.
- Cada pantalla de menú puede tener **una** imagen de fondo (estadio, hinchada, cancha), siempre
  atenuada: en gris o casi gris, tapada por un velo del color del fondo para que se vea entre un 10 y un
  25 %. La imagen es ambiente, nunca información: el texto se tiene que leer igual sin ella.
- El velo va con un `linear-gradient` del token de fondo con alfa sobre la imagen; la zona donde hay
  texto queda más tapada que el resto. Contraste mínimo 4.5:1 sobre el peor punto de la foto.
- Las imágenes son locales (carpeta del repo), livianas (JPG, ancho ~1600 px) y sin build.

**Tipografía: mucho texto limpio**
- Una sola familia sans (la del sistema: Segoe UI / Helvetica / Arial); monoespaciada solo en la crónica.
- Jerarquía por tamaño y peso, no por color ni cajas: títulos grandes y livianos (300) o muy pesados
  (800) en minúscula, al estilo panorama de Metro; rótulos chicos en mayúscula con espaciado (`.15em`).
- Escala de referencia: título 84-128 px, nombre en tile 30-34 px, cuerpo 15-18 px, rótulo 13 px.
- Alinear todo a la izquierda sobre una grilla; aire generoso (padding de pantalla 48-64 px, gap 8 px
  entre tiles, 32-36 px entre bloques).

**Tiles y botones**
- Tiles rectangulares planos con fondo de superficie semitransparente (que deje ver apenas la foto):
  rótulo arriba, dato fuerte abajo. Un tile destacado puede ir invertido (fondo tinta, texto papel).
- Botones **autodescriptivos**: el texto dice exactamente qué pasa (`Kick off`, `Continue cup`,
  `Edit lineups`, `Load save code`), nunca `OK`, `Go` o solo un ícono. Si hay ícono, acompaña al texto.
- Un solo botón principal por pantalla, en verde de acento con texto oscuro y en mayúscula; los demás
  en superficie elevada. Altura mínima 44 px (táctil), principal 56-64 px.
- Navegación de secciones como texto plano, con la sección activa subrayada en verde.

**Color**
- Base en blanco y negro (tokens actuales de `:root` y modo noche). Verde `#b3d334` solo para la acción
  principal, la sección activa y los indicadores (minuto, estado "In progress").
- Los colores de cada equipo solo como franja (borde superior o lateral de su tile), nunca de fondo
  completo en menús.
- Modo día y noche se mantienen: cada token nuevo (velo, superficie translúcida) necesita ambos valores.

**Idioma**
- La interfaz va toda en **inglés**, en sentence case para botones y textos; mayúscula solo para el
  botón principal y los rótulos chicos.
