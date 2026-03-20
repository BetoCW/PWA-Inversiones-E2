// Servicio de sincronización de posiciones
// Sincroniza posiciones entre el broker y el sistema local

import { createAlpacaAdapter } from '../integrations/alpaca/adapter.js';
import { brokers, defaultBroker } from '../config/brokers.config.js';

/**
 * Servicio de sincronización de posiciones
 * Mantiene un estado local sincronizado con las posiciones del broker
 */
export class PositionSync {
  constructor() {
    this.positions = new Map();
    this.lastSync = null;
    this.broker = null;
  }

  /**
   * Inicializa la conexión con el broker configurado
   * @returns {Promise<boolean>} true si se conectó exitosamente
   */
  async initialize() {
    const brokerConfig = brokers[defaultBroker];
    if (!brokerConfig || !brokerConfig.enabled) {
      console.log('⚠️  Broker no configurado o deshabilitado');
      return false;
    }

    if (defaultBroker === 'alpaca') {
      this.broker = createAlpacaAdapter(brokerConfig.config);
    }

    return await this.broker.connect();
  }

  /**
   * Sincroniza posiciones con el broker
   * @returns {Promise<Object>} Resultado de la sincronización
   */
  async sync() {
    if (!this.broker || !this.broker.connected) {
      return { success: false, reason: 'No hay conexión con el broker' };
    }

    try {
      const brokerPositions = await this.broker.getPositions();

      // Actualizar mapa local
      const previousCount = this.positions.size;
      this.positions.clear();

      for (const pos of brokerPositions) {
        this.positions.set(pos.symbol, {
          ...pos,
          syncedAt: new Date().toISOString()
        });
      }

      this.lastSync = new Date().toISOString();

      return {
        success: true,
        positionsCount: this.positions.size,
        previousCount,
        newPositions: this.positions.size - previousCount,
        syncedAt: this.lastSync
      };
    } catch (error) {
      return { success: false, reason: error.message };
    }
  }

  /**
   * Obtiene todas las posiciones sincronizadas
   * @returns {Object[]} Lista de posiciones
   */
  getAll() {
    return Array.from(this.positions.values());
  }

  /**
   * Obtiene una posición específica
   * @param {string} symbol - Símbolo del activo
   * @returns {Object|null} Posición o null
   */
  get(symbol) {
    return this.positions.get(symbol) || null;
  }

  /**
   * Calcula el valor total del portfolio
   * @returns {Object} Resumen del portfolio
   */
  getPortfolioSummary() {
    const positions = this.getAll();
    return {
      totalPositions: positions.length,
      totalMarketValue: positions.reduce((sum, p) => sum + (p.marketValue || 0), 0),
      totalUnrealizedPL: positions.reduce((sum, p) => sum + (p.unrealizedPL || 0), 0),
      lastSync: this.lastSync
    };
  }
}
