// Each exercise uses fictional inputs. Keep model functions pure and amounts unrounded until display.
export const models = {
  swap: {
    range: [100, 2000, 100, 1000],
    input: "Spend (USD-A)|Gasto (USD-A)",
    result: "Cost per A|Coste por A",
    unit: "$",
    value: (x) => 100 + x / 100,
    details: (x) => [
      ["You receive|Recibes", x / (100 + x / 100), " A", 4],
      ["Starting price|Precio inicial", 100, "$"],
      ["Above starting price|Sobre el precio inicial", x / 100, "%"],
    ],
    hint: "Try 100, then 1,000. Compare the cost per token as you use up more of the pool.|Prueba con 100 y luego con 1.000. Compara el coste de cada token al consumir una parte mayor del pool.",
  },
  pool: {
    range: [500, 4500, 100, 3000],
    input: "Price of 1 ETH|Precio de 1 ETH",
    inputUnit: "$",
    result: "Pool value vs holding|Diferencia frente a conservar",
    unit: "$",
    value: (x) => 2 * Math.sqrt(2000 * x) - (x + 2000),
    details: (x) => [
      ["Pool value|Valor en el pool", 2 * Math.sqrt(2000 * x), "$"],
      ["Held separately|Por separado", x + 2000, "$"],
      ["ETH in your share|ETH en tu parte", Math.sqrt(2000 / x), "", 4],
    ],
    hint: "Find the point where the two choices are equal. A negative difference can occur even if both gained value.|Busca dónde coinciden las dos opciones. La diferencia puede ser negativa aunque ambas ganen valor.",
  },
  peg: {
    range: [80, 105, 1, 94],
    input: "Sale price in cents|Precio de venta en centavos",
    inputUnit: "¢",
    result: "Proceeds for 1,000 tokens|Venta de 1.000 tokens",
    unit: "$",
    value: (x) => 10 * x,
    details: (x) => [
      ["At the target|A la par", 1000, "$"],
      ["Difference|Diferencia", 10 * x - 1000, "$"],
    ],
    hint: "Assume one buyer takes all 1,000 tokens at that price, with no fees. Try a one-cent fall from $1.|Un comprador se lleva los 1.000 tokens a ese precio y no hay comisiones. Prueba a bajar un centavo desde un dólar.",
  },
  loan: {
    range: [1000, 2500, 12.5, 1500],
    input: "Price of 1 ETH|Precio de 1 ETH",
    inputUnit: "$",
    result: "80% of collateral minus debt|80 % de la garantía menos deuda",
    unit: "$",
    value: (x) => x * 1.6 - 2500,
    details: (x) => [
      ["Collateral|Garantía", 2 * x, "$"],
      ["Debt|Deuda", 2500, "$"],
      ["Health factor|Factor de salud", (1.6 * x) / 2500, "", 3],
    ],
    hint: "A negative buffer means liquidation is possible. It is not the amount lost. Find where the buffer reaches zero.|Si el margen es negativo, puede haber liquidación. Esa cifra no mide la pérdida. Busca el punto donde el margen llega a cero.",
  },
  yield: {
    range: [0, 8, 0.5, 4],
    input: "Sale value of rewards|Venta de recompensas",
    inputUnit: "$",
    result: "Net over 30 days|Resultado neto en 30 días",
    unit: "$",
    value: (x) => (2000 * 0.04 * 30) / 365 + x - 8.5,
    details: (x) => [
      ["Interest|Intereses", (2000 * 0.04 * 30) / 365, "$"],
      ["Costs|Gastos", -8.5, "$"],
    ],
    hint: "Set the reward to zero. Does the interest alone cover the fees?|Baja la recompensa a cero. ¿Bastan los intereses para cubrir los gastos?",
  },
  stress: {
    range: [80, 100, 1, 90],
    input: "USD-B sale price in cents|Precio de USD-B en centavos",
    inputUnit: "¢",
    result: "Lending vs keeping USD-A|Préstamo frente a conservar USD-A",
    unit: "$",
    value: (x) => (2000 * (1 + (0.06 * 30) / 365) * x) / 100 - 6 - 2000,
    compare: (x) => 2000 * Math.sqrt(x / 100) + 10 - 8 - 2000,
    second: "Pool vs keeping USD-A|Pool frente a conservar USD-A",
    details: (x) => [["Loss limit|Límite de pérdida", -25, "$"]],
    hint: "Try 99 cents, then 90. Both withdrawals work in this example. Any result below −$25 fails the rule.|Prueba con 99 y después con 90 centavos. Aquí puedes retirar en ambos casos. Un resultado inferior a −25 dólares incumple la regla.",
  },
  percent: {
    range: [10, 100, 5, 10],
    input: "Starting price|Precio inicial",
    inputUnit: "$",
    result: "Relative gain|Subida porcentual",
    unit: "%",
    value: (x) => 500 / x,
    details: (x) => [
      ["Final price|Precio final", x + 5, "$"],
      ["Dollar gain|Ganancia en dólares", 5, "$"],
    ],
    hint: "Divide the $5 change by the starting price and multiply by 100. Try both ends of the slider.|Divide el cambio de 5 dólares entre el precio inicial y multiplica por 100. Prueba ambos extremos.",
  },
  recovery: {
    range: [40, 150, 5, 65],
    input: "Price at sale|Precio de venta",
    inputUnit: "$",
    result: "Realised result|Resultado al vender",
    unit: "$",
    value: (x) => x - 100,
    details: (x) => [
      ["Purchase|Compra", 100, "$"],
      ["Return|Rentabilidad", x - 100, "%"],
      ["Later price|Precio posterior", 150, "$"],
    ],
    hint: "One share, no fees. Move the sale price. Later prices cannot change a completed sale.|Una acción, sin comisiones. Cambia el precio de venta. Los precios posteriores ya no afectan a esa venta.",
  },
  index: {
    range: [0, 100, 5, 80],
    input: "Weight of the rising stock|Peso de la acción que sube",
    inputUnit: "%",
    result: "Index change|Variación del índice",
    unit: "%",
    value: (x) => (x / 100) * 5 - ((100 - x) / 100) * 2,
    details: (x) => [
      ["One stock|Una acción", 5, "%"],
      ["Each other stock|Cada una de las otras dos", -2, "%"],
    ],
    hint: "The other two stocks split the remaining weight equally. Try 20% and 80%.|Las otras dos se reparten el peso restante a partes iguales. Prueba con el 20 % y el 80 %.",
  },
  book: {
    range: [1, 4, 1, 4],
    input: "Shares bought|Acciones compradas",
    result: "Average cost per share|Coste medio por acción",
    unit: "$",
    value: (x) => (10 * Math.min(x, 2) + 11 * Math.max(0, x - 2)) / x,
    details: (x) => [
      ["At $10|A 10 dólares", Math.min(2, x), ""],
      ["At $11|A 11 dólares", Math.max(0, x - 2), ""],
      ["Last trade|Última operación", x > 2 ? 11 : 10, "$"],
    ],
    hint: "Only the first two shares cost $10. Compare the last trade with the average cost. Only whole shares are offered here.|Solo hay dos acciones a 10 dólares. Compara el último precio con la media. Aquí solo se ofrecen acciones enteras.",
  },
  contract: {
    range: [60, 100, 1, 70],
    input: "Oil price at expiry|Precio al vencimiento",
    inputUnit: "$",
    result: "Commitment to buy|Compromiso de compra",
    unit: "$",
    value: (x) => x - 80,
    compare: (x) => Math.max(x - 80, 0) - 2,
    second: "Right to buy, after fee|Derecho de compra, tras la prima",
    details: () => [
      ["Agreed price|Precio pactado", 80, "$"],
      ["Cost of the right|Coste del derecho", -2, "$"],
    ],
    hint: "Per barrel at expiry. The right costs $2 upfront. At $80 or below you can let it expire. Ignore other costs.|Por barril al vencimiento. El derecho cuesta 2 dólares al inicio. Si el precio es de 80 o menos, puedes dejarlo vencer. Ignoramos otros gastos.",
  },
  inflation: {
    range: [-10, 12, 1, 2],
    input: "This year’s rate|Tasa de este año",
    inputUnit: "%",
    result: "Basket today|Cesta de hoy",
    unit: "$",
    value: (x) => 110 * (1 + x / 100),
    details: (x) => [
      ["Last year|Año pasado", 110, "$"],
      ["Change|Variación", 1.1 * x, "$"],
    ],
    hint: "Try 0%, then a negative rate. Slower price growth and falling prices are different outcomes.|Prueba con el 0 % y luego con una tasa negativa. Fíjate en cuándo los precios empiezan a bajar.",
  },
  exit: {
    range: [85, 105, 0.5, 93.5],
    input: "Quote to sell all tokens|Oferta por todos los tokens",
    inputUnit: "$",
    result: "Round-trip result|Resultado de la operación",
    unit: "$",
    value: (x) => x - 100 - 1.3,
    details: (x) => [
      ["Cost to buy|Coste al comprar", 100.65, "$"],
      ["Cash back|Importe recuperado", x - 0.65, "$"],
    ],
    hint: "The quote includes pool fees. Subtract $0.65 for each of two network transactions. What quote would cover both?|La cotización incluye la comisión del pool. Resta 0,65 dólares por cada una de las dos operaciones de red. ¿Qué oferta cubriría ambos pagos?",
  },
};

export function walletAfter(limit, swapped) {
  const spent = swapped ? 20 : 0;
  if (![0, 20, 100].includes(limit) || spent > limit)
    throw new RangeError("Invalid practice allowance");
  return [100 - spent, swapped ? 10 : 0, limit - spent];
}
// [prompt, correct option index, [choice, explanation], ...]. Explanations appear only after a choice.
export const questions = {
  time: [
    "A token opened the day at $100. An hour ago it was $110. Now it is $105. Can the day be up while the last hour is down?|Un token abrió el día a 100 dólares. Hace una hora valía 110. Ahora vale 105. ¿Puede subir en el día y bajar en la última hora?",
    0,
    [
      "Yes, each window starts at a different price|Sí, cada periodo empieza en un precio distinto",
      "Since the open it gained $5. In the last hour it lost $5. Ask where the measurement starts before you compare two charts.|Desde la apertura ha subido 5 dólares. En la última hora ha bajado 5. Localiza el inicio de cada periodo antes de comparar dos gráficos.",
    ],
    [
      "No, both end at $105|No, ambos terminan en 105",
      "They end together but start at $100 and $110. The same final price can be above one and below the other.|Terminan a la vez, pero parten de 100 y 110. El último precio puede estar por encima de uno y por debajo del otro.",
    ],
  ],
  fomo: [
    "You kept $100 in cash. What is the change to your balance from this move alone?|Guardaste 100 dólares en efectivo. ¿Cómo afecta esa subida al saldo que tienes?",
    1,
    [
      "−$35",
      "That compares your cash with an imagined purchase. You still have the original $100. A missed gain can feel like a loss.|Estás comparando tu dinero con una compra imaginaria. Sigues teniendo 100 dólares. Una ganancia que se te escapa puede doler como una pérdida.",
    ],
    [
      "$0",
      "Your cash balance is unchanged. Write down one reason for entering now that you could check without looking at anyone else’s profits.|Tu saldo no ha cambiado. Escribe un motivo para entrar ahora que puedas comprobar sin mirar las ganancias de los demás.",
    ],
  ],

  wallet: [
    "The first request only sets a spending limit. If it succeeds, what changes immediately?|La primera solicitud solo fija un límite de gasto. Si se confirma, ¿qué cambia en ese momento?",
    1,
    [
      "20 A leave my wallet|Salen 20 A de mi cartera",
      "The swap still needs a separate instruction. Compare the balance and the limit below.|El intercambio aún necesita otra instrucción. Compara el saldo y el límite.",
    ],
    [
      "The contract gets permission|El contrato recibe permiso",
      "The contract can now spend up to the limit. The balance is unchanged until a transfer occurs.|El contrato ya puede gastar hasta el límite. El saldo se mantiene hasta que haya una transferencia.",
    ],
  ],
  swap: [
    "What would $1,000 buy at this pool’s changing price?|¿Qué comprarías con 1.000 dólares si el precio cambia dentro del pool?",
    0,
    [
      "Less than 10 A|Menos de 10 A",
      "The first fraction costs about $100 per A. Each additional fraction costs more.|La primera fracción cuesta unos 100 dólares por A. Cada fracción siguiente sale más cara.",
    ],
    [
      "Exactly 10 A|Exactamente 10 A",
      "That would require a fixed price of $100 throughout. Watch the average increase with size.|Eso exigiría pagar siempre 100 dólares por A. Observa cómo aumenta el precio medio.",
    ],
  ],
  pool: [
    "ETH rises to $3,000. Compared with leaving 1 ETH in your wallet, how much ETH is in your share now?|ETH sube a 3.000 dólares. Frente al ETH que habrías guardado en la cartera, ¿cuánto ETH queda en tu parte?",
    1,
    [
      "More than 1 ETH|Más de 1 ETH",
      "Buyers took ETH out and put USD-A in. You own more USD-A, with less ETH left to benefit from the rise.|Los compradores sacaron ETH y aportaron USD-A. Tienes más USD-A y menos ETH para aprovechar la subida.",
    ],
    [
      "Less than 1 ETH|Menos de 1 ETH",
      "The pool sold some ETH as the price rose. Compare both totals at the same price.|El pool vendió parte del ETH durante la subida. Valora ambas opciones al mismo precio.",
    ],
  ],
  peg: [
    "With no fees and no access to redemption, how much can the buyer pay you today?|Sin comisiones ni acceso al reembolso, ¿cuánto te ofrece hoy el comprador?",
    1,
    [
      "$1,000|1.000 dólares",
      "That uses the target price. The available buyer pays six cents less per token.|Esa cifra usa el objetivo. El comprador paga seis centavos menos por token.",
    ],
    [
      "$940|940 dólares",
      "1,000 × $0.94 gives $940. A promise to redeem later cannot fill today’s order.|1.000 × 0,94 da 940 dólares. Una promesa de reembolso futuro no ejecuta la venta de hoy.",
    ],
  ],
  loan: [
    "At $1,500 per ETH, does 80% of the collateral still cover $2,500?|A 1.500 dólares por ETH, ¿el 80 % de la garantía aún cubre 2.500 dólares?",
    0,
    [
      "No|No",
      "Two ETH are worth $3,000. Only $2,400 counts in this test, leaving a $100 shortfall.|Los dos ETH valen 3.000 dólares. Solo cuentan 2.400 en esta prueba. Faltan 100.",
    ],
    [
      "Yes, the ETH is worth $3,000|Sí, los ETH valen 3.000",
      "The rule counts 80% of $3,000. That gives $2,400, below the $2,500 debt.|La regla cuenta el 80 % de 3.000. Son 2.400 dólares, por debajo de los 2.500 de deuda.",
    ],
  ],
  yield: [
    "Your reward sells for $4. After costs, roughly how much did you make?|Vendes la recompensa por 4 dólares. Tras los gastos, ¿cuánto has ganado aproximadamente?",
    0,
    [
      "$2.08|2,08 dólares",
      "Add $4 to $6.58, then subtract $8.50. Test what happens if nobody buys the reward.|Suma 4 a 6,58 y resta 8,50. Prueba qué ocurre si nadie compra la recompensa.",
    ],
    [
      "$10.58|10,58 dólares",
      "You included both income sources. The $8.50 in costs still has to come out.|Has contado los dos ingresos. Aún debes restar los 8,50 dólares de gastos.",
    ],
  ],
  route: [
    "The vault shows 1,000 tokens. What must you check before using the local buyer’s quote?|La bóveda muestra 1.000 tokens. ¿Qué tienes que comprobar antes de usar la oferta local?",
    1,
    [
      "Does the oracle still show $1?|¿El oráculo sigue marcando un dólar?",
      "The feed is a reference. It cannot release the tokens you need to sell.|Ese dato sirve de referencia. No puede liberar los tokens que quieres vender.",
    ],
    [
      "Can the vault release the tokens?|¿La bóveda permite retirar los tokens?",
      "If you can withdraw and sell all 1,000 locally, the quote gives $920 before costs. If withdrawals stop, that route closes.|Si puedes retirar y vender los 1.000 en esa red, la oferta equivale a 920 dólares antes de gastos. Si se bloquean los retiros, la vía se cierra.",
    ],
  ],
  stress: [
    "Suppose USD-B falls to $0.90. Which invested position stays within the $25 limit?|Supón que USD-B cae a 0,90 dólares. ¿Qué inversión respeta el límite de 25 dólares?",
    2,
    [
      "Lending|Prestar",
      "The extra tokens earn interest but also lose value. Compare that small gain with a 10% drop on the whole deposit.|Los tokens extra también pierden valor. Compara el interés con una caída del 10 % de todo el depósito.",
    ],
    [
      "The pool|El pool",
      "Only half started in USD-B, but the pool takes on more of it as its price drops. The fees do not cover the loss.|Empezaste con la mitad en USD-B, pero el pool acumula más mientras cae. Las comisiones no cubren la pérdida.",
    ],
    [
      "Neither|Ninguna",
      "Both breach the limit. Keeping USD-A satisfies this scenario only because we assumed it stays at $1.|Ambas superan el límite. Conservar USD-A cumple la regla porque hemos supuesto que mantiene la paridad.",
    ],
  ],
  start: [
    "You bought one share for $10 and sold for $11. Each transaction cost $0.75. Did you earn money?|Compraste una acción por 10 dólares y la vendiste por 11. Cada operación costó 0,75. ¿Ganaste dinero?",
    1,
    [
      "Yes, I made $1|Sí, gané un dólar",
      "The price gain was $1. Two fees cost $1.50, leaving a $0.50 loss.|El precio subió un dólar. Las dos comisiones suman 1,50, así que perdiste 0,50.",
    ],
    [
      "No, I lost $0.50|No, perdí 0,50 dólares",
      "You paid $10.75 and received $10.25. When you read a winning trade, check both prices and both costs.|Pagaste 10,75 y recuperaste 10,25. Al leer sobre una ganancia, comprueba los dos precios y los dos gastos.",
    ],
  ],
  match: [
    "What would complete the sale if the seller keeps asking $10?|¿Qué cerraría la venta si quien vende sigue pidiendo 10 dólares?",
    0,
    [
      "I agree to pay $10|Acepto pagar 10",
      "Both sides agree at $10. A quoted price alone only tells you what someone is asking.|Ambas partes aceptan 10. Antes solo conocías el precio que pedía una parte.",
    ],
    [
      "I offer $9.50|Ofrezco 9,50",
      "The gap narrowed to $0.50. The seller still has to accept your bid or you have to meet their price.|La diferencia se reduce a 0,50. Falta que alguien acepte el precio de la otra parte.",
    ],
  ],
  percent: [
    "Which $5 rise is larger in percentage terms?|¿Qué subida de 5 dólares es mayor en porcentaje?",
    0,
    [
      "$10 to $15|De 10 a 15",
      "Five is half of ten, so the gain is 50%.|Cinco es la mitad de diez. La subida es del 50 %.",
    ],
    [
      "They are equal|Son iguales",
      "The dollars match. $5 is 50% of $10 but only 5% of $100.|Los dólares coinciden. Cinco es el 50 % de diez y solo el 5 % de cien.",
    ],
  ],
  recovery: [
    "What is the result of your completed sale, ignoring fees?|Sin comisiones, ¿cuál es el resultado de tu venta?",
    1,
    [
      "+$50",
      "That would require selling at $150. You no longer had the share at that point.|Habrías tenido que vender a 150. Para entonces ya no tenías la acción.",
    ],
    [
      "−$35",
      "You received $65 after paying $100. This example cannot tell you whether holding was sensible at the time.|Recibiste 65 tras pagar 100. Este ejemplo no permite saber si entonces tenía sentido mantener la posición.",
    ],
  ],
  supply: [
    "What is certain at the current price?|¿Qué sabemos con certeza al precio actual?",
    0,
    [
      "Two orders cannot be filled|Faltan dos bocadillos",
      "Twelve wanted minus ten available gives a shortage of two at that price.|Doce pedidos menos diez disponibles dejan dos pedidos sin atender a ese precio.",
    ],
    [
      "The price will rise tomorrow|El precio subirá mañana",
      "The café could make more or sell out today. A shortage alone cannot tell us tomorrow’s price.|La cafetería podría preparar más o agotar las existencias. La escasez de hoy no determina el precio de mañana.",
    ],
  ],
  index: [
    "One stock is 80% of the index and rises 5%. The other two fall 2% each. Which way does the index move?|Una acción pesa el 80 % y sube un 5 %. Las otras dos bajan un 2 % cada una. ¿Hacia dónde va el índice?",
    0,
    [
      "Up|Sube",
      "The big stock adds 4 percentage points. The other two together subtract 0.4. The index gains 3.6%.|La mayor suma 4 puntos porcentuales. Las otras dos juntas restan 0,4. El índice sube un 3,6 %.",
    ],
    [
      "Down|Baja",
      "Counting winners misses their weight. The rising stock accounts for four fifths of the index.|Contar cuántas suben ignora su peso. La que sube representa cuatro quintas partes del índice.",
    ],
  ],
  book: [
    "One buyer and three sellers. What is the last price paid?|Un comprador y tres vendedores. ¿Cuál es el último precio pagado?",
    1,
    [
      "$10",
      "Only two shares were offered at $10. The remaining two cost $11 each.|Solo había dos acciones a 10 dólares. Las otras dos costaban 11 cada una.",
    ],
    [
      "$11",
      "The last two shares cost $11 each. The $42 total gives a $10.50 average.|Las dos últimas costaron 11 cada una. En total son 42 y la media es 10,50.",
    ],
  ],
  contract: [
    "Who can walk away from buying at $80?|¿Quién puede renunciar a comprar a 80 dólares?",
    1,
    [
      "The person who agreed to buy|Quien se comprometió a comprar",
      "That person took on an obligation. At expiry, paying $80 for something worth $70 costs $10 per barrel.|Esa persona asumió una obligación. Al vencimiento, pagar 80 por algo que vale 70 supone perder 10 por barril.",
    ],
    [
      "The person who bought the choice|Quien pagó por poder elegir",
      "This choice is a call option. Its buyer can let it expire and lose just the price of the right in this example.|Es una opción de compra o call. En este ejemplo, al dejarla vencer se pierde solo lo pagado por el derecho.",
    ],
  ],
  inflation: [
    "What does the basket cost this year?|¿Cuánto cuesta la cesta este año?",
    1,
    [
      "$102",
      "You used the price from two years ago. Apply the 2% increase to last year’s $110.|Has usado el precio de hace dos años. Aplica el 2 % a los 110 del año pasado.",
    ],
    [
      "$112.20|112,20 dólares",
      "Two percent of $110 is $2.20. Prices are still rising, just more slowly.|El 2 % de 110 son 2,20. Los precios siguen subiendo, aunque más despacio.",
    ],
  ],
  exit: [
    "The network charges $0.65 each way. How much would the round trip cost?|La red cobra 0,65 dólares por operación. ¿Cuánto cuesta comprar y vender?",
    0,
    [
      "$7.80|7,80 dólares",
      "The $6.50 difference plus $1.30 of network charges gives $7.80.|La diferencia de 6,50 más 1,30 de gastos de red da 7,80.",
    ],
    [
      "$6.50|6,50 dólares",
      "That covers the difference in quotes. Include the network charge twice.|Esa es la diferencia entre cotizaciones. Suma el gasto de red dos veces.",
    ],
  ],

  plan: [
    "Which practice rule could two people test on the same daily chart?|¿Qué regla de práctica podrían comprobar dos personas en el mismo gráfico diario?",
    0,
    [
      "Record a signal if today closes above yesterday’s high|Anota una señal si hoy cierra por encima del máximo de ayer",
      "Both can compare the same two prices. This makes the rule testable. You still need evidence about its results.|Ambas pueden comparar los mismos dos precios. Ya puedes comprobar la regla. Queda por estudiar sus resultados.",
    ],
    [
      "Record a signal when buyers look confident|Anota una señal si los compradores parecen seguros",
      "What observation would count as confidence? Choose a measurable event, then ask someone else to identify it.|¿Cómo medirías esa seguridad? Define un hecho observable y pide a otra persona que lo identifique.",
    ],
  ],
  mind: [
    "Your practice rule requires a ten-minute pause after a loss. Two minutes have passed. Which action follows it?|Tu regla exige parar diez minutos después de perder. Han pasado dos. ¿Qué acción la respeta?",
    1,
    [
      "Enter again with half the size|Volver a entrar con la mitad",
      "Changing the amount leaves the time rule unchanged. Eight minutes remain.|Cambiar el importe no modifica la regla de tiempo. Faltan ocho minutos.",
    ],
    [
      "Write down the urge and wait|Anotar el impulso y esperar",
      "You kept the rule. Once the pause is over, reassess the evidence. The timer alone gives no reason to enter.|Has seguido la regla. Después de la pausa revisa los datos. Que termine el plazo no es motivo para entrar.",
    ],
  ],
  cash: [
    "You sell the asset with buyers waiting. What could an observer conclude from that sale alone?|Vendes el activo para el que ya había compradores. ¿Qué podría deducir alguien al ver solo esa venta?",
    0,
    [
      "There was a willing buyer|Había alguien dispuesto a comprar",
      "A sale shows that two sides agreed. Your need for cash is one possible reason to sell a sound asset.|La venta muestra que dos partes llegaron a un acuerdo. Necesitar dinero puede llevar a vender un activo sólido.",
    ],
    [
      "You expected it to fall|Esperabas que bajara",
      "The sale shows what changed hands, not what you believed. The deadline might explain your choice.|La venta muestra lo que cambió de manos. Quizá tu decisión se deba al plazo para conseguir el dinero.",
    ],
  ],
  sources: [
    "All 50 links lead to the same screenshot. How many independent confirmations do you have?|Los 50 enlaces llevan a la misma captura. ¿Cuántas confirmaciones independientes tienes?",
    1,
    [
      "50",
      "You counted distribution. Trace each claim to the original announcement, then check whether the token is mentioned.|Has medido la difusión. Busca el anuncio original y comprueba si menciona el token.",
    ],
    [
      "None yet|Ninguna por ahora",
      "You found a single claim repeated 50 times. An authentic release from the app could help verify it. Even that would not prove people bought the token.|Hay una sola afirmación repetida 50 veces. Un comunicado auténtico podría confirmarla. Aun así, faltaría demostrar que se compró el token.",
    ],
  ],
  cap: [
    "The plan caps daily losses at $30. You have lost $24. The next practice trade could lose $12. Does the plan allow it as written?|El plan limita las pérdidas diarias a 30 dólares. Ya has perdido 24. La siguiente operación simulada podría perder 12. ¿Respeta el plan?",
    0,
    [
      "No, only $6 remains|No, quedan 6 dólares",
      "The planned total could reach $36. A complete rule states what to do when the next trade would exceed the remaining limit.|La pérdida prevista podría llegar a 36. La regla debe explicar qué hacer cuando la siguiente operación pueda superar el margen restante.",
    ],
    [
      "Yes, $12 is below $30|Sí, 12 es menos que 30",
      "The limit covers the full day. Add the previous $24 before you compare.|El límite es diario. Suma los 24 que ya has perdido antes de comparar.",
    ],
  ],
};
