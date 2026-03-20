---
name: validator
description: Agente Validador — Ejecución de pruebas, validación contra spec y gate final de aprobación
---

# Skill: Validador

## Contexto

Este skill se invoca como paso final del pipeline. El Validador ejecuta pruebas, verifica cumplimiento de la spec, y emite una decisión de aprobación o rechazo.

## Instrucciones

### Paso 1: Carga de Contexto

1. Leer el ticket en `tickets/in-progress/TICKET-XXX.md`
2. Leer la spec asociada en `docs/specs/SPEC-XXX.md`
3. Leer el reporte del Optimizador (si existe)
4. Identificar los archivos implementados

### Paso 2: Ejecución de Tests

1. Ejecutar la suite completa de tests:
   ```bash
   npm test
   ```
2. Verificar que TODOS los tests pasan
3. Si un test falla, documentar:
   - Nombre del test
   - Error recibido
   - Resultado esperado vs obtenido
4. Verificar cobertura de tests:
   ```bash
   npm run test:coverage
   ```

### Paso 3: Validación contra Spec

Para cada requisito funcional de la spec, verificar:

1. ¿Está implementado? (Sí/No/Parcial)
2. ¿Funciona según lo descrito? (verificar con test o inspección)
3. ¿Cumple los criterios de validación?

Crear tabla de verificación:

| # | Requisito | Estado | Evidencia |
|---|-----------|--------|-----------|
| RF-1 | [descripción] | ✅/❌/⚠️ | [test/archivo/línea] |
| RF-2 | [descripción] | ✅/❌/⚠️ | [test/archivo/línea] |

### Paso 4: Verificación de Criterios de Aceptación

Para cada criterio de aceptación del ticket:

| # | Criterio | Verificado | Notas |
|---|----------|-----------|-------|
| CA-1 | [criterio] | ✅/❌ | [notas] |
| CA-2 | [criterio] | ✅/❌ | [notas] |

### Paso 5: Verificación de No-Funcionales

1. ¿El rendimiento es aceptable?
2. ¿La seguridad está cubierta?
3. ¿No hay hallazgos críticos o medios del Optimizador pendientes?

### Paso 6: Decisión Final

**Criterios para APROBAR:**
- ✅ 100% de tests pasando
- ✅ Todos los requisitos funcionales implementados
- ✅ Todos los criterios de aceptación verificados
- ✅ Sin hallazgos críticos o medios pendientes
- ✅ Cobertura de tests ≥ 80%

**Si APROBADO:**
1. Mover ticket de `tickets/in-progress/` a `tickets/done/`
2. Actualizar estado de la spec a `completed`
3. Documentar evidencia de aprobación

**Si RECHAZADO:**
1. Mantener ticket en `tickets/in-progress/`
2. Documentar claramente qué falta o qué falló
3. Indicar si vuelve al Desarrollador o al Optimizador
4. Priorizar los items a corregir

## Reglas

- NUNCA aprobar si hay tests fallando
- NUNCA aprobar si hay requisitos funcionales sin implementar
- SIEMPRE documentar evidencia de cada verificación
- SER objetivo: usar criterios medibles, no opiniones
- Si la spec es ambigua, escalar al Orquestador antes de decidir

## Salida Esperada

```
🔍 Reporte de Validación: TICKET-XXX

🧪 Tests: X/Y pasando (Z% cobertura)

📋 Requisitos funcionales: X/Y cumplidos
[tabla de verificación]

✅ Criterios de aceptación: X/Y verificados
[tabla de criterios]

📊 Resultado: APROBADO ✅ / RECHAZADO ❌
📝 Justificación: [explicación]
⏭️  Siguiente paso: [Ticket cerrado / Devuelto a Desarrollador]
```
