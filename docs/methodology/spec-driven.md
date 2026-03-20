# Spec Driven Assistance AI — Definición Metodológica

## Concepto

El enfoque Spec Driven formaliza todo desarrollo mediante **especificaciones escritas antes de la implementación**, asegurando que cada cambio esté validado, documentado y controlado antes de ejecutarse.

## Principios

1. **Spec First**: Ningún desarrollo comienza sin una especificación aprobada
2. **Validación Previa**: Cada spec se valida antes de ejecutarse
3. **Control de Cambios**: Toda modificación a una spec se documenta y aprueba
4. **Fuente de Verdad**: Las specs son la referencia definitiva del comportamiento esperado

## Ciclo de Vida de una Spec

```
[Borrador] → [Revisión] → [Aprobada] → [En Implementación] → [Completada]
                ↓                             ↓
           [Rechazada]                  [Cancelada]
```

### Estados

| Estado | Descripción |
|--------|-------------|
| `draft` | Spec en borrador, aún editándose |
| `review` | Bajo revisión, pendiente de aprobación |
| `approved` | Aprobada, lista para implementación |
| `in-progress` | Siendo implementada activamente |
| `completed` | Implementada y validada exitosamente |
| `rejected` | Rechazada, requiere cambios fundamentales |
| `cancelled` | Cancelada, no se implementará |

## Estructura de una Spec

Cada spec (`docs/specs/`) contiene:

1. **Metadata**: ID, título, autor, fecha, estado, prioridad
2. **Contexto**: Problema a resolver, estado actual
3. **Objetivo**: Resultado esperado
4. **Requisitos funcionales**: Qué debe hacer
5. **Requisitos no funcionales**: Cómo debe comportarse
6. **Criterios de validación**: Cómo se verifica el éxito
7. **Dependencias**: Specs o tickets relacionados
8. **Historial de cambios**: Registro de modificaciones

## Gates de Validación

Antes de cada transición de estado, se validan precondiciones:

| Transición | Gate |
|-----------|------|
| draft → review | Spec completa, todos los campos requeridos |
| review → approved | Revisión técnica aprobada |
| approved → in-progress | Tickets creados, agente asignado |
| in-progress → completed | Tests pasando, validador aprueba |

## Integración con AI Skills Development

El enfoque Spec Driven se complementa con AI Skills Development:

- Las **specs** definen QUÉ construir
- Los **skills** definen CÓMO construirlo
- Los **tickets** conectan specs con ejecución
- Los **agentes** ejecutan usando skills siguiendo specs
