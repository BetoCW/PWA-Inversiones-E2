---
description: Ejecutar un ticket existente pasando por desarrollo, optimización y validación
---

# Workflow: Ejecutar Ticket

Este workflow ejecuta un ticket del backlog a través del pipeline completo: Desarrollo → Optimización → Validación.

// turbo-all

## Pasos

### 1. Seleccionar ticket
1. Listar tickets en `tickets/backlog/`
2. Seleccionar el ticket a ejecutar (por prioridad o indicación del usuario)
3. Mover el ticket a `tickets/in-progress/`

### 2. Fase de Desarrollo
1. Leer el skill del Desarrollador:
   ```
   Leer: .agents/skills/developer/SKILL.md
   ```
2. Seguir las instrucciones del Desarrollador:
   - Cargar contexto (ticket + spec)
   - Planificar implementación
   - Escribir código en `src/`
   - Escribir tests en `tests/`
   - Documentar decisiones

### 3. Fase de Optimización
1. Leer el skill del Optimizador:
   ```
   Leer: .agents/skills/optimizer/SKILL.md
   ```
2. Seguir las instrucciones del Optimizador:
   - Auditar calidad del código
   - Verificar seguridad
   - Evaluar rendimiento
   - Generar reporte de hallazgos
3. Si hay hallazgos 🔴 o 🟡: volver al Paso 2 con las correcciones
4. Si está limpio: continuar al Paso 4

### 4. Fase de Validación
1. Leer el skill del Validador:
   ```
   Leer: .agents/skills/validator/SKILL.md
   ```
2. Seguir las instrucciones del Validador:
   - Ejecutar tests: `npm test`
   - Validar vs spec
   - Verificar criterios de aceptación
   - Emitir decisión
3. Si APROBADO: mover ticket a `tickets/done/`
4. Si RECHAZADO: volver al Paso 2 con las observaciones

### 5. Cierre
1. Actualizar estado de la spec a `completed`
2. Reportar resultado final al usuario
