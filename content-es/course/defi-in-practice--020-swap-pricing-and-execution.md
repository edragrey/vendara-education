---
title: ¿Por qué pagas más por token al comprar más?
module: defi-in-practice
order: 20
summary: Cambia el tamaño de la compra y compara el precio inicial con lo que pagas de media.
date: 2026-12-11
needs: wallets-approvals-and-signatures
---

## ¿Por qué cambia el precio según la cantidad?

Un pool tiene 100 tokens A y 10.000 tokens USD-A. En este ejemplo ficticio cada USD-A vale un dólar. El precio inicial es de 100 dólares por A. Tienes 1.000 dólares. ¿Recibirías exactamente 10 A?

A medida que sacas A, quedan menos para la siguiente parte de tu compra. En este pool cada A adicional cuesta un poco más. Prueba una compra pequeña y otra grande con las mismas reservas iniciales. Dejamos fuera las comisiones.

<div data-lab="swap"></div>

## De dónde sale la cotización

La **cotización** indica cuánto se estima que recibirás. El programa que fija el precio se llama creador de mercado automatizado o AMM. En este caso, al multiplicar los dos saldos siempre debe salir el mismo resultado. Otros pools usan reglas diferentes.

<details>
<summary>Sigue el cálculo de una compra de 1.000 dólares</summary>

1. Multiplica los saldos iniciales. 100 × 10.000 da 1.000.000.
2. Suma los 1.000 USD-A de la compra. Ahora hay 11.000 USD-A.
3. Divide 1.000.000 entre 11.000. Deben quedar unos 90,91 A en el pool.
4. Resta esa cantidad de los 100 A iniciales. Recibes unos 9,09 A.
5. Divide los 1.000 dólares entre la cantidad recibida. Cada A te ha costado de media 110 dólares.

</details>

## Lee cuatro cifras

| Dato de la cotización | Qué te dice |
|---|---|
| Cantidad estimada que recibirás | Una estimación según la ruta y el estado del pool en ese instante. |
| Impacto en el precio | Cuánto aleja tu propia operación el precio de ejecución del precio inicial. Probar dos tamaños permite ver cuánto empeora. |
| Mínimo a recibir | El mínimo que aceptará la transacción. Una tolerancia del 1,5% sobre 9,09 A deja un suelo de unos 8,954 A. |
| Comisión de red | Lo que cuesta enviar la transacción a la cadena. La cotización puede incluir ya la comisión de intercambio. Una transacción revertida también puede consumir gas. |

El **deslizamiento** es la diferencia entre la cotización y la ejecución. Si esperabas recibir 9,09 A y llegan 9,00, la diferencia es de alrededor del **0,99%**. El impacto de tu tamaño ya se reflejaba en la cotización. El estado del pool puede cambiar antes de que tu transacción se ejecute. Una tolerancia mayor permite aceptar una ejecución peor antes de revertir.

## Pruébalo

Intercambias 100 USD-A en el mismo pool, sin comisiones. ¿Cuántos A recibes y qué precio medio pagas?

<details>
<summary>Ver el cálculo</summary>

La reserva de la moneda estable pasa a 10.100. La otra queda en unos 99,0099 A. Recibes 0,9901 A y pagas, en promedio, unos 101 USD-A por A. El precio medio cambió mucho menos que en el intercambio de 1.000 USD-A.

</details>

## Compruébalo tú

<details>
<summary>¿El mínimo a recibir predice lo que te llegará?</summary>

Marca el límite que aceptará la transacción. La cantidad estimada es la cotización. El mínimo marca el peor resultado permitido por ese límite.

</details>

## Fuentes

- [Cómo se forman los precios en Uniswap v2](https://developers.uniswap.org/docs/protocols/v2/concepts/pricing)
- [Uniswap sobre impacto y deslizamiento](https://support.uniswap.org/hc/en-us/articles/8643794102669-Price-Impact-vs-Price-Slippage)
