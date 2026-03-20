// Motor central de señales
// Procesa datos de mercado, aplica estrategias y genera señales BUY/SELL/HOLD

import { availableStrategies } from './strategies.js';
import { app } from '../config/app.config.js';

/**
 * Motor de señales de inversión.
 * Evalúa un símbolo contra múltiples estrategias y genera una señal consolidada.
 */
export class SignalEngine {
  constructor() {
    this.strategies = availableStrategies;
    this.activeSignals = new Map();
  }

  /**
   * Evalúa un símbolo contra todas las estrategias activas
   * @param {string} symbol - Símbolo del activo (ej: 'AAPL')
   * @param {number[]} closePrices - Precios de cierre históricos
   * @returns {Object} Señal consolidada con detalles por estrategia
   */
  evaluate(symbol, closePrices) {
    if (!closePrices || closePrices.length === 0) {
      return this._createSignal(symbol, 'HOLD', 0, 'Sin datos de precios disponibles', []);
    }

    // Evaluar cada estrategia
    const results = this.strategies.map(strategy => {
      try {
        const result = strategy.fn(closePrices);
        return {
          strategyId: strategy.id,
          strategyName: strategy.name,
          ...result
        };
      } catch (error) {
        return {
          strategyId: strategy.id,
          strategyName: strategy.name,
          signal: 'HOLD',
          confidence: 0,
          reason: `Error: ${error.message}`
        };
      }
    });

    // Consolidar señales por votación ponderada
    const consolidated = this._consolidateSignals(results);
    const signal = this._createSignal(
      symbol,
      consolidated.signal,
      consolidated.confidence,
      consolidated.reason,
      results
    );

    // Almacenar señal activa
    this.activeSignals.set(symbol, signal);

    // Limitar señales activas
    if (this.activeSignals.size > app.signals.maxActiveSignals) {
      // Eliminar la más antigua
      const firstKey = this.activeSignals.keys().next().value;
      this.activeSignals.delete(firstKey);
    }

    return signal;
  }

  /**
   * Obtiene la señal activa más reciente de un símbolo
   * @param {string} symbol - Símbolo del activo
   * @returns {Object|null} Señal activa o null
   */
  getSignal(symbol) {
    return this.activeSignals.get(symbol) || null;
  }

  /**
   * Obtiene todas las señales activas
   * @returns {Object[]} Array de señales activas
   */
  getAllSignals() {
    return Array.from(this.activeSignals.values());
  }

  /**
   * Limpia todas las señales activas
   */
  clearSignals() {
    this.activeSignals.clear();
  }

  /**
   * Consolida múltiples resultados de estrategias en una señal unificada
   * Usa votación ponderada por confianza
   */
  _consolidateSignals(results) {
    const votes = { BUY: 0, SELL: 0, HOLD: 0 };
    let totalConfidence = 0;
    const reasons = [];

    for (const result of results) {
      votes[result.signal] += result.confidence;
      totalConfidence += result.confidence;

      if (result.signal !== 'HOLD') {
        reasons.push(result.reason);
      }
    }

    // Determinar señal ganadora
    let winningSignal = 'HOLD';
    let maxVotes = votes.HOLD;

    if (votes.BUY > maxVotes) {
      winningSignal = 'BUY';
      maxVotes = votes.BUY;
    }
    if (votes.SELL > maxVotes) {
      winningSignal = 'SELL';
      maxVotes = votes.SELL;
    }

    // Calcular confianza consolidada
    const consolidatedConfidence = totalConfidence > 0
      ? Math.round((maxVotes / totalConfidence) * 100)
      : 0;

    // Determinar nivel de confianza
    let confidenceLevel;
    if (consolidatedConfidence >= 80) {
      confidenceLevel = app.signals.confidence.HIGH;
    } else if (consolidatedConfidence >= 50) {
      confidenceLevel = app.signals.confidence.MEDIUM;
    } else {
      confidenceLevel = app.signals.confidence.LOW;
    }

    return {
      signal: winningSignal,
      confidence: consolidatedConfidence,
      confidenceLevel,
      reason: reasons.length > 0
        ? reasons.join(' | ')
        : 'Sin señales activas de las estrategias'
    };
  }

  /**
   * Crea un objeto de señal estandarizado
   */
  _createSignal(symbol, signal, confidence, reason, strategyResults) {
    return {
      symbol,
      signal,
      confidence,
      confidenceLevel: confidence >= 80 ? 'high' : confidence >= 50 ? 'medium' : 'low',
      reason,
      strategies: strategyResults,
      timestamp: new Date().toISOString(),
      source: 'signal-engine'
    };
  }
}

// Instancia singleton
let engineInstance = null;

export function getSignalEngine() {
  if (!engineInstance) {
    engineInstance = new SignalEngine();
  }
  return engineInstance;
}
