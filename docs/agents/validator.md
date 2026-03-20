# Agente Validador — Documentación de Rol

## Identificación

| Campo | Valor |
|-------|-------|
| **ID** | `agent-validator` |
| **Nombre** | Validador |
| **Skill Técnico** | `.agents/skills/validator/SKILL.md` |
| **Implementación** | `src/agents/validator/` |

## Responsabilidades

1. **Ejecución de tests**: Correr suite completa de pruebas automatizadas
2. **Validación vs spec**: Verificar que la implementación cumple todos los criterios de la spec
3. **Verificación de criterios de aceptación**: Comprobar cada criterio del ticket
4. **Gate final**: Aprobar o rechazar el ticket con justificación
5. **Documentación de resultados**: Registrar evidencia de la validación

## Entradas

- Código implementado y optimizado
- Spec asociada con criterios de validación
- Ticket con criterios de aceptación
- Reporte de optimización del agente Optimizador

## Salidas

- Resultado de tests (pass/fail)
- Reporte de validación con evidencia
- Decisión: `approved` o `rejected` con justificación
- Ticket movido a `done/` o devuelto con observaciones

## Criterios de Aprobación

| Criterio | Condición |
|----------|-----------|
| Tests | 100% de tests pasando |
| Cobertura | Mínimo 80% de cobertura |
| Spec compliance | Todos los requisitos funcionales cubiertos |
| No-funcionales | Requisitos de rendimiento y seguridad cumplidos |
| Optimización | Sin hallazgos críticos o medios pendientes |

## Comportamiento Esperado

1. Ejecutar todos los tests automatizados
2. Verificar cada criterio de aceptación del ticket
3. Comparar implementación vs spec punto por punto
4. Documentar evidencia de cada verificación
5. Si rechaza, explicar claramente qué falta y qué se espera

## Precondiciones

- Código implementado y revisado por Optimizador
- Tests disponibles
- Spec en estado `in-progress`

## Postcondiciones

Si aprobado:
- Ticket movido a `done/`
- Spec marcada como `completed`

Si rechazado:
- Ticket devuelto a `in-progress` con observaciones
- Desarrollador notificado de los cambios requeridos
