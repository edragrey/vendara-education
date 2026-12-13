---
title: ¿Respeta alguna de las dos opciones tu límite de pérdida de 25 dólares?
module: defi-in-practice
order: 80
summary: Toma una decisión, cambia el precio de una moneda estable y comprueba si se cumple tu regla.
date: 2026-12-11
needs: stablecoin-pegs-and-redemption, liquidity-pools-and-impermanent-loss, oracles-bridges-and-vaults
---

## Lee el caso antes de abrir el escenario de estrés

Todo el ejercicio es ficticio. USD-A y USD-B cotizan hoy a un dólar. Tienes 2.000 dólares simulados y estás comparando dos posiciones a 30 días. Tu regla limita la pérdida en un escenario de estrés a **25 dólares** frente a quedarte con USD-A. Supón que USD-A se mantiene en un dólar en ambos escenarios.

| Posición | Hipótesis |
|---|---|
| Prestar USD-B | Aportas 2.000 USD-B a un interés simple anual del 6 %, pagado en USD-B. Entrar y salir cuesta 6 dólares en total. |
| Aportar liquidez | Depositas 1.000 USD-A y 1.000 USD-B en un pool de producto constante con liquidez en todo el rango. Supón que cobras 10 dólares de comisiones en este modelo y que gastas 8 dólares entre la entrada y la salida. |
| Mantener USD-A | Conservas tus 2.000 dólares en la posición de referencia. |

Si ambas monedas mantienen su precio, el préstamo acaba cerca de **2.003,86 dólares** y el pool acaba en **2.002 dólares**, incluidos ingresos y costes. Anota qué podría hacer que incumplieras tu regla y qué dato sobre el canje necesitarías antes de decidir.

<div data-lab="stress"></div>

<details>
<summary>Revisa los supuestos del escenario a 30 días</summary>

USD-B acaba en 0,90 dólares. En este escenario ficticio puedes retirar los fondos y vender a ese precio. Mantén los mismos intereses, comisiones y costes. El pool se ha reequilibrado al nuevo precio. Estima cuánto recuperarías en cada posición y si cumple la regla de 25 dólares.

</details>

<details>
<summary>Ver los cálculos</summary>

El préstamo devuelve unos 2.009,863 USD-B, unos 1.808,88 dólares antes de costes y **1.802,88 dólares** después. La pérdida frente a quedarte con USD-A es de unos 197,12 dólares.

El producto de las dos reservas del pool empieza en 1.000.000. Al nuevo precio, la reserva de USD-A es 0,90 veces la de USD-B. Eso equivale a unos 948,68 USD-A y 1.054,09 USD-B, o **1.897,37 dólares** antes de comisiones. Si sumas los 10 dólares cobrados y restas los 8 de costes, quedan **1.899,37 dólares**. La pérdida frente a quedarte con USD-A es de unos 100,63 dólares.

Conservar los dos activos originales del pool valdría 1.900 dólares. La mayor parte de la diferencia frente a quedarte solo con USD-A viene de la exposición a USD-B. Las dos posiciones incumplen el límite de 25 dólares en este escenario. Descartar ambas encaja con la regla. Esperar también encaja si puedes señalar qué dato cambiaría tus hipótesis.

</details>

## Escribe tu revisión

Anota qué incluiste en el cálculo, cuánto depende cada resultado de la paridad y qué cambio te llevaría a repetir el análisis.

## Compruébalo tú

<details>
<summary>¿Por qué comparar el pool con mantener USD-A y con mantener los dos activos originales?</summary>

Mantener USD-A representa la decisión de referencia. Mantener los dos activos sirve para aislar cuánto cambió tu inventario por aportarlos al pool. Cada comparación responde a una pregunta distinta.

</details>
