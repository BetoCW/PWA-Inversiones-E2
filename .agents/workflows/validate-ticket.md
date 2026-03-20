---
description: Validar un ticket que ya fue implementado y optimizado
---

# Workflow: Validar Ticket

Este workflow ejecuta solo la fase de validación para un ticket que ya pasó por desarrollo y optimización.

## Pasos

### 1. Seleccionar ticket
1. Listar tickets en `tickets/in-progress/`
2. Seleccionar el ticket a validar
3. Verificar que tiene notas de implementación y optimización

### 2. Invocar al Validador
1. Leer el skill del Validador:
   ```
   Leer: .agents/skills/validator/SKILL.md
   ```
2. Seguir las instrucciones paso a paso

### 3. Ejecutar validación
// turbo
```bash
npm test
```

### 4. Emitir resultado
1. Documentar evidencia en el ticket
2. Si APROBADO: mover a `tickets/done/`
3. Si RECHAZADO: documentar qué falta y mantener en `in-progress/`
