---
title: ¿Puedes entrar y salir?
module: memes-and-narratives
order: 20
summary: Lee cotizaciones de compra y venta, calcula costes de ejecución y detecta qué información falta.
date: 2026-12-11
needs: volume-and-liquidity
---

Gastas 100 dólares en un token. El gráfico apenas se mueve. Si vendieras ahora, recuperarías 93,50 dólares antes de los costes de red. ¿De dónde sale la diferencia?

<div data-lab="exit"></div>

## Empieza por la cotización de salida

El último precio del gráfico pertenece a una operación que ya ocurrió. Para estimar cuánto recibirías al vender, consulta una cotización para la cantidad que tendrías. Una orden pequeña y una grande pueden obtener precios medios muy distintos. La capitalización de un token no te dice cuánto puedes vender en su pool.

El **impacto en el precio** es el cambio que provoca tu propia orden. El **deslizamiento** es la diferencia entre el precio que te cotizaron y el que realmente obtuviste. Comprueba qué comisiones incluye ya la cotización y cuáles se cobran aparte. [Uniswap Labs sobre impacto y deslizamiento](https://support.uniswap.org/hc/en-us/articles/8643794102669-Price-Impact-vs-Price-Slippage)

## Comprueba el token y los titulares

Varios tokens pueden compartir nombre o símbolo. Contrasta la red y la dirección del contrato con una fuente fiable antes de consultar un gráfico o una cotización. Mira si la oferta está concentrada. Una dirección del pool, una cartera de un exchange y un único titular pueden aparecer como grandes direcciones en el explorador. Anota las etiquetas dudosas. El número de direcciones por sí solo no revela quién controla la oferta.

## Haz las cuentas

Esta ida y vuelta es hipotética. **El mercado no cambia** entre las dos cotizaciones.

| Cotización | Importe |
|---|---:|
| Compra de 94 tokens, con comisiones del pool incluidas | 100,00 $ |
| Venta de los 94 tokens, con comisiones del pool incluidas | 93,50 $ |
| Coste de red por transacción, cobrado aparte | 0,65 $ |

Si se mantuvieran ambas cotizaciones, la compra costaría **100,65 $** y la venta devolvería **92,85 $** tras el segundo coste de red. La ida y vuelta costaría **7,80 $** antes de cualquier movimiento en contra. Cada cotización es una estimación en un momento concreto.

## Compruébalo tú

<details>
<summary>Si el gráfico está plano, ¿cómo puede perderse 7,80 $ en esa ida y vuelta?</summary>

Las cotizaciones de compra y venta ya reflejan el tamaño de la orden y las comisiones del pool. Los costes de red se suman a esa diferencia. Un gráfico plano no hace que los precios de entrada y salida sean iguales.

</details>

<details>
<summary>¿Qué cambia si la ruta de venta da error?</summary>

El ejercicio se queda sin una cotización de salida válida. Marca la estimación como desconocida y descarta la operación mientras lo investigas.

</details>
