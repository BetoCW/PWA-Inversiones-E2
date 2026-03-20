---
name: developer
description: Agente Desarrollador — Implementación de código siguiendo estándares, specs y tickets del proyecto
---

# Skill: Desarrollador

## Contexto

Este skill se invoca cuando un ticket está listo para implementación. El Desarrollador lee el ticket, carga el contexto necesario, y escribe código siguiendo los estándares del proyecto.

## Instrucciones

### Paso 1: Carga de Contexto

1. Leer el ticket asignado en `tickets/in-progress/TICKET-XXX.md`
2. Leer la spec asociada en `docs/specs/SPEC-XXX.md`
3. Revisar `docs/architecture.md` para entender dónde ubicar los cambios
4. Examinar código existente en `src/` que sea relevante al ticket
5. Mover el ticket de `backlog/` a `in-progress/` si aún no está

### Paso 2: Planificación

1. Identificar archivos que se crearán o modificarán
2. Determinar si se necesitan nuevas dependencias
3. Definir las interfaces/contratos antes de la implementación
4. Identificar qué tests se necesitarán

### Paso 3: Implementación

1. Escribir código siguiendo estos estándares:
   - **Modules**: ESM (`import`/`export`)
   - **Variables/Funciones**: `camelCase` en inglés
   - **Clases**: `PascalCase` en inglés
   - **Constantes**: `UPPER_SNAKE_CASE`
   - **Comentarios**: En español
   - **Async**: Usar `async/await` (no callbacks ni `.then()`)
   - **Errores**: Siempre manejar con `try/catch`
   - **Named exports**: Preferir `export { name }` sobre `export default`

2. Estructura de archivos:
   ```
   src/[module]/
   ├── index.js      → Punto de entrada, exporta API pública
   ├── [feature].js  → Implementación específica
   └── utils.js      → Utilidades del módulo (si aplica)
   ```

3. Patrones a seguir:
   - **Broker Integration**: Implementar `broker-interface.js` contract
   - **Agentes**: Exportar función `run(context)` desde `index.js`
   - **Servicios**: Clases con métodos async
   - **Config**: Objetos exportados desde `src/config/`

### Paso 4: Tests

1. Crear tests en `tests/` reflejando la estructura de `src/`
2. Cada función pública debe tener al menos un test
3. Incluir tests para edge cases y error handling
4. Estructura del test:
   ```javascript
   import { describe, it, assert } from 'node:test';
   // Usar test runner nativo de Node.js
   ```

### Paso 5: Documentación

1. Agregar JSDoc a funciones públicas
2. Actualizar el ticket con notas de implementación
3. Si se crearon nuevas interfaces, documentar en la spec

### Paso 6: Entrega

1. Verificar que el código no tiene errores de sintaxis
2. Verificar que los tests pasan localmente
3. Actualizar el ticket con estado y notas
4. Indicar que está listo para revisión del Optimizador

## Reglas

- NUNCA modificar specs o tickets de otros agentes
- SIEMPRE seguir los estándares de código definidos
- SIEMPRE escribir tests para código nuevo
- NO introducir dependencias sin justificación
- REUTILIZAR código existente cuando sea posible

## Salida Esperada

```
✅ Implementación completada: TICKET-XXX
📁 Archivos creados/modificados:
   - src/[module]/[file].js (creado)
   - tests/[module]/[file].test.js (creado)
🧪 Tests: X pasando, 0 fallando
📝 Notas: [decisiones técnicas relevantes]
⏭️  Siguiente paso: Optimizador revisa el código
```
