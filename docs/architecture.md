# Arquitectura del Sistema — PWA Inversiones E2

## Visión General

El sistema está diseñado como una arquitectura modular basada en agentes especializados con separación estricta entre la capa de documentación conceptual y la capa de ejecución técnica.

## Principios Arquitectónicos

1. **Mapeo 1:1**: Cada agente documental tiene exactamente un agente técnico correspondiente
2. **Separación de responsabilidades**: La documentación define QUÉ, la técnica implementa CÓMO
3. **Trazabilidad completa**: Cada cambio se origina en un ticket y se valida contra una spec
4. **Modularidad**: Cada componente es independiente e invocable
5. **Automatización progresiva**: El pipeline evoluciona de manual a automático

## Capas del Sistema

### Capa 1: Documentación Conceptual (`docs/`)

Define roles, responsabilidades, comportamiento esperado y reglas metodológicas.

| Archivo | Propósito |
|---------|-----------|
| `agents/orchestrator.md` | Rol y responsabilidades del Orquestador |
| `agents/developer.md` | Rol y responsabilidades del Desarrollador |
| `agents/optimizer.md` | Rol y responsabilidades del Optimizador |
| `agents/validator.md` | Rol y responsabilidades del Validador |
| `methodology/` | Definición de metodologías AI Skills + Spec Driven |
| `specs/` | Especificaciones formales de cada feature |

### Capa 2: Skills Técnicos (`.agents/skills/`)

Implementación invocable de cada agente como AI Skill con instrucciones ejecutables.

```
.agents/skills/
├── orchestrator/SKILL.md  ← Invocable: análisis, specs, tickets
├── developer/SKILL.md     ← Invocable: implementación, código
├── optimizer/SKILL.md     ← Invocable: auditoría, optimización
└── validator/SKILL.md     ← Invocable: pruebas, validación
```

### Capa 3: Código Fuente (`src/`)

Implementación ejecutable del sistema de inversiones.

```
src/
├── agents/        → Lógica programática de cada agente
├── core/          → Motor de señales e indicadores técnicos
├── integrations/  → Adaptadores para brokers (IBKR, Alpaca)
├── services/      → Servicios de negocio (portfolio, sync)
├── pipeline/      → Pipeline metodológico (gates, tickets, specs)
└── config/        → Configuración centralizada
```

### Capa 4: Frontend PWA (`app/`)

Interfaz de usuario progresiva para visualización de señales y gestión de portfolio.

## Flujo de Datos

```
[Intención/Requerimiento]
        │
        ▼
[Orquestador] → Analiza → Crea Spec → Descompone en Tickets
        │
        ▼
[Desarrollador] → Lee Ticket → Carga Skills → Implementa
        │
        ▼
[Optimizador] → Audita Código → Verifica Calidad → Sugiere Mejoras
        │
        ▼
[Validador] → Ejecuta Tests → Valida vs Spec → Aprueba/Rechaza
        │
        ▼
[Resultado Verificado] → Se despliega en el sistema
```

## Integración con Brokers

Se utiliza un patrón **Adapter** para abstraer la comunicación con cada broker:

```
broker-interface.js (contrato abstracto)
├── alpaca/client.js    → Implementa para Alpaca REST API
└── ibkr/client.js      → Implementa para IBKR TWS API
```

Métodos del contrato:
- `connect()` — Establecer conexión
- `getPositions()` — Obtener posiciones actuales
- `getQuote(symbol)` — Obtener cotización
- `placeOrder(order)` — Colocar orden
- `cancelOrder(orderId)` — Cancelar orden
- `getAccountInfo()` — Información de la cuenta

## Motor de Señales

```
market-data.js → indicators.js → strategies.js → signal-engine.js
                    │                                    │
                    ├── SMA, EMA                        ├── BUY
                    ├── RSI                             ├── SELL
                    ├── MACD                            └── HOLD
                    └── Bollinger Bands
```
