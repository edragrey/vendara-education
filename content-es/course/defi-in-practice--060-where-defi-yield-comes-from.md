---
title: ¿Cuánto te queda de la rentabilidad anunciada?
module: defi-in-practice
order: 60
summary: Convierte una tasa anual en ingresos de 30 días y resta los costes de entrada y salida.
date: 2026-12-11
needs: lending-rates-and-liquidation, liquidity-pools-and-impermanent-loss
---

La pantalla ofrece un 4 % al año más tokens de recompensa. ¿Cubriría 8,50 dólares de gastos en un mes? Empieza por calcular cuánto podrías retirar. Después investiga quién lo paga.

En esta simulación los 2.000 dólares iniciales conservan su valor. El interés simple de 30 días es 2.000 × 0,04 × 30 ÷ 365, unos 6,58 dólares. La recompensa se paga en otro token. Cambia el importe que conseguirías al venderlo.

<div data-lab="yield"></div>

## Pregunta quién paga

| Fuente de rentabilidad | Quién paga y por qué | Qué puede cambiar |
|---|---|---|
| Intereses de préstamos | Los prestatarios pagan por usar capital. | La utilización, los tipos, la calidad de la garantía y el acceso a las retiradas. |
| Comisiones de intercambio | Los traders pagan por intercambiar activos. La liquidez activa recibe su parte. | El volumen, la competencia, la composición del pool y el tiempo dentro del rango. |
| Incentivos en tokens | El protocolo distribuye tokens para atraer actividad. | El calendario, el precio, la emisión y la facilidad para vender las recompensas al precio anunciado. |
| Estrategia de una bóveda | La bóveda coloca los activos en una o más estrategias y te traslada el resultado. | Los retornos, las comisiones, el endeudamiento y las reglas de retirada. |

Antes de usar un tipo de interés, comprueba qué periodo mide y cómo se calculó. La **APR** expresa el tipo anual sin reinversión. La **APY** supone que los rendimientos se reinvierten. Ambas pueden extrapolar un periodo corto. Una APR del 5 % que se reinvirtiera a diario a un tipo constante equivaldría a una APY de alrededor del 5,13 %. Reinvertir a menudo puede tener costes.

## Calcula qué quedaría durante el tiempo que planeas mantener la posición

Una posición ficticia de 2.000 dólares paga una APR del 4 % en su propio activo. Supón que la mantienes 30 días y que el activo conserva su precio. Genera **2.000 × 0,04 × 30 ÷ 365 ≈ 6,58 dólares** de interés. La plataforma calcula 8 dólares más en incentivos, pero en tu escenario solo podrías venderlos por 4 dólares. Abrir la posición, reclamar los incentivos y salir cuesta 8,50 dólares.

Bajo esas hipótesis queda **6,58 + 4 − 8,50 = 2,08 dólares**. Comprueba si el tipo que muestra la plataforma ya incluye los incentivos y si podrían subir los costes al salir. Si los incentivos valieran cero, la pérdida sería de 1,92 dólares. En ambos escenarios el precio del activo aportado se mantiene fijo.

## Ponlo en práctica

Vuelve a calcular el resultado si la APR base media durante los 30 días baja al 2 %. Mantén las demás hipótesis.

<details>
<summary>Ver el cálculo</summary>

El interés cubre unos 3,29 dólares. Al sumar 4 dólares de recompensas y restar 8,50 de costes, el resultado es de **unos −1,21 dólares**. Una caída del tipo puede consumir todo el margen aunque aún cobres incentivos.

</details>

## Compruébalo tú

<details>
<summary>¿Qué información deja fuera una APY anunciada?</summary>

Quedan preguntas sobre quién paga, cómo se midió el tipo, en qué activo se cobra, qué se supone sobre la reinversión, cuánto cuesta la operación y qué podría impedir recuperar el capital.

</details>

## Fuentes

- [Cómo se devengan intereses al aportar fondos en Aave](https://aave.com/help/supplying/supply-tokens)
- [Riesgos de aportar liquidez según Uniswap](https://support.uniswap.org/hc/en-us/articles/37113550065549-What-are-the-risks-when-providing-liquidity)
