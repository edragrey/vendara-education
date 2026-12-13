---
title: La aplicación muestra 1.000 dólares. ¿Puedes retirarlos?
module: defi-in-practice
order: 70
summary: Sigue el recorrido desde el saldo que ves en pantalla hasta el precio que alguien pagaría.
date: 2026-12-11
needs: where-defi-yield-comes-from, lending-rates-and-liquidation
---

Una **bóveda** es un programa que gestiona depósitos según una estrategia. Puedes recibir un justificante de tu participación. Para recuperar el dinero, primero debes canjearlo por los tokens depositados. Después necesitas una forma de venderlos.

Un **puente** permite mover valor entre redes. Un **oráculo** proporciona datos, como un precio, a un contrato. Imagina que el puente está en pausa, el oráculo indica un dólar y un comprador local ofrece 0,92 dólares. ¿Qué parte del recorrido sigue disponible?

<div data-lab="route"></div>

## Cada capa añade una dependencia

Un protocolo puede apoyarse en otros. Una bóveda, por ejemplo, podría depositar una stablecoin transferida mediante un puente en un mercado de préstamos. La bóveda recibe un token que representa su derecho a retirar los fondos. Tú ves un saldo, pero detrás hay varias capas.

| Capa | Pregunta que debes investigar |
|---|---|
| Token | ¿Qué lo respalda? ¿Quién puede canjear la versión de esta red por el activo original? |
| Puente | ¿Cómo verifica los mensajes o mantiene el vínculo con el activo original? ¿Qué pasa si se retrasan o se pausan las transferencias? |
| Mercado de préstamos | ¿Cuántos fondos quedan disponibles? ¿Qué parámetros, precios y controles rigen las retiradas y liquidaciones? |
| Bóveda | ¿Qué estrategia usa? ¿Cuánto cobra, quién puede actualizarla y cómo se retira el dinero? |

Una auditoría revisa contratos concretos en un momento dado. Comprueba qué contratos y versiones abarcó y si tu posición depende de alguna capa que quedó fuera.

## Averigua qué precio ve el contrato

Un **oráculo** suministra datos a un contrato. Un mercado de préstamos puede usarlo para decidir cuánto puedes pedir o cuándo se puede liquidar tu posición. La cotización que te ofrecen para vender viene de una plataforma con su propia liquidez. Ambos precios pueden diferir durante un tiempo. Algunas fuentes de precios se actualizan al superar una variación preestablecida o cuando pasa cierto tiempo. Busca la fuente para el activo y la red exactos, la hora de actualización y la regla del protocolo si el dato se queda obsoleto o deja de llegar.

Un oráculo puede seguir publicando un precio de referencia válido mientras tu cotización de salida empeora. Un puente puede estar bloqueado mientras sigue habiendo intercambios en la red local. Evalúa cada ruta por separado.

## Ponlo en práctica

Una bóveda ficticia muestra 1.000 unidades de una stablecoin que ha pasado por un puente. El canje oficial está pausado. Un DEX local ofrece 0,92 dólares por unidad para tu operación. El oráculo del mercado de préstamos todavía indica un dólar. ¿Qué pondrías en tu nota de riesgo?

<details>
<summary>Compara tu respuesta</summary>

El saldo es de 1.000 unidades. La salida local valdría unos 920 dólares antes de otros costes, si se puede retirar de la bóveda. El oráculo sigue indicando un dólar. Comprueba cuándo se actualizó y qué regla aplica el mercado. Anota por separado si puedes canjear el token que representa tu parte de la bóveda y si el puente permite volver a la red original.

</details>

## Compruébalo tú

<details>
<summary>¿El nuevo precio del gráfico te dice si podrás retirar los fondos de una bóveda?</summary>

Sirve para valorar los activos en ese mercado. La retirada depende de la bóveda, del mercado al que se enviaron los fondos y de la ruta que utiliza la posición.

</details>

## Fuentes

- [Modelos y riesgos de los puentes según Ethereum](https://ethereum.org/developers/docs/bridges/)
- [Cuándo se actualizan los precios de referencia de Chainlink](https://docs.chain.link/docs/historical-price-data)
- [Documentación de riesgos de Aave](https://aave.com/docs/resources/risks)
