// Tests para el motor de señales

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { SignalEngine, getSignalEngine } from '../../src/core/signal-engine.js';

describe('Signal Engine', () => {

  describe('evaluate()', () => {
    it('debería retornar HOLD sin datos de precios', () => {
      const engine = new SignalEngine();
      const result = engine.evaluate('AAPL', []);
      assert.strictEqual(result.signal, 'HOLD');
      assert.strictEqual(result.confidence, 0);
    });

    it('debería retornar un objeto de señal válido', () => {
      const engine = new SignalEngine();
      const prices = Array.from({ length: 250 }, (_, i) => 150 + Math.sin(i * 0.1) * 20);
      const result = engine.evaluate('AAPL', prices);

      assert.ok('symbol' in result);
      assert.ok('signal' in result);
      assert.ok('confidence' in result);
      assert.ok('strategies' in result);
      assert.ok('timestamp' in result);
      assert.ok(['BUY', 'SELL', 'HOLD'].includes(result.signal));
    });

    it('debería almacenar la señal activa', () => {
      const engine = new SignalEngine();
      const prices = Array.from({ length: 250 }, (_, i) => 150 + i * 0.5);
      engine.evaluate('MSFT', prices);

      const stored = engine.getSignal('MSFT');
      assert.ok(stored !== null);
      assert.strictEqual(stored.symbol, 'MSFT');
    });
  });

  describe('getSignalEngine() singleton', () => {
    it('debería retornar la misma instancia', () => {
      const engine1 = getSignalEngine();
      const engine2 = getSignalEngine();
      assert.strictEqual(engine1, engine2);
    });
  });

  describe('getAllSignals()', () => {
    it('debería retornar todas las señales activas', () => {
      const engine = new SignalEngine();
      const prices = Array.from({ length: 250 }, (_, i) => 100 + i);

      engine.evaluate('AAPL', prices);
      engine.evaluate('GOOGL', prices);

      const all = engine.getAllSignals();
      assert.strictEqual(all.length, 2);
    });
  });

  describe('clearSignals()', () => {
    it('debería limpiar todas las señales', () => {
      const engine = new SignalEngine();
      const prices = Array.from({ length: 250 }, (_, i) => 100 + i);
      engine.evaluate('AAPL', prices);
      engine.clearSignals();
      assert.strictEqual(engine.getAllSignals().length, 0);
    });
  });
});
