---
title: "Qué es un índice bursátil (el S&P 500)"
module: the-big-markets
order: 10
summary: Un índice es un cálculo, no algo que puedas comprar. Cómo se construye el S&P 500, por qué las empresas grandes pesan más y qué significa cuando oyes que «el mercado sube».
date: 2026-12-07
section: Stocks
needs: crypto-stocks-and-commodities
---

Un titular dice que la bolsa subió. Dos de las tres empresas que sigues bajaron. ¿Puede ser cierto el titular? Prueba a combinar las tres empresas en una sola cifra.

<div data-lab="index"></div>

## Dos palabras primero

Una **acción** es un trocito de propiedad de una empresa.

Un **índice bursátil** es una lista de acciones más una regla para convertir sus precios en un solo número. El índice es solo ese cálculo. No puedes comprar «el índice» en sí. Puedes comprar productos que lo siguen, como fondos indexados o ETF (mira [Qué es un ETF](/course/start-here/what-an-etf-is/)).

## El S&P 500

El **S&P 500** sigue a 500 grandes empresas que cotizan en Estados Unidos. La firma que lo gestiona, S&P Dow Jones Indices, elige las empresas con reglas publicadas.

Está **ponderado por valor de mercado**. El **valor de mercado** (o capitalización) de una empresa es el precio de su acción multiplicado por el número de acciones. En el S&P 500 solo se cuentan las acciones que están disponibles para el inversor corriente, no las que tienen bloqueadas fundadores o gobiernos. Así, una empresa que vale diez veces más que otra influye en el índice unas diez veces más.

**Por qué se construye así:** el índice intenta describir qué habría hecho un dólar repartido entre las grandes empresas de EE. UU. Un dólar en una empresa enorme es una apuesta mayor que un dólar en una pequeña, así que la enorme cuenta más.

## Qué significa para ti

El índice **no** son 500 votos iguales y **no** es toda la economía. Unas pocas empresas muy grandes pueden moverlo mucho.

> **Ejemplo hipotético.** Un índice tiene tres empresas. A vale 600 $, B vale 300 $ y C vale 100 $ (1000 $ en total). En un día A sube un 2 %, B baja un 1 % y C baja un 3 %. El índice cambia 60 % × 2 % + 30 % × (−1 %) + 10 % × (−3 %) = **+0,6 %**. Sin embargo, dos de las tres empresas bajaron, y el promedio simple de los tres movimientos es −0,7 %.

```viz
{
 "type": "bars",
 "unit": "%",
 "dec": 1,
 "signed": true,
 "title": "Una gran ganadora sube el índice mientras la mayoría baja",
 "alt": "Gráfico de barras del ejemplo hipotético. La empresa A (60 % del índice) sube un 2,0 %, B (30 %) baja un 1,0 %, C (10 %) baja un 3,0 %. El índice sube un 0,6 % mientras el promedio simple de las tres baja un 0,7 %.",
 "rows": [
  {"label": "A: 60 % del índice", "value": 2, "tone": "gain"},
  {"label": "B: 30 % del índice", "value": -1},
  {"label": "C: 10 % del índice", "value": -3},
  {"label": "El índice (ponderado por tamaño)", "value": 0.6, "tone": "gain"},
  {"label": "Promedio simple de las tres", "value": -0.7}
 ],
 "caption": "Los pesos deciden de quién cuenta el movimiento. La amplitud del mercado muestra cuántas acciones participan de verdad.",
 "provenance": {"math": true, "text": "Aritmética sobre un ejemplo inventado."}
}
```

## Errores comunes

- Pensar que «el índice sube» significa que la mayoría de las acciones suben. Puede significar solo que suben las más grandes.
- Pensar que puedes operar el índice directamente. Operas un fondo, un futuro o una opción que lo sigue. Cada uno tiene sus costes y riesgos.
- Tratar el S&P 500 como si fuera toda la economía. Deja fuera a las empresas pequeñas, a las que no cotizan y a otros países.

## Idea clave

Un índice es un cálculo ponderado. Pregúntate siempre quién tiene más peso y qué hizo el resto.
