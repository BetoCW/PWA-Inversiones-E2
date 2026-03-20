// Cliente para Interactive Brokers TWS API
// Modo: Paper Trading (puerto 7497)

import { BrokerInterface } from '../broker-interface.js';

/**
 * Adaptador para Interactive Brokers (TWS/Gateway).
 * Implementa BrokerInterface para operaciones de paper trading.
 *
 * NOTA: Requiere que TWS o IB Gateway esté corriendo localmente.
 * La conexión se realiza vía socket TCP.
 */
export class IBKRClient extends BrokerInterface {
  constructor(config) {
    super(config);
    this.client = null;
    this.nextOrderId = 0;
    this.accountId = '';
  }

  async connect() {
    try {
      // IBKR usa una conexión socket, se implementa con la biblioteca ib-tws-api
      // Por ahora, estructura base para cuando se instale la dependencia
      console.log(`🔌 Conectando a IBKR en ${this.config.host}:${this.config.port}...`);

      // TODO: Implementar conexión real cuando se configure TWS/Gateway
      // La implementación completa requiere:
      // 1. TWS o IB Gateway corriendo en el host/port configurado
      // 2. API Connections habilitadas en TWS Settings
      // 3. El clientId no esté en uso por otra conexión

      this.connected = false;
      console.log('⚠️  IBKR: Conexión no disponible. Requiere TWS/Gateway activo.');
      return false;
    } catch (error) {
      console.error('❌ Error conectando a IBKR:', error.message);
      this.connected = false;
      return false;
    }
  }

  async disconnect() {
    if (this.client) {
      // Cerrar conexión socket
      this.client = null;
    }
    this.connected = false;
    console.log('🔌 Desconectado de IBKR');
  }

  async getAccountInfo() {
    this._checkConnection();
    // TODO: Implementar con reqAccountSummary
    return {
      id: this.accountId,
      status: 'active',
      currency: 'USD',
      buyingPower: 0,
      cash: 0,
      portfolioValue: 0,
      equity: 0,
      lastEquity: 0
    };
  }

  async getPositions() {
    this._checkConnection();
    // TODO: Implementar con reqPositions
    return [];
  }

  async getQuote(symbol) {
    this._checkConnection();
    // TODO: Implementar con reqMktData
    return {
      symbol,
      latestPrice: 0,
      bidPrice: 0,
      askPrice: 0,
      timestamp: new Date().toISOString()
    };
  }

  async getBars(symbol, timeframe = '1 day', limit = 100) {
    this._checkConnection();
    // TODO: Implementar con reqHistoricalData
    return [];
  }

  async placeOrder(order) {
    this._checkConnection();
    // TODO: Implementar con placeOrder
    const orderId = this.nextOrderId++;
    return {
      id: orderId.toString(),
      symbol: order.symbol,
      qty: order.qty,
      side: order.side,
      type: order.type || 'market',
      status: 'submitted',
      createdAt: new Date().toISOString()
    };
  }

  async cancelOrder(orderId) {
    this._checkConnection();
    // TODO: Implementar con cancelOrder
    return true;
  }

  async getOrders(status = 'open') {
    this._checkConnection();
    // TODO: Implementar con reqOpenOrders / reqAllOpenOrders
    return [];
  }

  // Método privado: verificar conexión activa
  _checkConnection() {
    if (!this.connected || !this.client) {
      throw new Error('No hay conexión activa con IBKR. Verificar que TWS/Gateway esté corriendo y ejecutar connect().');
    }
  }
}

// Adaptador factory
export function createIBKRAdapter(config) {
  return new IBKRClient(config);
}
