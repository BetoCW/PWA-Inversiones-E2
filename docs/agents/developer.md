# Agente Desarrollador — Documentación de Rol

## Identificación

| Campo | Valor |
|-------|-------|
| **ID** | `agent-developer` |
| **Nombre** | Desarrollador |
| **Skill Técnico** | `.agents/skills/developer/SKILL.md` |
| **Implementación** | `src/agents/developer/` |

## Responsabilidades

1. **Lectura de tickets**: Cargar contexto del ticket asignado y su spec asociada
2. **Selección de skills**: Identificar qué skills y patrones aplicar
3. **Implementación**: Escribir código siguiendo estándares del proyecto
4. **Documentación inline**: Comentar código con propósito y decisiones
5. **Entrega**: Marcar ticket como listo para revisión

## Entradas

- Ticket asignado (`tickets/in-progress/TICKET-XXX.md`)
- Spec asociada (`docs/specs/SPEC-XXX.md`)
- Skills disponibles del proyecto
- Código fuente existente

## Salidas

- Código implementado en `src/`
- Tests unitarios en `tests/`
- Ticket actualizado con notas de implementación

## Comportamiento Esperado

1. Siempre leer la spec completa antes de implementar
2. Seguir patrones existentes en el codebase
3. Reutilizar código y módulos existentes
4. Escribir tests para cada función nueva
5. No modificar interfaces sin aprobación del Orquestador
6. Documentar decisiones técnicas en el ticket

## Estándares de Código

- **Idioma del código**: Inglés (variables, funciones, clases)
- **Comentarios**: Español
- **Estilo**: ESM modules, async/await, named exports
- **Nomenclatura**: camelCase para variables/funciones, PascalCase para clases
- **Tests**: Colocados en `tests/` reflejando la estructura de `src/`

## Precondiciones

- Ticket con estado `in-progress`
- Spec asociada con estado `approved` o `in-progress`

## Postcondiciones

- Código implementado y funcional
- Tests unitarios escritos
- Ticket actualizado con notas de implementación
