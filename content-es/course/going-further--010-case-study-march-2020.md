---
title: "Caso práctico: la carrera por el efectivo de marzo de 2020"
module: going-further
order: 10
summary: En marzo de 2020 casi todo cayó a la vez, incluso activos considerados seguros. Qué ocurrió y qué enseña sobre correlación y liquidez.
date: 2026-11-22
needs: volume-and-liquidity
---

Imagina que necesitas dinero mañana. Tienes dos activos. Para uno ya hay compradores. El otro podría tardar un mes en venderse. ¿Cuál venderías primero? Tenlo en cuenta al leer lo que pasó en marzo de 2020.

<div data-lab="cash"></div>

## Qué ocurrió

A principios de 2020, la pandemia de COVID-19 causó una disrupción generalizada y una «incertidumbre sin precedentes», como la describió más tarde un comité asesor del Tesoro. Los confinamientos de empresas y gobiernos llegaron en marzo. La volatilidad se disparó, los diferenciales de crédito se ampliaron y las acciones cayeron rápido.

Entonces ocurrió algo menos esperado. Los informes oficiales describen una **«carrera por el efectivo» (dash for cash)**: una amplia gama de inversores intentó conseguir efectivo al mismo tiempo y vendió incluso activos muy seguros para lograrlo. Un informe del personal del Tesoro de EE. UU. dice que en marzo de 2020 el mercado de bonos del gobierno estadounidense, normalmente el más profundo y seguro del mundo, sufrió una **disrupción significativa**, y que la liquidez del mercado se deterioró al aumentar la presión vendedora.

El **18 de marzo de 2020** la Reserva Federal, con la aprobación del Secretario del Tesoro, intervino con un apoyo de emergencia, según un informe del Grupo de Trabajo del Presidente sobre los Mercados Financieros.

```viz
{
 "type": "chart",
 "padRight": 18,
 "compact": {
  "padLeft": 52,
  "marks": [
   {
    "x": "2020-02-19",
    "y": 3386,
    "dir": "down",
    "len": 12,
    "label": "19 feb: récord 3386",
    "anchor": "start",
    "step": 1
   },
   {
    "x": "2020-03-23",
    "y": 2237,
    "dir": "up",
    "len": 16,
    "label": "23 mar: 2237 (−33,9 %)",
    "anchor": "start",
    "tone": "loss",
    "step": 2
   }
  ]
 },
 "title": "El S&P 500 real, de febrero a mayo de 2020",
 "alt": "Cierres diarios del S&P 500 del 3 de febrero al 29 de mayo de 2020. Un cierre récord de 3386 el 19 de febrero, una caída hasta 2237 el 23 de marzo, un 33,9 % menos, y después una recuperación parcial hasta unos 3044 el 29 de mayo.",
 "yLabel": "Puntos del índice",
 "y": {
  "min": 2000,
  "max": 3600,
  "ticks": 5
 },
 "series": [
  {
   "kind": "line",
   "data": [
    ["2020-02-03", 3249],
    ["2020-02-04", 3298],
    ["2020-02-05", 3335],
    ["2020-02-06", 3346],
    ["2020-02-07", 3328],
    ["2020-02-10", 3352],
    ["2020-02-11", 3358],
    ["2020-02-12", 3379],
    ["2020-02-13", 3374],
    ["2020-02-14", 3380],
    ["2020-02-18", 3370],
    ["2020-02-19", 3386],
    ["2020-02-20", 3373],
    ["2020-02-21", 3338],
    ["2020-02-24", 3226],
    ["2020-02-25", 3128],
    ["2020-02-26", 3116],
    ["2020-02-27", 2979],
    ["2020-02-28", 2954],
    ["2020-03-02", 3090],
    ["2020-03-03", 3003],
    ["2020-03-04", 3130],
    ["2020-03-05", 3024],
    ["2020-03-06", 2972],
    ["2020-03-09", 2747],
    ["2020-03-10", 2882],
    ["2020-03-11", 2741],
    ["2020-03-12", 2481],
    ["2020-03-13", 2711],
    ["2020-03-16", 2386],
    ["2020-03-17", 2529],
    ["2020-03-18", 2398],
    ["2020-03-19", 2409],
    ["2020-03-20", 2305],
    ["2020-03-23", 2237],
    ["2020-03-24", 2447],
    ["2020-03-25", 2476],
    ["2020-03-26", 2630],
    ["2020-03-27", 2541],
    ["2020-03-30", 2627],
    ["2020-03-31", 2585],
    ["2020-04-01", 2470],
    ["2020-04-02", 2527],
    ["2020-04-03", 2489],
    ["2020-04-06", 2664],
    ["2020-04-07", 2659],
    ["2020-04-08", 2750],
    ["2020-04-09", 2790],
    ["2020-04-13", 2762],
    ["2020-04-14", 2846],
    ["2020-04-15", 2783],
    ["2020-04-16", 2800],
    ["2020-04-17", 2875],
    ["2020-04-20", 2823],
    ["2020-04-21", 2737],
    ["2020-04-22", 2799],
    ["2020-04-23", 2798],
    ["2020-04-24", 2837],
    ["2020-04-27", 2878],
    ["2020-04-28", 2863],
    ["2020-04-29", 2940],
    ["2020-04-30", 2912],
    ["2020-05-01", 2831],
    ["2020-05-04", 2843],
    ["2020-05-05", 2868],
    ["2020-05-06", 2848],
    ["2020-05-07", 2881],
    ["2020-05-08", 2930],
    ["2020-05-11", 2930],
    ["2020-05-12", 2870],
    ["2020-05-13", 2820],
    ["2020-05-14", 2852],
    ["2020-05-15", 2864],
    ["2020-05-18", 2954],
    ["2020-05-19", 2923],
    ["2020-05-20", 2972],
    ["2020-05-21", 2949],
    ["2020-05-22", 2955],
    ["2020-05-26", 2992],
    ["2020-05-27", 3036],
    ["2020-05-28", 3030],
    ["2020-05-29", 3044]
   ],
   "tone": "ink",
   "step": 1,
   "breaks": [11, 34]
  }
 ],
 "marks": [
  {
   "x": "2020-02-19",
   "y": 3386,
   "dir": "down",
   "len": 12,
   "label": "19 feb: récord 3386",
   "anchor": "start",
   "step": 1
  },
  {
   "x": "2020-03-18",
   "y": 2398,
   "dir": "up",
   "len": 44,
   "label": "18 mar: entra la Fed",
   "anchor": "end",
   "tone": "blue",
   "step": 2
  },
  {
   "x": "2020-03-23",
   "y": 2237,
   "dir": "up",
   "len": 16,
   "label": "23 mar: 2237 (−33,9 %)",
   "anchor": "start",
   "tone": "loss",
   "step": 2
  }
 ],
 "steps": [
  {
   "note": "**19 de febrero de 2020:** el índice cierra en récord, 3386."
  },
  {
   "note": "**23 sesiones después**, el 23 de marzo, cierra en 2237: **−33,9 %**."
  },
  {
   "note": "El 29 de mayo vuelve a estar cerca de 3044, aún por debajo del récord de febrero."
  }
 ],
 "caption": "Nadie tenía esta caída en el calendario. Quien operaba con poco tamaño y un límite de pérdidas podía aguantarla. Quien iba apalancado podía verse obligado a vender cerca del mínimo.",
 "provenance": {
  "sources": "@sp500-daily-2020",
  "note": "Cierres diarios, redondeados."
 }
}
```

## Por qué le importa a un trader

1. **Las correlaciones se disparan en una crisis.** Cosas que normalmente se mueven distinto cayeron juntas, porque todos querían efectivo. La diversificación ayudó menos de lo que la gente esperaba (mira la lección de diversificación).
2. **La liquidez puede desaparecer.** Incluso un mercado enorme y seguro se volvió difícil de operar durante un tiempo. En un mercado más fino, los diferenciales se ensanchan y el deslizamiento crece (mira las lecciones de tipos de orden y de volumen).
3. **«Seguro» es relativo.** El efectivo y las letras del gobierno a corto plazo eran a lo que la gente recurría. Casi todo lo demás se vendió por ellos.
4. **Los movimientos rápidos atraviesan los stops.** En días extremos, los precios pueden saltar más allá de tu stop.
5. **Los eventos programados y los no programados importan.** Nadie tenía este en un calendario.

## Qué se hizo bien y qué mal

Los traders con tamaño pequeño y un límite de pérdida sobrevivieron para seguir operando. Los apalancados, o los que tenían posiciones que no sabían explicar, fueron los obligados a vender en el peor momento.

## Preguntas para hacerte

- Si todo lo que tengo cayera junto la semana que viene, ¿cuánto perdería?
- ¿Qué haría si no pudiera salir en mi stop?
- ¿Sé lo que poseo y por qué?

## Lo que este caso no puede decirte

No dice que las caídas se puedan predecir, ni que toda caída se recupere como esta. Los eventos posteriores difieren. Solo muestra cuánto importan la correlación y la liquidez cuando llega el estrés.

## Fuentes

- US Treasury, *Recent Disruptions and Potential Reforms in the U.S. Treasury Market: A Staff Progress Report* (home.treasury.gov).
- President's Working Group on Financial Markets, *Report on Options for Money Market Funds*, dic. 2020 (home.treasury.gov).
- Presentación del Treasury Borrowing Advisory Committee sobre el estrés en los mercados del Tesoro (home.treasury.gov).

## Compruébalo tú

<details><summary>1. ¿Qué es una «carrera por el efectivo»?</summary><p>Una carrera generalizada de los inversores por conseguir efectivo, vendiendo incluso activos muy seguros para ello.</p></details>

<details><summary>2. ¿Por qué ayudó la diversificación menos de lo esperado?</summary><p>Muchos activos se vendieron a la vez, así que las correlaciones subieron.</p></details>

<details><summary>3. ¿Qué le ocurrió a la liquidez en el mercado del Tesoro?</summary><p>Se deterioró, y el mercado sufrió una disrupción significativa.</p></details>

<details><summary>4. ¿Por qué sufren más los traders apalancados en eventos como este?</summary><p>Pueden verse obligados a vender a malos precios cuando se reclaman los márgenes.</p></details>

<details><summary>5. ¿Muestra este caso que las caídas se pueden predecir?</summary><p>No. Muestra cómo ser menos frágil cuando llega una.</p></details>

## Pruébalo (sin dinero real)

Escribe un párrafo de «plan de estrés»: qué harías si todas tus posiciones cayeran juntas en un día y cuánto podrías perder.

**Idea clave:** En una crisis real, las correlaciones se disparan y la liquidez se seca. Tamaño pequeño y sin apalancamiento es lo que te mantiene en el juego.
