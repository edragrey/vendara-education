---
title: "Futuros y opciones, en palabras sencillas"
module: how-markets-work
order: 95
summary: Los futuros y las opciones son contratos basados en un precio, no el activo en sí. Qué es cada uno, por qué se usan y por qué las opciones no son para principiantes.
date: 2026-11-27
needs: crypto-stocks-and-commodities, going-long-and-short
---

Imagina que hoy te comprometes a comprar un barril de petróleo el mes que viene por 80 dólares. Ahora imagina pagar una pequeña cantidad para poder decidir si lo compras a ese precio. Si el petróleo baja a 70, la diferencia entre compromiso y elección importa.

<div data-lab="contract"></div>

## Dos palabras primero

- **Derivado:** un contrato basado en el precio de otro activo, como el petróleo, una acción o una moneda.
- **Contrato:** un acuerdo con condiciones fijas. Operas el acuerdo, no el activo.

## Futuros

Un **futuro** es un acuerdo para comprar o vender algo a un precio fijo en una fecha fija. No hace falta recibir la entrega; la mayoría de los traders cierra el contrato antes de que termine y se queda con el beneficio o la pérdida.

> **Ejemplo hipotético.** Un futuro de petróleo dice «compra 1000 barriles a 80 $ el último día del mes que viene». Si el petróleo sube a 90 $, el contrato ha ganado 10 $ por barril, es decir 10 000 $. Si baja a 70 $, ha perdido lo mismo. Ambas partes están **obligadas** a liquidar.

¿Para qué se usan?
- **Cobertura:** un agricultor puede fijar el precio de la cosecha; una aerolínea, el del combustible.
- **Especulación:** los traders apuestan a que el precio sube o baja, a menudo con apalancamiento.

En cripto, la versión habitual es el **futuro perpetuo**, que no tiene fecha de fin. Tiene pagos de financiación y riesgos de liquidación, que se explican en las lecciones sobre apalancamiento.

## Opciones

Una **opción** te da el **derecho, pero no la obligación**, de comprar o vender a un precio fijo antes de una fecha fija.

- Una **call** es el derecho a comprar.
- Una **put** es el derecho a vender.
- Pagas una cuota llamada **prima** para obtener ese derecho.

> **Ejemplo hipotético.** Una call cuesta 2 dólares por acción y permite comprar a 50. Al vencimiento, si la acción vale 60, ese derecho vale 10 dólares por acción. Descuenta la prima de 2 y quedan 8 de ganancia. Si vale 50 o menos, la opción vence sin valor y se pierden los 2 de prima. Dejamos fuera las comisiones.

Vender opciones es otra historia: el vendedor cobra la prima pero puede enfrentarse a pérdidas muy grandes.

```viz
{
 "type": "chart",
 "x": "index",
 "padRight": 18,
 "xTicks": [
  {
   "x": 45,
   "label": "45 $"
  },
  {
   "x": 50,
   "label": "50 $"
  },
  {
   "x": 55,
   "label": "55 $"
  },
  {
   "x": 60,
   "label": "60 $"
  }
 ],
 "xLabel": "Precio de la acción al vencer la opción",
 "title": "La call de 2 $ a 50 $, al vencer",
 "alt": "Ganancia o pérdida de la opción call hipotética al vencer. Por debajo de 50 $ pierde la prima de 2 $. Queda en cero a 52 $ y gana 8 $ a 60 $.",
 "y": {
  "min": -4,
  "max": 12,
  "unit": "$",
  "ticks": 5
 },
 "levels": [
  {
   "y": 0,
   "tone": "muted",
   "dash": false
  },
  {
   "y": -2,
   "tone": "loss",
   "label": "Lo máximo que pierdes: −2 $, la prima",
   "align": "left",
   "below": true
  }
 ],
 "series": [
  {
   "kind": "line",
   "data": [
    [45, -2],
    [50, -2],
    [60, 8]
   ],
   "tone": "blue"
  }
 ],
 "marks": [
  {
   "x": 52,
   "y": 0,
   "dir": "down",
   "len": 22,
   "label": "Sin ganar ni perder: 52 $",
   "anchor": "end"
  },
  {
   "x": 60,
   "y": 8,
   "dir": "down",
   "len": 20,
   "tone": "gain",
   "label": "+8 $ a 60 $",
   "anchor": "end"
  }
 ],
 "caption": "Comprar la call: la pérdida se limita a la prima, pero la acción tiene que moverse lo suficiente, a tiempo.",
 "provenance": {
  "math": true
 }
}
```

## Por qué las opciones no son para principiantes

- Dependen del precio, del tiempo **y** de la volatilidad, así que son difíciles de valorar.
- La mayoría de las opciones caducan sin valor, porque el movimiento que hace falta a menudo no llega a tiempo.
- Venderlas puede hacerte perder mucho más de lo que pones.

No necesitas opciones para ser un buen trader. Aprende bien primero el contado y las operaciones sencillas.

## Errores comunes

- Comprar opciones baratas y de vencimiento corto como «billetes de lotería» y llamarlo plan.
- Vender opciones por la prima sin entender el riesgo de pérdida.
- Tratar un futuro como si fuera poseer el activo. Puede liquidarse y puede terminar.

## Para ir más a fondo

<details><summary>¿Por qué los precios de los futuros difieren del contado?</summary><p>Un futuro para una fecha posterior suele cotizar algo por encima o por debajo del precio al contado. La diferencia refleja cosas como intereses y costes de almacenamiento. Aún no necesitas los detalles; solo saber que los dos precios están ligados pero no son idénticos.</p></details>

## Compruébalo tú

<details><summary>1. ¿Qué es un derivado?</summary><p>Un contrato cuyo valor viene del precio de otro activo.</p></details>

<details><summary>2. ¿Cuál es la diferencia entre un futuro y una opción?</summary><p>Un futuro es la obligación de operar a un precio fijo en una fecha. Una opción es un derecho, no una obligación.</p></details>

<details><summary>3. ¿Cuánto es lo máximo que puedes perder al comprar una opción?</summary><p>La prima que pagaste.</p></details>

<details><summary>4. ¿Qué es una call y qué es una put?</summary><p>Una call es el derecho a comprar a un precio fijo; una put, el derecho a vender.</p></details>

<details><summary>5. ¿Por qué es peligroso vender opciones para un principiante?</summary><p>Cobras una prima pequeña pero puedes enfrentarte a pérdidas muy grandes.</p></details>

## Pruébalo (sin dinero real)

Busca una cadena de opciones de una acción conocida en una web gratuita. Encuentra una call y una put. Anota la prima, el precio fijado y la fecha de vencimiento, y el movimiento que necesita el comprador de la call para llegar al punto de equilibrio.

**Idea clave:** Los futuros son obligaciones ligadas a un precio; las opciones son derechos por los que pagas. Ambos son herramientas para traders con experiencia, y ninguno hace falta para empezar.
