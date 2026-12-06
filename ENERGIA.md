# Criterio de energía de los jugadores

La energía de cada jugador no se escribe a mano: sale de su **rol** (`tier`) y de la tabla
`window.energyRules` que está al final de `teams.js`. Para cambiar el criterio se edita esa tabla
(o se agrega un ajuste por liga) y el cambio vale para todos los jugadores al recargar el juego.

## Idea

- La diferencia entre equipos está en **cuántas figuras y estrellas** tienen, no en el piso.
- La masa (titulares y suplentes comunes) es **igual en todas las ligas**: un mitad de tabla de
  España y uno de Argentina quedan casi parejos.
- Referencia: Boca o River le ganan al Real Madrid más o menos 2 de cada 10 partidos.

## Roles

| Rol | Energía | Quién |
|---|---|---|
| `estrella` | 9 | Estrella mundial. Muy pocas en todo el juego (hoy 13). |
| `figura` | 8 | La figura de su club. Boca, River o Flamengo tienen 1 o 2; los grandes de Europa, varias además de sus estrellas. |
| `titular` | 7 | Titular común, en cualquier liga. Es el valor por defecto de `lineup`. |
| `suplente` | 6 | Suplente común, en cualquier liga. Es el valor por defecto de `substitutes`. |
| `relleno` | 5 | Solo en equipos chicos (hoy no hay ninguno). |

### Figuras en ligas menores

En las ligas menores (hoy Argentina, Brasil y Japón) el 8 es raro. Solo es `figura`:

- quien volvió de Europa después de haber sido muy bueno allá (Paredes, Di María, Ángel Correa,
  Muslera, Paquetá, Depay, Lucas Moura, Haller; también los veteranos Otamendi, Montiel, Acuña,
  Ascacibar, Thiago Silva, Hulk, Jorginho, Alex Sandro, Danilo, Coutinho, Felipe Anderson y Tolói), o
- un caso excepcional para su contexto, del tipo Riquelme en Boca o Neymar en Santos antes de irse
  a Europa (hoy Arrascaeta y Neymar).

La figura "normal" de un club de liga menor (por ejemplo Campaz en Central) es `titular` (7).
En las ligas europeas, la figura de cada club sí es `figura`.

El 4 queda para el motor: un titular lesionado o fuera de su posición juega con 4.

## Cómo se marca en `teams.js`

- Un jugador **sin** `tier` toma el rol por defecto de su grupo (`titular` o `suplente`).
- Solo se escribe `tier` en las excepciones: `tier: "estrella"`, `"figura"` o `"relleno"`
  (también se puede forzar `"titular"` en un suplente fuerte o `"suplente"` en un titular flojo).
- Los equipos de región `especial` (Sega) no usan roles: conservan su `energy` fija.

## Ajustes posibles sin tocar jugadores

- Cambiar un número de `tiers` (por ejemplo, `titular: 6`).
- Ajuste por liga en `regionOffset`, que se suma a la tabla. Ejemplo: `{ japon: -1 }` baja un
  punto a todos los japoneses, incluidas sus figuras.
- `min` y `max` acotan el resultado (hoy 4 y 9).
