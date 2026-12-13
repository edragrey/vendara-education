---
title: Un pronóstico correcto aún puede hacerte perder dinero
module: survive-first
order: 10
summary: Un ejemplo inventado con números exactos, más uno real de 2020, que muestran por qué sobrevivir va antes que encontrar la operación perfecta.
date: 2026-11-19
needs: what-a-price-is
---

Imagina que compras una acción por 100 dólares. Baja a 65 y la vendes. Dos meses después llega a 150. Acertaste el pronóstico. ¿Qué pasó con tu dinero?

<div data-lab="recovery"></div>

## Un ejemplo sencillo

> **Ejemplo hipotético.** Esta acción es inventada, pero la aritmética es exacta.

1. Compras una acción a **100 $**, porque crees que va a **150 $**.
2. Primero, cae. Hasta **65 $**.
3. Te pones nervioso y vendes. Eso es una **pérdida del 35 %** (de 100 $ a 65 $).
4. Después la acción se recupera y sube exactamente hasta **150 $**.

| | Tu pronóstico | Tu operación |
| --- | --- | --- |
| Qué pasó | El precio llegó a 150 $ | Vendiste a 65 $ |
| Resultado | Acertado | **−35 %** |

Tu pronóstico fue correcto. Tu operación perdió dinero.

```viz
{
 "type": "chart",
 "x": "index",
 "xTicks": [],
 "padRight": 96,
 "compact": {
  "padRight": 84,
  "padLeft": 48
 },
 "title": "Pronóstico acertado, operación perdedora",
 "alt": "Animación del ejemplo hipotético: compras a 100 $ con la vista puesta en 150 $. El precio cae a 65 $ y vendes, una pérdida del 35 %. Después una línea discontinua muestra el precio subiendo hasta 150 $ sin ti.",
 "y": {
  "min": 40,
  "max": 160,
  "unit": "$",
  "ticks": 4
 },
 "levels": [
  {
   "y": 100,
   "tone": "blue",
   "label": "Compras: 100 $",
   "align": "left"
  },
  {
   "y": 150,
   "tone": "gain",
   "label": "Tu pronóstico: 150 $",
   "align": "left"
  }
 ],
 "series": [
  {
   "kind": "line",
   "data": [
    [0, 100],
    [1, 97],
    [2, 93],
    [3, 90],
    [4, 86],
    [5, 82],
    [6, 78],
    [7, 74],
    [8, 70],
    [9, 67],
    [10, 65]
   ],
   "tone": "ink",
   "step": 1
  },
  {
   "kind": "line",
   "data": [
    [10, 65],
    [11, 70],
    [12, 77],
    [13, 85],
    [14, 93],
    [15, 101],
    [16, 110],
    [17, 118],
    [18, 126],
    [19, 133],
    [20, 140],
    [21, 146],
    [22, 150]
   ],
   "tone": "muted",
   "dash": true,
   "step": 3,
   "end": "150 $",
   "endTone": "gain"
  }
 ],
 "marks": [
  {
   "x": 10,
   "y": 65,
   "dir": "up",
   "len": 22,
   "tone": "loss",
   "step": 2,
   "label": "Vendes a 65 $: −35 %"
  }
 ],
 "steps": [
  {
   "note": "Compras a **100 $**. El precio, en cambio, cae."
  },
  {
   "note": "A **65 $** te pones nervioso y vendes: **−35 %**."
  },
  {
   "note": "Después el precio sube hasta **150 $**. Tu pronóstico era correcto; tu operación ya estaba cerrada."
  }
 ],
 "provenance": {
  "constructed": true
 }
}
```

## Por qué recuperarse es más difícil de lo que parece

Las pérdidas y las ganancias no son simétricas. Si pierdes un 35 %, te quedan 65 $. Para volver a 100 $, esos 65 $ deben crecer 35 $, lo que es aproximadamente un **54 %**.

La regla es: **ganancia necesaria = pérdida ÷ (1 − pérdida)**. Para una pérdida del 35 %, es 0,35 ÷ 0,65 ≈ 0,54.

| Si pierdes | Necesitas ganar |
| --- | --- |
| 10 % | aproximadamente un 11 % |
| 25 % | aproximadamente un 33 % |
| 35 % | aproximadamente un 54 % |
| 50 % | 100 % |

<div class="calc" data-calc="loss-gain">
  <label for="loss-input">Pruébalo: si pierdo un <input id="loss-input" type="number" min="1" max="99" value="35" inputmode="numeric">%</label>
  <p class="calc-out">…necesito una ganancia de aproximadamente <strong data-out>54%</strong> para quedar en tablas.</p>
</div>

Cuanto mayor es la pérdida, más empinada se vuelve la subida de vuelta. Por eso los traders prudentes se preocupan tanto de mantener las pérdidas pequeñas.

## Esto no es solo teoría

En 2020, el S&P 500 (un índice de 500 grandes empresas estadounidenses) cayó de 3.386,15 el 19 de febrero a 2.237,40 el 23 de marzo. Eso es aproximadamente un **−34 % en cinco semanas**.

El 18 de agosto de 2020 cerró en un nuevo máximo histórico (3.389,78). Quien vendió en marzo y se quedó fuera se perdió un rebote de aproximadamente un **+51,5 %**.

*Fuente: S&P Dow Jones Indices a través de FRED (serie SP500). Índice de precios, no incluye dividendos.*

## Qué significa esto para ti

- Un buen pronóstico no te protege por sí solo. **El momento, el tamaño de tus pérdidas y tus emociones** importan tanto como él.
- Una gran pérdida puede sacarte del mercado en el peor momento.
- Por eso este módulo empieza por sobrevivir: mantener las pérdidas lo bastante pequeñas como para seguir en el juego.

## Errores comunes

- Juzgar una operación solo por si se cumplió tu pronóstico.
- Vender presa del pánico tras una caída y ver después cómo se cumple el pronóstico.
- Ignorar cómo una gran pérdida hace más empinada la subida de vuelta.

## Profundiza

<details><summary>Por qué los drawdowns son asimétricos</summary><p>Una pérdida de x % necesita una ganancia de x ÷ (1 − x) para recuperarse. Con un 10 % es aproximadamente un 11 %, con un 50 % es un 100 %, con un 80 % es un 400 %. Cuanto más profundo es el hoyo, más juegan las matemáticas en tu contra.</p></details>

## Compruébalo tú

<details><summary>1. Compras a 100 $, vendes presa del pánico a 80 $ y el precio llega después a tu objetivo de 130 $. ¿Fue correcto tu pronóstico? ¿Y tu operación?</summary><p>El pronóstico fue correcto. La operación perdió un 20 %. Tener razón y ganar dinero son cosas distintas.</p></details>

<details><summary>2. Tras una pérdida del 50 %, ¿qué ganancia necesitas para volver a donde empezaste?</summary><p>El 100 %. La mitad de tu dinero tiene que duplicarse.</p></details>

<details><summary>3. ¿Por qué este módulo empieza por sobrevivir en lugar de por encontrar buenas operaciones?</summary><p>Porque de las grandes pérdidas es difícil recuperarse y pueden sacarte en el peor momento. Mantener las pérdidas pequeñas te mantiene en el juego.</p></details>

<details><summary>4. ¿Qué ganancia necesita una pérdida del 20 % para volver a empatar?</summary><p>El 25 %. 100 baja a 80, y 80 debe subir 20 para volver a 100, que es el 25 % de 80.</p></details>

<details><summary>5. ¿Puedes acertar con la dirección y aun así perder dinero?</summary><p>Sí. La entrada, el tamaño, el stop y el momento deciden el resultado tanto como el pronóstico.</p></details>

## Pruébalo (sin dinero real)

Usa la calculadora de arriba para ver qué ganancia necesitarías tras una pérdida del 10 %, del 30 % y del 60 %. Anota las tres respuestas. Fíjate en lo rápido que suben los números.

**Idea clave:** Tener razón no es lo mismo que ganar dinero. La supervivencia va primero.
