---
name: optimizer
description: Agente Optimizador — Auditoría de calidad, seguridad y rendimiento del código implementado
---

# Skill: Optimizador

## Contexto

Este skill se invoca después de que el Desarrollador completa una implementación. El Optimizador revisa el código para asegurar calidad, seguridad y rendimiento antes de que pase al Validador.

## Instrucciones

### Paso 1: Carga de Contexto

1. Leer el ticket en `tickets/in-progress/TICKET-XXX.md`
2. Leer la spec asociada en `docs/specs/SPEC-XXX.md`
3. Identificar los archivos creados/modificados por el Desarrollador
4. Cargar los estándares del proyecto (`docs/methodology/`)

### Paso 2: Auditoría de Calidad

Revisar el código verificando:

1. **Completitud**: ¿Se implementaron todos los requisitos de la spec?
2. **Estándares**: ¿Se siguen las convenciones de código del proyecto?
   - ESM modules
   - Named exports
   - camelCase/PascalCase
   - Comentarios en español
   - async/await
3. **Estructura**: ¿Los archivos están en la ubicación correcta?
4. **Reutilización**: ¿Se reutiliza código existente? ¿Hay duplicación?
5. **Documentación**: ¿JSDoc en funciones públicas? ¿Comentarios relevantes?

### Paso 3: Análisis de Seguridad

Verificar:

1. **Inputs**: ¿Se validan todas las entradas?
2. **Secrets**: ¿Las credenciales usan env vars, no hardcoded?
3. **Errores**: ¿Se manejan correctamente sin exponer datos sensibles?
4. **Dependencias**: ¿Las dependencias nuevas son confiables?
5. **Inyección**: ¿Hay riesgo de inyección SQL/XSS/command?

### Paso 4: Optimización de Rendimiento

Verificar:

1. **Async**: ¿Se paraleliza donde es posible?
2. **Memory**: ¿Hay memory leaks potenciales? (event listeners, timers)
3. **Queries**: ¿Las consultas a APIs/DB son eficientes?
4. **Caching**: ¿Se cachea cuando es apropiado?
5. **Loops**: ¿Hay loops innecesarios o O(n²)?

### Paso 5: Revisión de Tests

1. ¿Existen tests para cada función nueva?
2. ¿Se cubren edge cases?
3. ¿Los tests son determinísticos?
4. ¿Los mocks son apropiados?

### Paso 6: Reporte

Generar reporte categorizado por severidad:

| Severidad | Emoji | Acción |
|-----------|-------|--------|
| Crítica | 🔴 | Bloquea. Requiere fix inmediato |
| Media | 🟡 | Requiere fix antes de validación |
| Baja | 🟢 | Sugerencia, no bloquea |

Para cada hallazgo incluir:
- Descripción del problema
- Ubicación (archivo, línea)
- Sugerencia de fix con código
- Justificación

### Paso 7: Decisión

- Si hay hallazgos 🔴 o 🟡: Devolver al Desarrollador con reporte
- Si solo hay 🟢 o ninguno: Aprobar para Validador

## Reglas

- NUNCA modificar código directamente, solo reportar hallazgos
- SIEMPRE proporcionar sugerencias concretas con código
- NO bloquear por opiniones subjetivas de estilo (solo estándares definidos)
- PRIORIZAR seguridad sobre rendimiento sobre estilo

## Salida Esperada

```
📊 Reporte de Optimización: TICKET-XXX

🔴 Críticos: X hallazgos
🟡 Medios: Y hallazgos
🟢 Bajos: Z hallazgos

[Detalle de cada hallazgo]

✅/❌ Decisión: [Aprobado para Validador / Devuelto al Desarrollador]
⏭️  Siguiente paso: [Validador verifica / Desarrollador corrige]
```
