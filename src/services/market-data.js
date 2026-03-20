// Servicio de datos de mercado
// Obtiene datos de mercado a través del broker activo

import { createAlpacaAdapter } from '../integrations/alpaca/adapter.js';
import { brokers, defaultBroker } from '../config/brokers.config.js';

/**
 * Servicio de datos de mercado
 * Provee acceso unificado a cotizaciones y datos históricos
 */
export class MarketDataService {
  constructor() {
    this.broker = null;
    this.cache = new Map();
    this.cacheExpiry = 30000; // 30 segundos
  }

  /**
   * Inicializa conexión con el broker para datos de mercado
   * @returns {Promise<boolean>}
   */
  async initialize() {
    const brokerConfig = brokers[defaultBroker];
    if (!brokerConfig) return false;

    if (defaultBroker === 'alpaca') {
      this.broker = createAlpacaAdapter(brokerConfig.config);
    }

    return await this.broker.connect();
  }

  /**
   * Obtiene cotización actual de un símbolo (con caché)
   * @param {string} symbol - Símbolo del activo
   * @returns {Promise<Object>} Datos de cotización
   */
  async getQuote(symbol) {
    const cacheKey = `quote:${symbol}`;
    const cached = this._getFromCache(cacheKey);
    if (cached) return cached;

    if (!this.broker?.connected) {
      throw new Error('Servicio de datos no inicializado');
    }

    const quote = await this.broker.getQuote(symbol);
    this._setCache(cacheKey, quote);
    return quote;
  }

  /**
   * Obtiene datos históricos OHLCV
   * @param {string} symbol - Símbolo del activo
   * @param {string} timeframe - Marco temporal
   * @param {number} limit - Cantidad de barras
   * @returns {Promise<Array>} Datos OHLCV
   */
  async getBars(symbol, timeframe = '1Day', limit = 100) {
    const cacheKey = `bars:${symbol}:${timeframe}:${limit}`;
    const cached = this._getFromCache(cacheKey);
    if (cached) return cached;

    if (!this.broker?.connected) {
      throw new Error('Servicio de datos no inicializado');
    }

    const bars = await this.broker.getBars(symbol, timeframe, limit);
    this._setCache(cacheKey, bars);
    return bars;
  }

  /**
   * Obtiene precios de cierre para un símbolo (útil para indicadores)
   * @param {string} symbol - Símbolo del activo
   * @param {number} periods - Número de períodos
   * @returns {Promise<number[]>} Array de precios de cierre
   */
  async getClosePrices(symbol, periods = 200) {
    const bars = await this.getBars(symbol, '1Day', periods);
    return bars.map(bar => bar.close);
  }

  /**
   * Limpia la caché
   */
  clearCache() {
    this.cache.clear();
  }

  _getFromCache(key) {
    const entry = this.cache.get(key);
    if (!entry) return null;
    if (Date.now() - entry.timestamp > this.cacheExpiry) {
      this.cache.delete(key);
      return null;
    }
    return entry.data;
  }

  _setCache(key, data) {
    this.cache.set(key, { data, timestamp: Date.now() });
  }
}
