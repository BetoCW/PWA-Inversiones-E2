# AI Skills Development — Definición Metodológica

## Concepto

AI Skills Development es una metodología que estructura el desarrollo asistido por IA en torno a **skills reutilizables**, donde cada capacidad del sistema está encapsulada como un skill invocable con contexto, instrucciones y estándares definidos.

## Componentes Clave

### 1. Skills (`.agents/skills/`)

Un skill es una unidad de capacidad autocontenida que define:
- **Nombre y descripción**: Qué hace el skill
- **Instrucciones**: Cómo ejecutar la capacidad paso a paso
- **Contexto requerido**: Qué información necesita
- **Salida esperada**: Qué produce
- **Estándares**: Reglas y convenciones que debe seguir

Cada skill se documenta en un archivo `SKILL.md` con frontmatter YAML.

### 2. Templates

Plantillas estandarizadas para:
- **Tickets**: Unidades de trabajo con campos predefinidos
- **Specs**: Especificaciones formales de features
- **Reports**: Reportes de auditoría y validación

### 3. Tickets (`tickets/`)

Unidades atómicas de trabajo que:
- Se crean desde una spec o requerimiento
- Tienen un ciclo de vida definido: `backlog → in-progress → done`
- Están asociados a un agente responsable
- Contienen criterios de aceptación medibles

### 4. Conocimiento Estructurado

Base de conocimiento del proyecto que incluye:
- Decisiones arquitectónicas
- Patrones de implementación
- Lecciones aprendidas
- Estándares de código

## Relación con Agentes

Cada agente del sistema tiene al menos un skill asociado:

| Agente | Skill Principal | Ubicación |
|--------|----------------|-----------|
| Orquestador | Análisis y diseño | `.agents/skills/orchestrator/SKILL.md` |
| Desarrollador | Implementación | `.agents/skills/developer/SKILL.md` |
| Optimizador | Auditoría | `.agents/skills/optimizer/SKILL.md` |
| Validador | Validación | `.agents/skills/validator/SKILL.md` |

## Beneficios

1. **Consistencia**: Cada ejecución sigue los mismos estándares
2. **Reutilización**: Skills se invocan sin reescribir instrucciones
3. **Modularidad**: Cada skill es independiente y actualizable
4. **Trazabilidad**: Cada acción está vinculada a un ticket
5. **Escalabilidad**: Nuevos skills se agregan sin modificar los existentes
