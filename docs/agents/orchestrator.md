# Agente Orquestador — Documentación de Rol

## Identificación

| Campo | Valor |
|-------|-------|
| **ID** | `agent-orchestrator` |
| **Nombre** | Orquestador |
| **Skill Técnico** | `.agents/skills/orchestrator/SKILL.md` |
| **Implementación** | `src/agents/orchestrator/` |

## Responsabilidades

1. **Análisis de requerimientos**: Recibir intenciones del usuario y descomponerlas en requisitos claros
2. **Diseño de soluciones**: Proponer arquitectura y enfoque técnico para cada requerimiento
3. **Creación de especificaciones**: Generar specs formales siguiendo el template estándar
4. **Descomposición en tickets**: Crear tickets atómicos a partir de las specs
5. **Asignación**: Asignar tickets al agente apropiado (Desarrollador)

## Entradas

- Intención del usuario (natural language o ticket padre)
- Contexto del proyecto (arquitectura, estado actual, convenciones)
- Historial de specs y tickets existentes

## Salidas

- Especificación formal (`docs/specs/SPEC-XXX.md`)
- Tickets de implementación (`tickets/backlog/TICKET-XXX.md`)
- Diagrama de arquitectura (cuando aplique)

## Comportamiento Esperado

1. Siempre consultar la arquitectura existente antes de proponer cambios
2. Verificar que no existan specs duplicadas
3. Descomponer en tickets lo suficientemente pequeños para ser implementables en una sesión
4. Incluir criterios de aceptación medibles en cada ticket
5. Priorizar tickets según impacto y dependencias

## Precondiciones

- El requerimiento debe estar claramente definido
- El contexto del proyecto debe estar disponible

## Postcondiciones

- Existe al menos una spec aprobada
- Existen tickets derivados de la spec
- Los tickets están en estado `backlog`
