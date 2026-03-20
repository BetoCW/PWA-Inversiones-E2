// Biblioteca de indicadores técnicos
// Implementación de SMA, EMA, RSI, MACD, Bollinger Bands

/**
 * Calcula la Media Móvil Simple (SMA)
 * @param {number[]} data - Datos de precios
 * @param {number} period - Período de la media
 * @returns {number[]} Valores SMA
 */
export function sma(data, period) {
  if (data.length < period) return [];

  const result = [];
  for (let i = period - 1; i < data.length; i++) {
    let sum = 0;
    for (let j = 0; j < period; j++) {
      sum += data[i - j];
    }
    result.push(sum / period);
  }
  return result;
}

/**
 * Calcula la Media Móvil Exponencial (EMA)
 * @param {number[]} data - Datos de precios
 * @param {number} period - Período de la media
 * @returns {number[]} Valores EMA
 */
export function ema(data, period) {
  if (data.length < period) return [];

  const multiplier = 2 / (period + 1);
  const result = [];

  // Primer valor EMA = SMA del primer período
  let sum = 0;
  for (let i = 0; i < period; i++) {
    sum += data[i];
  }
  result.push(sum / period);

  // Valores subsecuentes
  for (let i = period; i < data.length; i++) {
    const value = (data[i] - result[result.length - 1]) * multiplier + result[result.length - 1];
    result.push(value);
  }
  return result;
}

/**
 * Calcula el Índice de Fuerza Relativa (RSI)
 * @param {number[]} data - Datos de precios de cierre
 * @param {number} period - Período (típicamente 14)
 * @returns {number[]} Valores RSI (0-100)
 */
export function rsi(data, period = 14) {
  if (data.length < period + 1) return [];

  const gains = [];
  const losses = [];

  // Calcular cambios
  for (let i = 1; i < data.length; i++) {
    const change = data[i] - data[i - 1];
    gains.push(change > 0 ? change : 0);
    losses.push(change < 0 ? Math.abs(change) : 0);
  }

  const result = [];

  // Primer RSI: promedio simple
  let avgGain = gains.slice(0, period).reduce((a, b) => a + b, 0) / period;
  let avgLoss = losses.slice(0, period).reduce((a, b) => a + b, 0) / period;

  if (avgLoss === 0) {
    result.push(100);
  } else {
    const rs = avgGain / avgLoss;
    result.push(100 - (100 / (1 + rs)));
  }

  // RSI subsecuentes: promedio suavizado
  for (let i = period; i < gains.length; i++) {
    avgGain = (avgGain * (period - 1) + gains[i]) / period;
    avgLoss = (avgLoss * (period - 1) + losses[i]) / period;

    if (avgLoss === 0) {
      result.push(100);
    } else {
      const rs = avgGain / avgLoss;
      result.push(100 - (100 / (1 + rs)));
    }
  }

  return result;
}

/**
 * Calcula el MACD (Moving Average Convergence Divergence)
 * @param {number[]} data - Datos de precios de cierre
 * @param {number} fastPeriod - Período rápido (típicamente 12)
 * @param {number} slowPeriod - Período lento (típicamente 26)
 * @param {number} signalPeriod - Período de señal (típicamente 9)
 * @returns {Object} { macdLine, signalLine, histogram }
 */
export function macd(data, fastPeriod = 12, slowPeriod = 26, signalPeriod = 9) {
  const fastEMA = ema(data, fastPeriod);
  const slowEMA = ema(data, slowPeriod);

  // Alinear las EMA (la lenta tiene menos valores)
  const offset = fastEMA.length - slowEMA.length;
  const macdLine = [];

  for (let i = 0; i < slowEMA.length; i++) {
    macdLine.push(fastEMA[i + offset] - slowEMA[i]);
  }

  // Línea de señal: EMA del MACD
  const signalLine = ema(macdLine, signalPeriod);

  // Histograma: MACD - Señal
  const histogramOffset = macdLine.length - signalLine.length;
  const histogram = [];
  for (let i = 0; i < signalLine.length; i++) {
    histogram.push(macdLine[i + histogramOffset] - signalLine[i]);
  }

  return { macdLine, signalLine, histogram };
}

/**
 * Calcula las Bandas de Bollinger
 * @param {number[]} data - Datos de precios
 * @param {number} period - Período (típicamente 20)
 * @param {number} stdDev - Desviaciones estándar (típicamente 2)
 * @returns {Object} { upper, middle, lower }
 */
export function bollingerBands(data, period = 20, stdDev = 2) {
  if (data.length < period) return { upper: [], middle: [], lower: [] };

  const middle = sma(data, period);
  const upper = [];
  const lower = [];

  for (let i = period - 1; i < data.length; i++) {
    // Calcular desviación estándar
    const slice = data.slice(i - period + 1, i + 1);
    const mean = slice.reduce((a, b) => a + b, 0) / period;
    const variance = slice.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / period;
    const sd = Math.sqrt(variance);

    const idx = i - period + 1;
    upper.push(middle[idx] + (stdDev * sd));
    lower.push(middle[idx] - (stdDev * sd));
  }

  return { upper, middle, lower };
}
