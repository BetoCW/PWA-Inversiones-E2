// Tests para el módulo de indicadores técnicos

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { sma, ema, rsi, macd, bollingerBands } from '../../src/core/indicators.js';

describe('Indicadores Técnicos', () => {

  describe('SMA (Simple Moving Average)', () => {
    it('debería calcular la SMA correctamente', () => {
      const data = [10, 20, 30, 40, 50];
      const result = sma(data, 3);
      assert.deepStrictEqual(result, [20, 30, 40]);
    });

    it('debería retornar array vacío si datos insuficientes', () => {
      const data = [10, 20];
      const result = sma(data, 5);
      assert.deepStrictEqual(result, []);
    });

    it('debería manejar período de 1', () => {
      const data = [10, 20, 30];
      const result = sma(data, 1);
      assert.deepStrictEqual(result, [10, 20, 30]);
    });
  });

  describe('EMA (Exponential Moving Average)', () => {
    it('debería calcular la EMA con primer valor igual a SMA', () => {
      const data = [10, 20, 30, 40, 50];
      const result = ema(data, 3);
      // Primer valor EMA = SMA(3) de los primeros 3 = 20
      assert.strictEqual(result[0], 20);
      assert.ok(result.length === 3);
    });

    it('debería retornar array vacío si datos insuficientes', () => {
      const data = [10];
      const result = ema(data, 5);
      assert.deepStrictEqual(result, []);
    });
  });

  describe('RSI (Relative Strength Index)', () => {
    it('debería calcular RSI entre 0 y 100', () => {
      const data = [44, 44.34, 44.09, 43.61, 44.33, 44.83, 45.10, 45.42, 45.84, 46.08,
                    45.89, 46.03, 45.61, 46.28, 46.28, 46.00, 46.03, 46.41, 46.22, 45.64];
      const result = rsi(data, 14);
      assert.ok(result.length > 0);
      result.forEach(value => {
        assert.ok(value >= 0 && value <= 100, `RSI ${value} fuera de rango`);
      });
    });

    it('debería retornar array vacío si datos insuficientes', () => {
      const result = rsi([10, 20], 14);
      assert.deepStrictEqual(result, []);
    });
  });

  describe('MACD', () => {
    it('debería retornar macdLine, signalLine y histogram', () => {
      // Datos suficientes para MACD (necesita al menos 26+ períodos)
      const data = Array.from({ length: 50 }, (_, i) => 100 + Math.sin(i * 0.5) * 10);
      const result = macd(data);
      assert.ok('macdLine' in result);
      assert.ok('signalLine' in result);
      assert.ok('histogram' in result);
    });
  });

  describe('Bollinger Bands', () => {
    it('debería retornar upper, middle y lower', () => {
      const data = Array.from({ length: 30 }, (_, i) => 100 + i);
      const result = bollingerBands(data, 20);
      assert.ok('upper' in result);
      assert.ok('middle' in result);
      assert.ok('lower' in result);
      assert.ok(result.upper.length > 0);
    });

    it('banda superior siempre mayor que inferior', () => {
      const data = Array.from({ length: 30 }, (_, i) => 100 + Math.random() * 10);
      const result = bollingerBands(data, 20);
      for (let i = 0; i < result.upper.length; i++) {
        assert.ok(result.upper[i] >= result.lower[i], 'Upper debe ser >= lower');
      }
    });

    it('debería retornar arrays vacíos si datos insuficientes', () => {
      const result = bollingerBands([10, 20], 20);
      assert.deepStrictEqual(result, { upper: [], middle: [], lower: [] });
    });
  });
});
