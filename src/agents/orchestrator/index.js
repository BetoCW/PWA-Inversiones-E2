// Agente Orquestador — Implementación técnica
// Análisis de requerimientos, diseño de soluciones, creación de specs y tickets

import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { agents } from '../../config/agents.config.js';

const SPECS_DIR = 'docs/specs';
const TICKETS_DIR = 'tickets';
const TEMPLATE_SPEC = 'docs/specs/_template.md';
const TEMPLATE_TICKET = 'tickets/_template.md';

/**
 * Punto de entrada del agente Orquestador
 * @param {Object} context - Contexto de ejecución
 * @param {string} context.requirement - Requerimiento a analizar
 * @param {string} context.projectRoot - Raíz del proyecto
 * @returns {Object} Resultado del análisis con specs y tickets creados
 */
export async function run(context) {
  const { requirement, projectRoot } = context;

  console.log(`🎯 Orquestador: Analizando requerimiento...`);

  // Paso 1: Cargar contexto del proyecto
  const projectContext = loadProjectContext(projectRoot);

  // Paso 2: Generar siguiente ID para spec
  const specId = getNextId(join(projectRoot, SPECS_DIR), 'SPEC');

  // Paso 3: Generar siguiente ID para ticket(s)
  const ticketId = getNextId(join(projectRoot, TICKETS_DIR, 'backlog'), 'TICKET');

  return {
    agent: agents.orchestrator.id,
    status: 'completed',
    specId,
    ticketId,
    projectContext: {
      existingSpecs: projectContext.specs.length,
      existingTickets: projectContext.tickets.length
    },
    message: `Análisis completado. Listo para crear SPEC-${specId} y tickets derivados.`
  };
}

/**
 * Carga el contexto del proyecto (specs y tickets existentes)
 */
function loadProjectContext(projectRoot) {
  const specs = listFiles(join(projectRoot, SPECS_DIR), '.md');
  const tickets = [
    ...listFiles(join(projectRoot, TICKETS_DIR, 'backlog'), '.md'),
    ...listFiles(join(projectRoot, TICKETS_DIR, 'in-progress'), '.md'),
    ...listFiles(join(projectRoot, TICKETS_DIR, 'done'), '.md')
  ];

  return { specs, tickets };
}

/**
 * Lista archivos en un directorio con extensión específica
 */
function listFiles(dirPath, extension) {
  try {
    if (!existsSync(dirPath)) return [];
    return readdirSync(dirPath)
      .filter(f => f.endsWith(extension) && !f.startsWith('_'));
  } catch {
    return [];
  }
}

/**
 * Obtiene el siguiente ID secuencial
 */
function getNextId(dirPath, prefix) {
  const files = listFiles(dirPath, '.md');
  const ids = files
    .map(f => parseInt(f.replace(`${prefix}-`, '').replace('.md', ''), 10))
    .filter(n => !isNaN(n));

  return ids.length > 0 ? Math.max(...ids) + 1 : 1;
}

export { loadProjectContext, listFiles, getNextId };
