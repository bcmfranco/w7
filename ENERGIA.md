# Criterio de energía de los jugadores

La energía de cada jugador no se escribe a mano: sale de su **rol** (`tier`) y de la tabla
`window.energyRules` que está al final de `teams.js`. Para cambiar el criterio se edita esa tabla
(o se agrega un ajuste por liga) y el cambio vale para todos los jugadores al recargar el juego.

## Idea

- La diferencia entre equipos está en **cuántas figuras y estrellas** tienen, no en el piso.
- La masa (titulares y suplentes comunes) es **igual en todas las ligas**: un mitad de tabla de
  España y uno de Argentina quedan casi parejos.
- Dentro de cada plantel tiene que haber mezcla (8/7/6/5) para que los cambios importen: en cada
  equipo, unos 3 a 6 titulares flojos son `rotacion` (6), y en ligas menores el banco flojo es
  `relleno` (5).
- Referencia: Boca o River le ganan al Real Madrid más o menos 2 de cada 10 partidos.

## Roles

| Rol | Energía | Quién |
|---|---|---|
| `estrella` | 9 | Estrella mundial. Muy pocas en todo el juego (hoy 13). |
| `figura` | 8 | La figura de su club. Boca, River o Flamengo tienen 1 o 2; los grandes de Europa, varias además de sus estrellas. |
| `titular` | 7 | Titular que pesa en su equipo, en cualquier liga. Es el valor por defecto de `lineup`. |
| `rotacion` | 6 | Suplente común o titular flojo. Es el valor por defecto de `substitutes`. |
| `relleno` | 5 | Relleno del banco, solo en ligas menores (Argentina, Brasil, Japón). En Europa no se usa. |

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

- Un jugador **sin** `tier` toma el rol por defecto de su grupo (`titular` o `rotacion`).
- Solo se escribe `tier` en las excepciones: `"estrella"`, `"figura"`, `"rotacion"` en un titular
  flojo, `"relleno"` en el banco flojo o `"titular"` en un suplente fuerte.
- Los equipos de región `especial` (Sega) no usan roles: conservan su `energy` fija.

## Ajustes posibles sin tocar jugadores

- Cambiar un número de `tiers` (por ejemplo, `titular: 6`).
- Ajuste por liga en `regionOffset`, que se suma a la tabla. Ejemplo: `{ japon: -1 }` baja un
  punto a todos los japoneses, incluidas sus figuras.
- `min` y `max` acotan el resultado (hoy 4 y 9).

## Precio de los jugadores (Wen)

La moneda del mercado de pases es el **Wen** (`w`). El precio sale solo de la energía y se duplica
con cada punto. Es una constante única (`window.storyPlayerPrices` en `match-config.js`), no un
atributo de cada jugador.

| Energía | Precio |
|---|---|
| 4 | 5w |
| 5 | 10w |
| 6 | 20w |
| 7 | 40w |
| 8 | 80w |
| 9 | 160w |

Al precio por energía se le aplica un multiplicador por posición (`byPosition`, misma constante) y
se redondea al Wen entero (`window.getStoryPlayerPrice(energía, posición)`):

| Posición | Multiplicador |
|---|---|
| Delantero (A) | x1.15 |
| Arquero (Q) | x1.1 |
| Mediocampista (M) | x1.05 |
| Defensor (D) | x1 |

Ejemplo: un delantero de 9 vale 160 x 1.15 = 184w.

## Premios por competencia (Wen)

Los partidos no dan Wen: solo las competencias, según hasta dónde llegó el club. Constante
`window.storyCompetitionPrizes` en `match-config.js`.

| Liga | 8.º | 7.º | 6.º | 5.º | 4.º | 3.º | 2.º | Campeón |
|---|---|---|---|---|---|---|---|---|
| | 0 | 0 | 20 | 20 | 50 | 50 | 50 | 100 |

| Home Cup | Afuera en cuartos | Afuera en semis | Finalista | Campeón |
|---|---|---|---|---|
| | 0 | 10 | 20 | 40 |

| Champions Cup | No clasificó | 4.º de grupo | 3.º de grupo (baja a la Constellation) | Afuera en cuartos | Afuera en semis | Finalista | Campeón |
|---|---|---|---|---|---|---|---|
| | 0 | 0 | 0 | 25 | 50 | 100 | 200 |

| Constellation Cup | No la juega | Afuera en 1.ª ronda | Afuera en cuartos | Afuera en semis | Finalista | Campeón |
|---|---|---|---|---|---|---|
| | 0 | 0 | 0 | 25 | 50 | 100 |
