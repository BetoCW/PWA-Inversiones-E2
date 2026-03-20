---
description: Crear un nuevo ticket desde un requerimiento, pasando por análisis y creación de spec
---

# Workflow: Nuevo Ticket

Este workflow crea un ticket nuevo a partir de un requerimiento del usuario.

## Pasos

### 1. Invocar al Orquestador
// turbo
Leer el skill del Orquestador para cargar las instrucciones:
```
Leer: .agents/skills/orchestrator/SKILL.md
```

### 2. Analizar el requerimiento
Seguir las instrucciones del Orquestador paso a paso:
1. Cargar contexto del proyecto (`docs/architecture.md`)
2. Verificar specs existentes en `docs/specs/`
3. Analizar el requerimiento del usuario

### 3. Crear la especificación
1. Copiar `docs/specs/_template.md` como base
2. Asignar ID secuencial `SPEC-XXX`
3. Completar todos los campos
4. Guardar en `docs/specs/SPEC-XXX.md`

### 4. Descomponer en tickets
1. Copiar `tickets/_template.md` como base
2. Asignar ID secuencial `TICKET-XXX`
3. Vincular con la spec creada
4. Guardar en `tickets/backlog/TICKET-XXX.md`

### 5. Confirmar creación
Mostrar resumen de specs y tickets creados al usuario.
