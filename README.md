# PWA Inversiones E2 — Señales de Inversión

Sistema de señales de compra/venta para la bolsa de Estados Unidos con arquitectura modular basada en agentes especializados.

## 🏗️ Arquitectura

El sistema utiliza una metodología híbrida **AI Skills Development + Spec Driven Assistance AI** con cuatro agentes especializados:

| Agente | Rol | Capa Doc | Capa Técnica |
|--------|-----|----------|--------------|
| **Orquestador** | Análisis y diseño | `docs/agents/orchestrator.md` | `.agents/skills/orchestrator/` |
| **Desarrollador** | Implementación | `docs/agents/developer.md` | `.agents/skills/developer/` |
| **Optimizador** | Calidad y rendimiento | `docs/agents/optimizer.md` | `.agents/skills/optimizer/` |
| **Validador** | Pruebas y cumplimiento | `docs/agents/validator.md` | `.agents/skills/validator/` |

## 📁 Estructura del Proyecto

```
├── .agents/          → Skills y workflows invocables (capa técnica AI)
├── docs/             → Documentación conceptual y especificaciones
├── tickets/          → Tickets trazables con ciclo de vida
├── src/              → Código fuente del sistema
│   ├── agents/       → Implementación ejecutable de agentes
│   ├── core/         → Motor de señales e indicadores
│   ├── integrations/ → Integraciones con brokers (IBKR, Alpaca)
│   ├── services/     → Servicios de negocio
│   ├── pipeline/     → Pipeline metodológico automatizado
│   └── config/       → Configuración centralizada
├── app/              → Frontend PWA (Next.js)
├── public/           → Assets estáticos y PWA manifest
└── tests/            → Tests automatizados
```

## 🚀 Quick Start

```bash
# Instalar dependencias
npm install

# Iniciar en modo desarrollo
npm run dev

# Ejecutar tests
npm test
```

## 📋 Metodología

El flujo de trabajo se basa en:

1. **Intención** → Se define un requerimiento
2. **Orquestador** → Analiza, crea spec y tickets
3. **Desarrollador** → Implementa usando skills disponibles
4. **Optimizador** → Audita calidad, seguridad, rendimiento
5. **Validador** → Ejecuta pruebas y aprueba/rechaza

Cada paso es trazable desde la definición hasta la implementación mediante tickets y especificaciones formales.

## 🔧 Integraciones

- **Interactive Brokers (IBKR)** — TWS API, modo paper
- **Alpaca Markets** — REST API, modo paper trading

## 📊 Señales Soportadas

Indicadores técnicos: SMA, EMA, RSI, MACD, Bollinger Bands

## ⚙️ Configuración

Las variables de entorno se configuran en `.env`:

```env
ALPACA_API_KEY=your_key
ALPACA_API_SECRET=your_secret
ALPACA_BASE_URL=https://paper-api.alpaca.markets
IBKR_HOST=127.0.0.1
IBKR_PORT=7497
```
