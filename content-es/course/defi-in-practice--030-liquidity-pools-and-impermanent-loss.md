---
title: ¿Y si tú aportaras los tokens?
module: defi-in-practice
order: 30
summary: Compara lo que podrías retirar del pool con lo que tendrías si hubieras guardado los dos tokens.
date: 2026-12-11
needs: swap-pricing-and-execution
---

En la lección anterior sacaste tokens de un pool. Ahora imagina que tú has aportado parte de esos tokens. Eres **proveedor de liquidez** (LP). Puedes cobrar una parte de las comisiones de quienes hacen intercambios. ¿Qué te devolverá el pool?

Aportas 1 ETH (la moneda de Ethereum) que vale 2.000 dólares y 2.000 USD-A de un dólar cada uno. Cuando la gente compra ETH al pool, tu parte contiene menos ETH y más USD-A. Compárala con guardar ambos activos en la cartera. Usamos la misma regla que antes y dejamos las comisiones para después.

<div data-lab="pool"></div>

## Compara con mantener los tokens

La posición ficticia comienza con **1 ETH y 2.000 USD-A**, cada lado valorado en 2.000 $. Supón un pool de producto constante de rango completo, sin comisiones, con USD-A a 1 $ y un precio que sigue al mercado. ETH sube a 3.000 $.

- El producto inicial de las reservas de tu parte proporcional es 2.000.
- Con el nuevo precio, la cantidad de USD-A es 3.000 veces la de ETH. Al resolver las dos relaciones quedan **0,8165 ETH y unos 2.449,49 USD-A**.
- La posición vale **4.898,98 $**. Mantener las cantidades iniciales habría valido **5.000 $**.
- La diferencia es **101,02 $**, aproximadamente **el 2,02% del valor de haber mantenido los tokens**, antes de las comisiones. Es la divergencia conocida como pérdida impermanente. La posición ganó valor en dólares y aun así quedó por debajo de la alternativa de mantener.

Si te correspondieron 60 $ en comisiones al salir, la diferencia se reduce a 41,02 $ antes de otros costes. Puede estrecharse si el precio relativo vuelve al punto de partida. También puede persistir hasta el momento de retirar la posición.

## La liquidez concentrada cambia la exposición

Una posición con rango aporta liquidez activa dentro de unos precios concretos. Un rango estrecho concentra la exposición en la zona en la que puede haber operaciones. Cuando el precio sale del rango, la posición queda en uno solo de los dos activos y deja de cobrar comisiones de intercambio hasta que vuelva a estar activa. El cálculo de rango completo no sirve para dimensionar ese rango estrecho. Lee por separado la composición de tu posición, el rango y el historial de comisiones.

## Pruébalo

Alguien te enseña 60 $ en comisiones y dice que aportar liquidez le salió claramente mejor que mantener. ¿Qué falta comparar?

<details>
<summary>Compara tu respuesta</summary>

Valora el inventario actual y las comisiones en la misma moneda. Resta los costes de ejecución. Después valora las cantidades iniciales con los mismos precios. Anota también el periodo y el rango para poder repetir la comparación.

</details>

## Compruébalo tú

<details>
<summary>¿Sigues cobrando comisiones si el precio sale de tu rango?</summary>

La posición queda inactiva fuera del rango. Aunque tenga un solo activo, sigue teniendo valor de mercado y exposición a su precio.

</details>

## Fuentes

- [Uniswap sobre la pérdida impermanente](https://support.uniswap.org/hc/en-us/articles/20904453751693-What-is-Impermanent-Loss)
- [Uniswap sobre la liquidez concentrada](https://developers.uniswap.org/docs/get-started/concepts/liquidity-providers/concentrated-liquidity)
