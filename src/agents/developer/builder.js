// Builder del Desarrollador
// Utilidades para generación de código y scaffolding

/**
 * Genera la estructura base para un nuevo módulo
 * @param {string} moduleName - Nombre del módulo
 * @param {string} moduleType - Tipo: 'service' | 'integration' | 'core'
 * @returns {Object} Estructura del módulo
 */
export function scaffoldModule(moduleName, moduleType = 'service') {
  const templates = {
    service: generateServiceTemplate(moduleName),
    integration: generateIntegrationTemplate(moduleName),
    core: generateCoreTemplate(moduleName)
  };

  return templates[moduleType] || templates.service;
}

function generateServiceTemplate(name) {
  return {
    filename: `${name}.js`,
    content: `// Servicio: ${name}
// Descripción: [completar]

export class ${toPascalCase(name)}Service {
  constructor(config = {}) {
    this.config = config;
  }

  // Métodos del servicio
}
`
  };
}

function generateIntegrationTemplate(name) {
  return {
    filename: `${name}/client.js`,
    content: `// Cliente para integración: ${name}

import { BrokerInterface } from '../broker-interface.js';

export class ${toPascalCase(name)}Client extends BrokerInterface {
  constructor(config) {
    super(config);
  }

  // Implementar métodos de BrokerInterface
}
`
  };
}

function generateCoreTemplate(name) {
  return {
    filename: `${name}.js`,
    content: `// Módulo core: ${name}
// Descripción: [completar]

// Implementación
`
  };
}

/**
 * Convierte un string a PascalCase
 */
function toPascalCase(str) {
  return str
    .replace(/[-_](.)/g, (_, c) => c.toUpperCase())
    .replace(/^(.)/, (_, c) => c.toUpperCase());
}

export { toPascalCase };
