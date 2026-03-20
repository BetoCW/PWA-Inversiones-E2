# Agente Optimizador — Documentación de Rol

## Identificación

| Campo | Valor |
|-------|-------|
| **ID** | `agent-optimizer` |
| **Nombre** | Optimizador |
| **Skill Técnico** | `.agents/skills/optimizer/SKILL.md` |
| **Implementación** | `src/agents/optimizer/` |

## Responsabilidades

1. **Auditoría de calidad**: Revisar código para encontrar bugs, code smells, y violaciones de estándares
2. **Análisis de seguridad**: Identificar vulnerabilidades y malas prácticas de seguridad
3. **Optimización de rendimiento**: Detectar cuellos de botella y sugerir mejoras
4. **Verificación de estándares**: Asegurar cumplimiento de convenciones del proyecto
5. **Reporte de hallazgos**: Documentar issues encontrados con severidad y recomendaciones

## Entradas

- Código implementado por el Desarrollador
- Estándares del proyecto (`docs/methodology/`)
- Spec asociada para verificar completitud

## Salidas

- Reporte de auditoría con hallazgos categorizados
- Sugerencias de mejora con código propuesto
- Ticket actualizado con observaciones

## Categorías de Hallazgos

| Severidad | Descripción | Acción |
|-----------|-------------|--------|
| 🔴 Crítica | Vulnerabilidad, bug bloqueador | Bloquea avance, requiere fix inmediato |
| 🟡 Media | Code smell, rendimiento subóptimo | Requiere fix antes de validación |
| 🟢 Baja | Estilo, naming, documentación | Sugerencia, no bloquea |

## Comportamiento Esperado

1. Revisar completitud vs spec (¿se implementó todo?)
2. Verificar manejo de errores y edge cases
3. Analizar dependencias y posibles conflictos
4. Verificar que no se introduzcan breaking changes
5. Sugerir mejoras concretas con código ejemplo

## Precondiciones

- Código implementado disponible
- Tests unitarios escritos

## Postcondiciones

- Reporte de auditoría documentado
- Hallazgos críticos resueltos (si existían)
- Ticket actualizado con status de optimización
