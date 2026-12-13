---
title: "FOMO: el miedo a quedarse fuera"
module: the-traders-mind
order: 110
summary: Por qué ver correr un precio sin ti duele tanto, qué empuja a hacer a la gente y tres hábitos sencillos que le quitan el aguijón.
date: 2026-11-21
needs: a-pre-trade-checklist
section: Protect yourself
---

Un activo de tu lista sube un 35 %. No compraste. Sientes que acabas de perder dinero. Antes de tomar una decisión, comprueba qué ha cambiado en tu cuenta.

<div data-lab="fomo"></div>

## Una palabra primero

**FOMO** (fear of missing out, miedo a quedarse fuera) es el impulso ansioso de lanzarte a algo porque se mueve y otras personas parecen ganar dinero sin ti.

## Cómo se siente

Llevas un tiempo mirando una moneda. No compraste. Hoy sube un 20 %, luego un 35 %. Tu feed está lleno de gente celebrando. Algo en tu pecho dice: **ahora, antes de que sea tarde**.

Esa sensación es normal. Casi todos los traders la conocen. El problema es a qué te empuja.

## Cómo puede influir el FOMO en tus decisiones

- **Comprar tras un gran movimiento**, a menudo cerca de un máximo a corto plazo, porque es cuando la sensación es más fuerte.
- **Saltarse el plan.** Sin setup, sin stop claro, solo «entrar».
- **Operar demasiado grande**, para «compensar» las ganancias ya perdidas.
- **Elegir un stop demasiado amplio** (o ninguno), porque el precio se mueve muy rápido.

Cada una de esas cosas rompe una regla de los tres primeros módulos.

> **Ejemplo hipotético.** Una moneda inventada, un principiante inventado.

La moneda pasa de 1,00 $ a 1,60 $ en dos días. El principiante compra a 1,55 $ sin stop. Dos días después vuelve a 1,20 $. Eso es una pérdida del −23 % en una operación que nunca tuvo plan, hecha por una sensación.

```viz
{
 "type": "chart",
 "x": "index",
 "xTicks": [],
 "padRight": 18,
 "title": "Comprar la sensación",
 "alt": "Animación de la moneda inventada: sube de 1,00 $ a 1,60 $ en dos días. El principiante compra a 1,55 $ sin stop. Dos días después vuelve a estar en 1,20 $, una pérdida del 23 %.",
 "y": {
  "min": 0.8,
  "max": 1.8,
  "unit": "$",
  "tickDecimals": 2,
  "ticks": 6
 },
 "series": [
  {
   "kind": "line",
   "data": [
    [0, 1.0],
    [1, 1.08],
    [2, 1.15],
    [3, 1.27],
    [4, 1.36],
    [5, 1.48],
    [6, 1.6],
    [7, 1.55],
    [8, 1.47],
    [9, 1.38],
    [10, 1.33],
    [11, 1.24],
    [12, 1.2]
   ],
   "tone": "ink",
   "step": 1,
   "breaks": [7]
  }
 ],
 "marks": [
  {
   "x": 7,
   "y": 1.55,
   "dir": "down",
   "len": 12,
   "label": "Compra a 1,55 $, sin stop",
   "anchor": "start",
   "tone": "blue",
   "step": 2
  },
  {
   "x": 12,
   "y": 1.2,
   "dir": "up",
   "len": 16,
   "label": "1,20 $: −23 %",
   "anchor": "end",
   "tone": "loss",
   "step": 3
  }
 ],
 "steps": [
  {
   "note": "**Dos días:** de 1,00 $ a 1,60 $. Todo el mundo parece ganar."
  },
  {
   "note": "**La sensación llega al máximo:** el principiante compra a 1,55 $, sin plan y sin stop."
  },
  {
   "note": "**Dos días después:** 1,20 $. **−23 %** en una operación que nunca tuvo plan."
  }
 ],
 "provenance": {
  "constructed": true,
  "text": "Ejemplo construido: los precios son inventados."
 }
}
```

## Por qué es tan fuerte

Ver una ganancia que no conseguiste puede sentirse como una **pérdida**, aunque no hayas perdido nada. Las redes sociales lo empeoran: ves publicar a los ganadores, no a quienes compraron tarde o perdieron. Y el precio se mueve rápido, lo que hace que esperar parezca arriesgado, aunque *no operar* no cuesta nada.

## Tres hábitos que ayudan

**1. Ponle nombre.** Cuando sientas el impulso, di «esto es FOMO». Nombrar una emoción hace más fácil observarla en lugar de obedecerla.

**2. Pasa la lista de todos modos** (mira la lección de la lista previa a la operación en Construir un sistema). Si es una operación real, pasará las seis puertas. Si no puedes colocar un stop o la relación beneficio/riesgo es mala porque el precio ya corrió, la lista te da un «no» tranquilo.

**3. Recuerda que siempre hay otra operación.** Los mercados abren cada día. Perder un movimiento no te cuesta nada. Perseguirlo puede costar mucho.

## Errores comunes

- Comprar tras un gran movimiento porque no soportas quedarte fuera.
- Saltarte el stop para entrar rápido.
- Aumentar el tamaño para «compensar» ganancias perdidas.

## Profundiza

<details><summary>Por qué lo alimentan las redes sociales</summary><p>Los feeds muestran ganancias y esconden pérdidas. Ves a los ganadores celebrando y no a los muchos que perdieron, lo que hace que quedarse fuera se sienta peor de lo que es.</p></details>

## Compruébalo tú

<details><summary>1. Una moneda sube un 40 % hoy y no compraste. Sientes que tienes que entrar ya. ¿Qué es eso?</summary><p>FOMO. Una sensación normal, pero no es información sobre si la operación es buena.</p></details>

<details><summary>2. ¿Por qué lleva a menudo el FOMO a comprar cerca de un máximo?</summary><p>Porque el impulso es más fuerte justo después de un gran movimiento, que suele ser cuando ya ha ocurrido gran parte de él.</p></details>

<details><summary>3. ¿Qué te cuesta realmente perder un movimiento?</summary><p>Nada. No perdiste dinero. Solo se siente como una pérdida.</p></details>

<details><summary>4. Te perdiste una moneda que subió un 40 %. ¿Cuánto perdiste?</summary><p>Nada. Tu dinero está donde estaba.</p></details>

<details><summary>5. ¿Cuál es el primero de los tres hábitos?</summary><p>Ponle nombre: «Esto es FOMO».</p></details>

## Pruébalo (sin dinero real)

Durante la próxima semana, cada vez que sientas el impulso de lanzarte a algo porque se mueve, anota: qué, el precio y «FOMO». Una semana después, mira esos precios. Fíjate en cuántas te alegras de no haber perseguido.

```practice
{
 "id": "mind-fomo-log",
 "title": "Ponle nombre a un impulso de perseguir",
 "intro": "La próxima vez que sientas el impulso de lanzarte a algo porque se mueve, rellena esto antes de hacer nada. Una semana después, vuelve y rellena la última casilla.",
 "fields": [
  {
   "key": "what",
   "type": "text",
   "label": "¿Qué se está moviendo?"
  },
  {
   "key": "price",
   "type": "number",
   "label": "Su precio cuando sentí el impulso",
   "unit": "$",
   "step": "any"
  },
  {
   "key": "feel",
   "type": "text",
   "label": "Qué siento, en pocas palabras"
  },
  {
   "key": "later",
   "type": "number",
   "label": "Su precio una semana después",
   "unit": "$",
   "hint": "Rellénalo cuando vuelvas.",
   "step": "any"
  }
 ],
 "revisit": {
  "days": 7,
  "prompt": "Mira el precio ahora y rellena la última casilla. ¿Te alegras de no haberlo perseguido?"
 }
}
```

**Idea clave:** El FOMO es una sensación, no una señal. Ponle nombre, pasa tu lista y recuerda que perder un movimiento no cuesta nada.
