// Configuración de brokers
// Credenciales se cargan desde variables de entorno

export const brokers = {
  alpaca: {
    id: 'broker-alpaca',
    name: 'Alpaca Markets',
    enabled: true,
    mode: 'paper', // 'paper' | 'live'
    config: {
      apiKey: process.env.ALPACA_API_KEY || '',
      apiSecret: process.env.ALPACA_API_SECRET || '',
      baseUrl: process.env.ALPACA_BASE_URL || 'https://paper-api.alpaca.markets',
      dataUrl: process.env.ALPACA_DATA_URL || 'https://data.alpaca.markets',
      apiVersion: 'v2'
    }
  },
  ibkr: {
    id: 'broker-ibkr',
    name: 'Interactive Brokers',
    enabled: false, // Requiere TWS/Gateway corriendo
    mode: 'paper',
    config: {
      host: process.env.IBKR_HOST || '127.0.0.1',
      port: parseInt(process.env.IBKR_PORT || '7497', 10), // 7497=paper, 7496=live
      clientId: parseInt(process.env.IBKR_CLIENT_ID || '1', 10)
    }
  }
};

// Broker activo por defecto
export const defaultBroker = 'alpaca';

// Configuración de mercado
export const market = {
  exchange: 'US',
  currency: 'USD',
  tradingHours: {
    open: '09:30',
    close: '16:00',
    timezone: 'America/New_York'
  },
  preMarket: {
    open: '04:00',
    close: '09:30'
  },
  afterHours: {
    open: '16:00',
    close: '20:00'
  }
};
