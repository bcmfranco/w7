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
