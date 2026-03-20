// Cliente para Alpaca Markets API
// Modo: Paper Trading

import { BrokerInterface } from '../broker-interface.js';

/**
 * Adaptador para la API de Alpaca Markets.
 * Implementa BrokerInterface para operaciones de paper trading.
 */
export class AlpacaClient extends BrokerInterface {
  constructor(config) {
    super(config);
    this.api = null;
  }

  async connect() {
    try {
      // Importar dinámicamente para evitar error si no está instalado
      const Alpaca = (await import('@alpacahq/alpaca-trade-api')).default;

      this.api = new Alpaca({
        keyId: this.config.apiKey,
        secretKey: this.config.apiSecret,
        paper: this.config.baseUrl.includes('paper'),
        baseUrl: this.config.baseUrl
      });

      // Verificar conexión consultando la cuenta
      await this.api.getAccount();
      this.connected = true;
      console.log('✅ Conectado a Alpaca Markets (paper)');
      return true;
    } catch (error) {
      console.error('❌ Error conectando a Alpaca:', error.message);
      this.connected = false;
      return false;
    }
  }

  async disconnect() {
    this.api = null;
    this.connected = false;
    console.log('🔌 Desconectado de Alpaca Markets');
  }

  async getAccountInfo() {
    this._checkConnection();
    try {
      const account = await this.api.getAccount();
      return {
        id: account.id,
        status: account.status,
        currency: account.currency,
        buyingPower: parseFloat(account.buying_power),
        cash: parseFloat(account.cash),
        portfolioValue: parseFloat(account.portfolio_value),
        equity: parseFloat(account.equity),
        lastEquity: parseFloat(account.last_equity),
        daytradeCount: account.daytrade_count,
        patternDayTrader: account.pattern_day_trader
      };
    } catch (error) {
      throw new Error(`Error obteniendo info de cuenta Alpaca: ${error.message}`);
    }
  }

  async getPositions() {
    this._checkConnection();
    try {
      const positions = await this.api.getPositions();
      return positions.map(pos => ({
        symbol: pos.symbol,
        qty: parseFloat(pos.qty),
        side: pos.side,
        marketValue: parseFloat(pos.market_value),
        costBasis: parseFloat(pos.cost_basis),
        currentPrice: parseFloat(pos.current_price),
        avgEntryPrice: parseFloat(pos.avg_entry_price),
        unrealizedPL: parseFloat(pos.unrealized_pl),
        unrealizedPLPercent: parseFloat(pos.unrealized_plpc) * 100,
        changeToday: parseFloat(pos.change_today) * 100
      }));
    } catch (error) {
      throw new Error(`Error obteniendo posiciones Alpaca: ${error.message}`);
    }
  }

  async getQuote(symbol) {
    this._checkConnection();
    try {
      const snapshot = await this.api.getSnapshot(symbol);
      return {
        symbol,
        latestPrice: snapshot.latestTrade?.p || 0,
        latestSize: snapshot.latestTrade?.s || 0,
        bidPrice: snapshot.latestQuote?.bp || 0,
        askPrice: snapshot.latestQuote?.ap || 0,
        bidSize: snapshot.latestQuote?.bs || 0,
        askSize: snapshot.latestQuote?.as || 0,
        timestamp: snapshot.latestTrade?.t || new Date().toISOString()
      };
    } catch (error) {
      throw new Error(`Error obteniendo cotización de ${symbol}: ${error.message}`);
    }
  }

  async getBars(symbol, timeframe = '1Day', limit = 100) {
    this._checkConnection();
    try {
      const bars = await this.api.getBarsV2(symbol, {
        timeframe,
        limit,
        feed: 'iex'
      });

      const result = [];
      for await (const bar of bars) {
        result.push({
          timestamp: bar.Timestamp,
          open: bar.OpenPrice,
          high: bar.HighPrice,
          low: bar.LowPrice,
          close: bar.ClosePrice,
          volume: bar.Volume
        });
      }
      return result;
    } catch (error) {
      throw new Error(`Error obteniendo barras de ${symbol}: ${error.message}`);
    }
  }

  async placeOrder(order) {
    this._checkConnection();
    try {
      const alpacaOrder = await this.api.createOrder({
        symbol: order.symbol,
        qty: order.qty,
        side: order.side,
        type: order.type || 'market',
        time_in_force: order.timeInForce || 'day',
        limit_price: order.limitPrice,
        stop_price: order.stopPrice
      });

      return {
        id: alpacaOrder.id,
        clientOrderId: alpacaOrder.client_order_id,
        symbol: alpacaOrder.symbol,
        qty: parseFloat(alpacaOrder.qty),
        side: alpacaOrder.side,
        type: alpacaOrder.type,
        status: alpacaOrder.status,
        createdAt: alpacaOrder.created_at
      };
    } catch (error) {
      throw new Error(`Error colocando orden en Alpaca: ${error.message}`);
    }
  }

  async cancelOrder(orderId) {
    this._checkConnection();
    try {
      await this.api.cancelOrder(orderId);
      return true;
    } catch (error) {
      throw new Error(`Error cancelando orden ${orderId}: ${error.message}`);
    }
  }

  async getOrders(status = 'open') {
    this._checkConnection();
    try {
      const orders = await this.api.getOrders({ status });
      return orders.map(order => ({
        id: order.id,
        symbol: order.symbol,
        qty: parseFloat(order.qty),
        side: order.side,
        type: order.type,
        status: order.status,
        filledQty: parseFloat(order.filled_qty || 0),
        filledAvgPrice: parseFloat(order.filled_avg_price || 0),
        createdAt: order.created_at,
        updatedAt: order.updated_at
      }));
    } catch (error) {
      throw new Error(`Error obteniendo órdenes Alpaca: ${error.message}`);
    }
  }

  // Método privado: verificar conexión activa
  _checkConnection() {
    if (!this.connected || !this.api) {
      throw new Error('No hay conexión activa con Alpaca. Ejecutar connect() primero.');
    }
  }
}

// Adaptador factory
export function createAlpacaAdapter(config) {
  return new AlpacaClient(config);
}
