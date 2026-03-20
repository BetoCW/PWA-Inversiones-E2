// Configuración general de la aplicación

export const app = {
  name: 'PWA Inversiones E2',
  version: '0.1.0',
  description: 'Sistema de señales de compra/venta para la bolsa de Estados Unidos',
  environment: process.env.NODE_ENV || 'development',

  // Rutas del proyecto
  paths: {
    docs: 'docs/',
    specs: 'docs/specs/',
    tickets: 'tickets/',
    agents: 'src/agents/',
    skills: '.agents/skills/',
    workflows: '.agents/workflows/'
  },

  // Configuración del motor de señales
  signals: {
    // Intervalo de actualización en milisegundos
    updateInterval: 60000, // 1 minuto
    // Máximo de señales activas simultáneas
    maxActiveSignals: 50,
    // Tipos de señal
    types: {
      BUY: 'BUY',
      SELL: 'SELL',
      HOLD: 'HOLD'
    },
    // Niveles de confianza
    confidence: {
      HIGH: 'high',     // ≥ 80%
      MEDIUM: 'medium', // 50-79%
      LOW: 'low'        // < 50%
    }
  },

  // Configuración del pipeline metodológico
  pipeline: {
    // Gates automáticos habilitados
    autoGates: true,
    // Requiere aprobación manual para specs
    requireManualSpecApproval: true,
    // Cobertura mínima de tests para aprobar
    minTestCoverage: 80
  }
};
