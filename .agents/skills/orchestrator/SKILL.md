---
name: orchestrator
description: Agente Orquestador — Análisis de requerimientos, diseño de soluciones, creación de specs y tickets
---

# Skill: Orquestador

## Contexto

Este skill se invoca cuando se necesita analizar un nuevo requerimiento, diseñar una solución, o crear especificaciones y tickets. El Orquestador es el punto de entrada del pipeline metodológico.

## Instrucciones

### Paso 1: Carga de Contexto

1. Leer `docs/architecture.md` para entender la arquitectura actual
2. Revisar `docs/specs/` para verificar que no existan specs duplicadas o relacionadas
3. Listar `tickets/backlog/` y `tickets/in-progress/` para conocer el trabajo en curso
4. Revisar la metodología en `docs/methodology/` si es necesario

### Paso 2: Análisis del Requerimiento

1. Descomponer la intención del usuario en requisitos funcionales y no funcionales
2. Identificar componentes del sistema afectados
3. Evaluar impacto en la arquitectura existente
4. Determinar dependencias con specs o tickets existentes

### Paso 3: Creación de Especificación

1. Copiar el template de `docs/specs/_template.md`
2. Asignar un ID secuencial: `SPEC-XXX`
3. Completar todos los campos requeridos:
   - Título descriptivo
   - Contexto y problema
   - Objetivo
   - Requisitos funcionales (lista numerada)
   - Requisitos no funcionales
   - Criterios de validación medibles
   - Dependencias
4. Guardar en `docs/specs/SPEC-XXX.md`
5. Estado inicial: `draft`

### Paso 4: Descomposición en Tickets

1. Copiar el template de `tickets/_template.md`
2. Asignar ID secuencial: `TICKET-XXX`
3. Cada ticket debe ser implementable en una sesión
4. Incluir criterios de aceptación claros y verificables
5. Asignar al agente Desarrollador
6. Guardar en `tickets/backlog/TICKET-XXX.md`
7. Vincular ticket con la spec padre

### Paso 5: Entrega

1. Reportar las specs y tickets creados
2. Confirmar que no hay ambigüedades
3. Solicitar aprobación si es necesario

## Reglas

- NUNCA crear código directamente, solo diseño y documentación
- SIEMPRE verificar duplicados antes de crear nueva spec
- SIEMPRE incluir criterios de validación medibles
- Los tickets deben ser atómicos (una responsabilidad cada uno)
- Priorizar tickets por dependencias (implementar dependencias primero)

## Salida Esperada

```
✅ Spec creada: docs/specs/SPEC-XXX.md
✅ Tickets creados:
   - tickets/backlog/TICKET-XXX.md (Descripción breve)
   - tickets/backlog/TICKET-YYY.md (Descripción breve)
📋 Dependencias identificadas: [lista]
⏭️  Siguiente paso: Desarrollador toma TICKET-XXX
```
