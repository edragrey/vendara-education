---
title: Qué mueve un precio
module: read-the-market
order: 10
summary: Los precios se mueven cuando compradores o vendedores tienen más prisa. Estas son las principales cosas que cambian esa prisa, y por qué nadie puede conocerlas todas por adelantado.
date: 2026-11-21
section: The chart
needs: what-a-price-is
---

Una persona quiere cuatro acciones. Dos vendedores ofrecen una cada uno a 10 dólares. Otro ofrece dos a 11. La persona quiere las cuatro ya y acepta esos precios.

<div data-lab="book"></div>

## Por qué cambió el último precio

Bastó una persona para que la última operación pasara de 10 a 11 dólares. Lo decisivo fue cuántas acciones había a cada precio y qué precios aceptó pagar. En cada operación hay comprador y vendedor. Contar personas deja fuera el tamaño de las órdenes.

## Las fuerzas principales

**1. Noticias e información nueva.** Una empresa presenta resultados, un banco central cambia los tipos de interés, un exchange sufre un hackeo. La información nueva hace que la gente cambie de opinión sobre lo que vale algo.

**2. Dinero que entra o sale.** Cuando llega mucho dinero nuevo (por ejemplo, grandes fondos que empiezan a comprar), los precios tienden a subir. Cuando el dinero sale, tienden a bajar. Aquí importan los tipos de interés: cuando el ahorro seguro paga más, parte del dinero sale de lo más arriesgado.

**3. Oferta.** Sobre todo en cripto, las nuevas monedas que se liberan (desbloqueos, recompensas) añaden vendedores. Que las empresas emitan acciones nuevas hace lo mismo en las acciones. Más oferta necesita más compradores solo para mantener estable el precio.

**4. Liquidez.** Cuánto espera en el libro de órdenes. En un mercado fino una orden pequeña puede mover mucho el precio. En uno profundo apenas se mueve.

**5. Compras y ventas forzadas.** ¿Recuerdas las liquidaciones? Cuando muchos traders apalancados son cerrados a la vez, el exchange vende (o compra) por ellos, lo que empuja el precio más y puede desencadenar la siguiente oleada.

**6. Sentimiento.** Cómo se siente la gente. El miedo hace vender deprisa; la emoción hace comprar deprisa. Las historias y el humo (mira narrativas y ciclos de entusiasmo más adelante en este módulo) actúan a través de esto.

## Un día hipotético

> **Ejemplo hipotético.** Una moneda inventada en un día inventado.

1. Mañana: tranquila. Pocas órdenes, movimientos pequeños.
2. Noticia: un gran exchange dice que listará la moneda. Llegan muchos compradores. El precio salta un 15 %.
3. Tarde: los primeros compradores toman beneficios. Más vendedores. El precio devuelve la mitad.
4. Noche: una caída brusca desencadena una oleada de liquidaciones de largos apalancados. El precio baja otro 8 % en minutos y luego se estabiliza.

Cuatro fuerzas distintas en un día. Solo una de ellas era «noticias».

```viz
{
 "type": "chart",
 "x": "index",
 "xTicks": [],
 "padRight": 18,
 "title": "Un día hipotético, cuatro fuerzas",
 "alt": "Animación del día hipotético: una mañana tranquila en torno a 100 $, un salto del 15 % hasta 115 $ por la noticia de un listado, recogida de beneficios hasta unos 107,50 $ y después una ola de liquidaciones que lo baja un 8 %, hasta unos 99 $.",
 "y": {
  "min": 94,
  "max": 120,
  "unit": "$",
  "ticks": 5
 },
 "series": [
  {
   "kind": "line",
   "data": [
    [0, 100],
    [1, 100.4],
    [2, 99.8],
    [3, 100.2],
    [4, 100.1],
    [5, 108],
    [6, 113],
    [7, 115],
    [8, 112],
    [9, 109.5],
    [10, 107.5],
    [11, 108],
    [12, 107.5],
    [13, 104],
    [14, 99.5],
    [15, 99.2],
    [16, 99.6]
   ],
   "tone": "ink",
   "step": 1,
   "breaks": [4, 7, 12]
  }
 ],
 "steps": [
  {
   "note": "**Mañana:** pocas órdenes, movimientos pequeños."
  },
  {
   "note": "**Noticia:** un gran exchange listará la moneda. Llegan compradores: **+15 %**."
  },
  {
   "note": "**Tarde:** los primeros compradores recogen beneficios. Se devuelve la mitad del salto."
  },
  {
   "note": "**Noche:** una caída dispara liquidaciones de largos apalancados: **−8 %** en minutos."
  }
 ],
 "provenance": {
  "constructed": true
 }
}
```

## La parte honesta: nadie lo ve todo

Nunca conocerás todas las razones por las que se movió un precio. Los grandes fondos no anuncian sus órdenes. Las ventas forzadas no salen en las noticias. A menudo, las explicaciones de los titulares se escriben **después** del movimiento, para encajar con él.

Por eso este curso nunca te dice adónde irá un precio. Lo que **sí** puedes hacer es entender las fuerzas, fijarte en cuáles están activas y dimensionar tus operaciones (Sobrevive primero) para que equivocarte sea asumible.

## Errores comunes

- Buscar una sola causa para cada movimiento.
- Suponer que las noticias que ves son las que el mercado ya conocía.
- Tratar una buena explicación a posteriori como una predicción.

## Profundiza

<details><summary>Las expectativas ya están descontadas</summary><p>Los precios suelen moverse cuando la realidad difiere de lo que el mercado esperaba, no cuando ocurre algo simplemente bueno o malo. Por eso ocurre lo de «buena noticia, el precio baja».</p></details>

## Compruébalo tú

<details><summary>1. Un precio sube con fuerza sin ninguna noticia. ¿Es posible?</summary><p>Sí. Un gran comprador, un libro de órdenes fino o compras forzadas de traders apalancados pueden mover los precios sin ningún titular.</p></details>

<details><summary>2. ¿Por qué podría empujar un precio a la baja la liberación de muchas monedas nuevas?</summary><p>Más oferta significa más posibles vendedores. Hacen falta más compradores solo para mantener el precio donde está.</p></details>

<details><summary>3. Lees un titular que explica exactamente por qué cayó el mercado. ¿Deberías fiarte por completo?</summary><p>Trátalo como una posible razón. Muchas explicaciones se escriben tras el movimiento, y algunas fuerzas, como las grandes órdenes o las liquidaciones, rara vez salen en las noticias.</p></details>

<details><summary>4. Nombra dos fuerzas que mueven los precios.</summary><p>Por ejemplo, las noticias, los datos programados, la oferta y la demanda, el sentimiento y las grandes órdenes.</p></details>

<details><summary>5. ¿Por qué planificar para equivocarte?</summary><p>Nunca puedes ver todas las fuerzas, así que toda operación necesita un stop y un tamaño con el que puedas vivir.</p></details>

## Pruébalo (sin dinero real)

La próxima vez que veas un gran movimiento diario en cualquier mercado, anota cuál de las seis fuerzas crees que influyó. Después busca al menos dos fuentes que lo expliquen. ¿Coinciden?

**Idea clave:** Los precios se mueven cuando compradores o vendedores tienen más prisa. Puedes aprender las fuerzas, pero nunca las verás todas, así que planifica para equivocarte.
