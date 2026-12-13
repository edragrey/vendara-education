---
title: "Oferta y demanda, en palabras sencillas"
module: how-markets-really-work
order: 10
summary: La idea más antigua de la economía y el motor bajo todos los precios: cuánta gente quiere algo, cuánto existe y qué pasa cuando eso cambia.
date: 2026-11-26
needs: what-a-price-is
---

A una cafetería le quedan diez bocadillos. Al precio actual, doce clientes quieren uno cada uno. ¿Qué sabes de la demanda antes de que el dueño decida qué hacer?

<div data-lab="supply"></div>

## Primero, dos palabras

La **demanda** es cuánto de algo quiere comprar la gente a un precio dado.

La **oferta** es cuánto hay disponible para comprar (o se ofrece a la venta) a ese precio.

## El tira y afloja

- Si **más gente lo quiere** y la oferta sigue igual, los compradores compiten y el precio tiende a **subir**.
- Si **menos gente lo quiere**, o hay más a la venta, los vendedores compiten y el precio tiende a **bajar**.
- El precio en el que compradores y vendedores se ponen de acuerdo es donde ocurren las operaciones. Si las condiciones cambian, ese precio se mueve.

> **Ejemplo hipotético.** Una moneda pequeña mueve 1000 tokens al día a 10 $. Llega una buena noticia y el doble de gente quiere comprar, pero los vendedores siguen ofreciendo lo mismo. Los compradores tienen que ofrecer más para conseguir sus tokens, así que el precio sube hasta que algunos vendedores nuevos se animan, o algunos compradores se retiran.

```viz
{
 "type": "chart",
 "x": "index",
 "xTicks": [],
 "padRight": 18,
 "title": "El doble de compradores, los mismos vendedores",
 "alt": "Animación de la moneda hipotética: cotiza cerca de 10 $, la demanda se duplica, el precio sube hasta unos 12,80 $ y después se estabiliza cuando aparecen vendedores nuevos y algunos compradores se retiran.",
 "y": {
  "min": 8,
  "max": 14,
  "unit": "$",
  "ticks": 4
 },
 "series": [
  {
   "kind": "line",
   "data": [
    [0, 10],
    [1, 10.1],
    [2, 9.9],
    [3, 10],
    [4, 10.6],
    [5, 11.4],
    [6, 12.1],
    [7, 12.6],
    [8, 12.8],
    [9, 12.7],
    [10, 12.8],
    [11, 12.75]
   ],
   "tone": "ink",
   "step": 1,
   "breaks": [3, 8]
  }
 ],
 "steps": [
  {
   "note": "**Antes:** compradores y vendedores coinciden cerca de **10 $**."
  },
  {
   "note": "**Buena noticia:** el doble de compradores, los mismos vendedores. Los compradores pujan entre sí y el precio sube."
  },
  {
   "note": "**Un nuevo equilibrio:** el precio más alto atrae vendedores nuevos y echa a algunos compradores. El precio se estabiliza, aquí cerca de 12,80 $."
  }
 ],
 "provenance": {
  "constructed": true,
  "text": "Ejemplo construido: los precios son inventados."
 }
}
```

## Qué desplaza la demanda

- Noticias, historias y entusiasmo (la lección de narrativas)
- Formas más baratas o fáciles de comprar
- Confianza y ánimo (sentimiento)
- Más dinero en el sistema buscando dónde ir (las lecciones de dinero)

## Qué desplaza la oferta

- Monedas nuevas que se crean o liberan (desbloqueos, recompensas)
- Tenedores que deciden vender, o aguantar
- Reglas que limitan la oferta, como un máximo fijo

La cripto añade un giro: algunas monedas tienen una **oferta fija o decreciente** escrita en su código, así que la demanda hace casi todo el movimiento. Otras siguen creando monedas nuevas, y la demanda tiene que seguir creciendo solo para mantener el precio.

## La visión micro: la economía de un activo

La microeconomía mira un solo mercado, activo o empresa. Para una moneda significa preguntarse: quién la quiere y por qué, cuántas existen, cuántas vienen y qué impide que la gente venda. La lección de capitalización y desbloqueos explica la parte de la oferta en detalle.

## Por qué «precio» no es lo mismo que «valor»

Un precio solo te dice en qué se pusieron de acuerdo el último comprador y el último vendedor. No prueba que la cosa valga eso. Cuando la demanda la mueve el hype y no el uso, puede esfumarse rápido.

## Errores comunes

- Pensar que el precio se mueve solo por «noticias», sin preguntar quién compra y quién vende.
- Ignorar la oferta: las monedas que van a desbloquear muchos tokens tendrán más vendedores.
- Suponer que un precio al alza significa que la demanda seguirá creciendo.

## Para profundizar

<details><summary>Demanda elástica e inelástica</summary><p>Demanda elástica significa que los compradores reaccionan mucho a los cambios de precio. Inelástica, que no. Lo esencial, como el combustible, es inelástico; muchas monedas especulativas son muy elásticas: cuando el precio sube, los compradores desaparecen; cuando baja, se agolpan. Por eso los movimientos en mercados pequeños pueden ser tan rápidos.</p></details>

## Compruébalo tú mismo

<details><summary>1. La demanda sube y la oferta se mantiene. ¿Qué tiende a pasar con el precio?</summary><p>Tiende a subir, porque los compradores compiten por la misma cantidad.</p></details>

<details><summary>2. Una moneda desbloquea muchos tokens nuevos. ¿Qué hace eso con la oferta?</summary><p>La aumenta, lo que puede añadir presión vendedora si la demanda no crece también.</p></details>

<details><summary>3. ¿Un precio al alza prueba que algo vale más?</summary><p>No. Solo muestra en qué se pusieron de acuerdo el último comprador y vendedor.</p></details>

<details><summary>4. ¿Qué mira la microeconomía?</summary><p>Un mercado, activo o empresa, no toda la economía.</p></details>

<details><summary>5. Nombra algo que puede subir la demanda.</summary><p>Por ejemplo una buena noticia, una historia potente, un acceso más fácil o más confianza.</p></details>

## Pruébalo (sin dinero real)

Elige una moneda. Escribe algo que podría subir la demanda y algo que podría subir la oferta, y di cuál crees que pesa más ahora y por qué.

**Idea clave:** los precios nacen de la demanda frente a la oferta, así que pregunta siempre quién lo quiere, cuánto existe y qué cambia cualquiera de los dos.
