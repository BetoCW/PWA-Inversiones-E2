// Interfaz abstracta para brokers
// Todos los adaptadores de broker deben implementar esta interfaz

/**
 * Interfaz base para la comunicación con brokers.
 * Cada broker concreto (Alpaca, IBKR) extiende esta clase
 * e implementa los métodos abstractos.
 */
export class BrokerInterface {
  constructor(config) {
    if (new.target === BrokerInterface) {
      throw new Error('BrokerInterface es una clase abstracta y no puede instanciarse directamente');
    }
    this.config = config;
    this.connected = false;
  }

  /**
   * Establece conexión con el broker
   * @returns {Promise<boolean>} true si la conexión fue exitosa
   */
  async connect() {
    throw new Error('Método connect() no implementado');
  }

  /**
   * Cierra la conexión con el broker
   * @returns {Promise<void>}
   */
  async disconnect() {
    throw new Error('Método disconnect() no implementado');
  }

  /**
   * Obtiene información de la cuenta
   * @returns {Promise<Object>} Datos de la cuenta (balance, buying power, etc.)
   */
  async getAccountInfo() {
    throw new Error('Método getAccountInfo() no implementado');
  }

  /**
   * Obtiene las posiciones actuales
   * @returns {Promise<Array>} Lista de posiciones abiertas
   */
  async getPositions() {
    throw new Error('Método getPositions() no implementado');
  }

  /**
   * Obtiene cotización actual de un símbolo
   * @param {string} symbol - Símbolo del activo (ej: 'AAPL')
   * @returns {Promise<Object>} Datos de cotización
   */
  async getQuote(symbol) {
    throw new Error('Método getQuote() no implementado');
  }

  /**
   * Obtiene datos históricos de un símbolo
   * @param {string} symbol - Símbolo del activo
   * @param {string} timeframe - Marco temporal ('1Min', '5Min', '1Hour', '1Day')
   * @param {number} limit - Cantidad de barras
   * @returns {Promise<Array>} Datos OHLCV
   */
  async getBars(symbol, timeframe, limit) {
    throw new Error('Método getBars() no implementado');
  }

  /**
   * Coloca una orden
   * @param {Object} order - Datos de la orden
   * @param {string} order.symbol - Símbolo
   * @param {number} order.qty - Cantidad
   * @param {string} order.side - 'buy' | 'sell'
   * @param {string} order.type - 'market' | 'limit' | 'stop' | 'stop_limit'
   * @param {number} [order.limitPrice] - Precio límite
   * @param {number} [order.stopPrice] - Precio stop
   * @param {string} [order.timeInForce] - 'day' | 'gtc' | 'ioc' | 'fok'
   * @returns {Promise<Object>} Orden creada
   */
  async placeOrder(order) {
    throw new Error('Método placeOrder() no implementado');
  }

  /**
   * Cancela una orden existente
   * @param {string} orderId - ID de la orden
   * @returns {Promise<boolean>} true si se canceló exitosamente
   */
  async cancelOrder(orderId) {
    throw new Error('Método cancelOrder() no implementado');
  }

  /**
   * Obtiene órdenes activas
   * @param {string} [status] - Filtro por estado: 'open' | 'closed' | 'all'
   * @returns {Promise<Array>} Lista de órdenes
   */
  async getOrders(status = 'open') {
    throw new Error('Método getOrders() no implementado');
  }
}
