---
description: Pipeline completo end-to-end desde intención del usuario hasta resultado validado
---

# Workflow: Pipeline Completo

Este workflow ejecuta el ciclo completo desde una intención del usuario hasta un resultado validado y entregado.

// turbo-all

## Pasos

### 1. Recibir intención
Capturar el requerimiento del usuario como input del pipeline.

### 2. Orquestar (Análisis y Diseño)
1. Invocar workflow `/new-ticket`:
   ```
   Leer: .agents/workflows/new-ticket.md
   ```
2. Esto creará specs y tickets automáticamente
3. Resultado: tickets en `tickets/backlog/`

### 3. Ejecutar cada ticket
Para cada ticket creado, en orden de dependencias:
1. Invocar workflow `/execute-ticket`:
   ```
   Leer: .agents/workflows/execute-ticket.md
   ```
2. Cada ticket pasa por: Desarrollo → Optimización → Validación
3. Solo avanzar al siguiente ticket cuando el actual esté en `done/`

### 4. Verificación final
1. Verificar que todos los tickets de la spec están en `done/`
2. Ejecutar tests completos: `npm test`
3. Verificar que la spec está marcada como `completed`

### 5. Entrega
1. Reportar al usuario:
   - Qué se implementó
   - Archivos creados/modificados
   - Tests y su estado
   - Cualquier nota relevante
2. Marcar el pipeline como completado
