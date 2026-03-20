# Metodología Híbrida — AI Skills Development + Spec Driven

## Descripción

Este proyecto utiliza una metodología híbrida que combina dos enfoques complementarios para el desarrollo asistido por IA:

1. **AI Skills Development**: Núcleo operativo con skills reutilizables, plantillas estandarizadas, tickets trazables y conocimiento estructurado.

2. **Spec Driven Assistance AI**: Formalización mediante especificaciones, validación previa a ejecución y control de cambios.

## Objetivo

Evolucionar desde prompts manuales largos y propensos a errores hacia invocaciones directas de agentes que cargan automáticamente contexto, habilidades, estándares y reglas.

## Componentes

| Componente | Ubicación | Propósito |
|------------|-----------|-----------|
| Skills | `.agents/skills/` | Capacidades invocables por agente |
| Workflows | `.agents/workflows/` | Flujos automatizados de trabajo |
| Specs | `docs/specs/` | Especificaciones formales |
| Tickets | `tickets/` | Unidades de trabajo trazables |
| Agentes Doc | `docs/agents/` | Definición de roles |
| Agentes Tech | `src/agents/` | Implementación ejecutable |

## Principios

1. Cada desarrollo parte de una intención claramente definida
2. Pasa por análisis, implementación, optimización y validación
3. Termina en un resultado consistente y verificable
4. Mantiene trazabilidad completa desde definición hasta implementación
