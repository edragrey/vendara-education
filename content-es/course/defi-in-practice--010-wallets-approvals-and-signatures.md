---
title: ¿Qué es DeFi? Simula tu primer intercambio
module: defi-in-practice
order: 10
summary: Prueba un intercambio con una cartera simulada. Descubre quién aporta los tokens y qué autorizas con el primer clic.
date: 2026-12-11
---

## ¿Quién te da el otro token?

Un **token** es una unidad digital que puedes guardar o transferir. Tienes 100 unidades del token A y quieres cambiar 20 por el token B. En una plataforma centralizada, una empresa lleva las cuentas y cruza las órdenes. ¿Y si pudieras hacer el cambio mediante un programa cuyas reglas cualquiera puede consultar?

**DeFi** significa **finanzas descentralizadas**. Son servicios para intercambiar tokens, prestar o pedir prestado mediante programas que funcionan en una red compartida. La **cadena de bloques** es el registro de saldos y operaciones de esa red. Un **contrato inteligente** es un programa que ejecuta las reglas escritas en su código.

En este ejemplo, otras personas han depositado ambos tokens en una reserva común llamada **pool de liquidez**. Entregas un tipo de token y recibes el otro. A ese intercambio se le llama **swap**. El contrato calcula cuánto te dará el pool. Dependemos de que el código funcione bien. Un fallo o una instrucción maliciosa pueden provocar pérdidas.

## El primer clic

La web te ofrece 10 B a cambio de 20 A. La **cartera** es la herramienta con la que firmas instrucciones mediante tu clave privada. Los saldos se registran en la red. La cartera te pregunta cuántos A podrá gastar el contrato.

En esta simulación ya has verificado el contrato, el precio se mantiene fijo y dejamos fuera las comisiones. Los dos tokens son ficticios. Puedes repetir el ejercicio con otro límite de gasto.

<div data-lab="wallet"></div>

## ¿Qué has autorizado?

Una **aprobación** permite que una dirección concreta gaste un token determinado hasta un límite. El **intercambio** mueve los tokens. En este ejemplo, cuando das el permiso sigues teniendo tus 100 A.

Después del intercambio te quedan **80 A y 10 B**. Con un límite de 20 A se agota el permiso. Con un límite de 100 A el contrato aún puede gastar otros 80 A. El saldo es idéntico en ambos casos. Cerrar la web deja el permiso restante en vigor.

## ¿Cuándo te pararías?

Quieres cambiar 20 A. La solicitud muestra una dirección que no puedes verificar y pide acceso ilimitado. ¿Qué comprobarías antes de seguir?

<details>
<summary>Compara tu razonamiento</summary>

Deja la solicitud sin firmar. Contrasta la red, la dirección del contrato del token y la dirección que podrá gastarlo con la documentación oficial del proyecto. Otro token puede tener el mismo símbolo o logotipo. Incluso un límite bajo da cierto poder a una dirección equivocada.

</details>

<details>
<summary>Para profundizar en las carteras de Ethereum</summary>

Muchos tokens de Ethereum siguen unas reglas llamadas ERC-20. Al saldo del permiso de gasto se le llama allowance. Algunos tokens admiten un mensaje firmado llamado permit (ERC-2612). Otra persona puede presentar esa firma después para establecer un permiso. Revisa también lo que firmas en los mensajes, incluido el plazo. Revocar un permiso activo puede impedir nuevos gastos con ese permiso. No deshace una transferencia ya completada.

</details>

## Compruébalo tú

<details>
<summary>Autorizas 50 A, cambias 20 A y te desconectas. Con estas reglas, ¿cuánto permiso queda?</summary>

Queda permiso para gastar 30 A. Resta los 20 A que se han gastado del límite de 50 A. Si empezaste con 100 A, te quedan 80 A de saldo. El saldo y el permiso miden cosas distintas.

</details>

En la próxima lección verás por qué al entregar el doble de tokens a veces recibes menos del doble a cambio.

## Fuentes

- [Introducción a las finanzas descentralizadas](https://ethereum.org/es/defi/)
- [Estándar ERC-20 de Ethereum](https://eips.ethereum.org/EIPS/eip-20)
- [Aprobaciones mediante firma, ERC-2612](https://eips.ethereum.org/EIPS/eip-2612)
- [Guía de Ethereum para revisar y revocar permisos de tokens](https://ethereum.org/guides/how-to-revoke-token-access/)
