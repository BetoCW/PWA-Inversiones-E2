// Estrategias de trading basadas en indicadores técnicos
// Cada estrategia evalúa datos de mercado y retorna una señal

import { sma, ema, rsi, macd, bollingerBands } from './indicators.js';

/**
 * Estrategia de cruce de medias móviles (Golden Cross / Death Cross)
 * BUY: SMA rápida cruza por encima de SMA lenta
 * SELL: SMA rápida cruza por debajo de SMA lenta
 * @param {number[]} closePrices - Precios de cierre
 * @param {number} fastPeriod - Período rápido (default: 50)
 * @param {number} slowPeriod - Período lento (default: 200)
 * @returns {Object} { signal, confidence, reason }
 */
export function movingAverageCross(closePrices, fastPeriod = 50, slowPeriod = 200) {
  const fastSMA = sma(closePrices, fastPeriod);
  const slowSMA = sma(closePrices, slowPeriod);

  if (fastSMA.length < 2 || slowSMA.length < 2) {
    return { signal: 'HOLD', confidence: 0, reason: 'Datos insuficientes para evaluar cruce' };
  }

  // Alinear para comparar los mismos períodos
  const offset = fastSMA.length - slowSMA.length;
  const currentFast = fastSMA[fastSMA.length - 1];
  const previousFast = fastSMA[fastSMA.length - 2];
  const currentSlow = slowSMA[slowSMA.length - 1];
  const previousSlow = slowSMA[slowSMA.length - 2];

  // Golden Cross: SMA rápida cruza hacia arriba
  if (previousFast <= previousSlow && currentFast > currentSlow) {
    const distance = ((currentFast - currentSlow) / currentSlow) * 100;
    return {
      signal: 'BUY',
      confidence: Math.min(90, 60 + distance * 10),
      reason: `Golden Cross: SMA${fastPeriod} cruzó por encima de SMA${slowPeriod}`
    };
  }

  // Death Cross: SMA rápida cruza hacia abajo
  if (previousFast >= previousSlow && currentFast < currentSlow) {
    const distance = ((currentSlow - currentFast) / currentFast) * 100;
    return {
      signal: 'SELL',
      confidence: Math.min(90, 60 + distance * 10),
      reason: `Death Cross: SMA${fastPeriod} cruzó por debajo de SMA${slowPeriod}`
    };
  }

  return { signal: 'HOLD', confidence: 50, reason: 'Sin cruce de medias detectado' };
}

/**
 * Estrategia basada en RSI (sobrecompra/sobreventa)
 * BUY: RSI < 30 (sobreventa)
 * SELL: RSI > 70 (sobrecompra)
 * @param {number[]} closePrices - Precios de cierre
 * @param {number} period - Período RSI (default: 14)
 * @param {number} oversold - Nivel de sobreventa (default: 30)
 * @param {number} overbought - Nivel de sobrecompra (default: 70)
 * @returns {Object} { signal, confidence, reason, rsiValue }
 */
export function rsiStrategy(closePrices, period = 14, oversold = 30, overbought = 70) {
  const rsiValues = rsi(closePrices, period);

  if (rsiValues.length === 0) {
    return { signal: 'HOLD', confidence: 0, reason: 'Datos insuficientes para RSI', rsiValue: null };
  }

  const currentRSI = rsiValues[rsiValues.length - 1];

  if (currentRSI < oversold) {
    const confidence = Math.min(95, 70 + (oversold - currentRSI) * 2);
    return {
      signal: 'BUY',
      confidence,
      reason: `RSI en sobreventa: ${currentRSI.toFixed(2)} (< ${oversold})`,
      rsiValue: currentRSI
    };
  }

  if (currentRSI > overbought) {
    const confidence = Math.min(95, 70 + (currentRSI - overbought) * 2);
    return {
      signal: 'SELL',
      confidence,
      reason: `RSI en sobrecompra: ${currentRSI.toFixed(2)} (> ${overbought})`,
      rsiValue: currentRSI
    };
  }

  return {
    signal: 'HOLD',
    confidence: 40,
    reason: `RSI neutral: ${currentRSI.toFixed(2)}`,
    rsiValue: currentRSI
  };
}

/**
 * Estrategia basada en MACD
 * BUY: MACD cruza por encima de la línea de señal
 * SELL: MACD cruza por debajo de la línea de señal
 * @param {number[]} closePrices - Precios de cierre
 * @returns {Object} { signal, confidence, reason }
 */
export function macdStrategy(closePrices) {
  const { macdLine, signalLine, histogram } = macd(closePrices);

  if (histogram.length < 2) {
    return { signal: 'HOLD', confidence: 0, reason: 'Datos insuficientes para MACD' };
  }

  const currentHist = histogram[histogram.length - 1];
  const previousHist = histogram[histogram.length - 2];

  // Cruce alcista: histograma pasa de negativo a positivo
  if (previousHist <= 0 && currentHist > 0) {
    return {
      signal: 'BUY',
      confidence: Math.min(85, 65 + Math.abs(currentHist) * 5),
      reason: 'MACD: Cruce alcista (histograma positivo)'
    };
  }

  // Cruce bajista: histograma pasa de positivo a negativo
  if (previousHist >= 0 && currentHist < 0) {
    return {
      signal: 'SELL',
      confidence: Math.min(85, 65 + Math.abs(currentHist) * 5),
      reason: 'MACD: Cruce bajista (histograma negativo)'
    };
  }

  return { signal: 'HOLD', confidence: 45, reason: 'MACD: Sin cruce detectado' };
}

/**
 * Estrategia basada en Bandas de Bollinger
 * BUY: Precio toca o cruza banda inferior
 * SELL: Precio toca o cruza banda superior
 * @param {number[]} closePrices - Precios de cierre
 * @param {number} period - Período (default: 20)
 * @returns {Object} { signal, confidence, reason }
 */
export function bollingerStrategy(closePrices, period = 20) {
  const { upper, middle, lower } = bollingerBands(closePrices, period);

  if (upper.length === 0) {
    return { signal: 'HOLD', confidence: 0, reason: 'Datos insuficientes para Bollinger' };
  }

  const currentPrice = closePrices[closePrices.length - 1];
  const currentUpper = upper[upper.length - 1];
  const currentLower = lower[lower.length - 1];
  const currentMiddle = middle[middle.length - 1];

  // Precio en o debajo de la banda inferior: señal de compra
  if (currentPrice <= currentLower) {
    const distance = ((currentLower - currentPrice) / currentLower) * 100;
    return {
      signal: 'BUY',
      confidence: Math.min(85, 60 + distance * 10),
      reason: `Bollinger: Precio (${currentPrice.toFixed(2)}) en/debajo de banda inferior (${currentLower.toFixed(2)})`
    };
  }

  // Precio en o encima de la banda superior: señal de venta
  if (currentPrice >= currentUpper) {
    const distance = ((currentPrice - currentUpper) / currentUpper) * 100;
    return {
      signal: 'SELL',
      confidence: Math.min(85, 60 + distance * 10),
      reason: `Bollinger: Precio (${currentPrice.toFixed(2)}) en/encima de banda superior (${currentUpper.toFixed(2)})`
    };
  }

  return {
    signal: 'HOLD',
    confidence: 40,
    reason: `Bollinger: Precio dentro de bandas`
  };
}

// Lista de todas las estrategias disponibles
export const availableStrategies = [
  { id: 'ma-cross', name: 'Cruce de Medias Móviles', fn: movingAverageCross },
  { id: 'rsi', name: 'RSI (Sobrecompra/Sobreventa)', fn: rsiStrategy },
  { id: 'macd', name: 'MACD (Convergencia/Divergencia)', fn: macdStrategy },
  { id: 'bollinger', name: 'Bandas de Bollinger', fn: bollingerStrategy }
];
