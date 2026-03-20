// Pipeline: Gate Runner
// Ejecutor de gates/validaciones para transiciones de estado

import { specStates, ticketStates } from '../config/agents.config.js';

/**
 * Define las precondiciones para cada transición de estado
 */
const SPEC_GATES = {
  [`${specStates.DRAFT}->${specStates.REVIEW}`]: {
    name: 'Spec completa',
    validate: (spec) => {
      const required = ['title', 'context', 'objective', 'requirements'];
      const missing = required.filter(field => !spec[field]);
      return {
        passed: missing.length === 0,
        reason: missing.length === 0
          ? 'Todos los campos requeridos presentes'
          : `Campos faltantes: ${missing.join(', ')}`
      };
    }
  },
  [`${specStates.REVIEW}->${specStates.APPROVED}`]: {
    name: 'Revisión técnica aprobada',
    validate: (spec) => ({
      passed: spec.reviewed === true,
      reason: spec.reviewed ? 'Revisión aprobada' : 'Pendiente de revisión técnica'
    })
  },
  [`${specStates.APPROVED}->${specStates.IN_PROGRESS}`]: {
    name: 'Tickets creados y asignados',
    validate: (spec) => ({
      passed: spec.tickets && spec.tickets.length > 0,
      reason: spec.tickets?.length > 0
        ? `${spec.tickets.length} tickets vinculados`
        : 'Sin tickets derivados'
    })
  },
  [`${specStates.IN_PROGRESS}->${specStates.COMPLETED}`]: {
    name: 'Validación aprobada',
    validate: (spec) => ({
      passed: spec.validated === true,
      reason: spec.validated ? 'Validación completada' : 'Pendiente de validación'
    })
  }
};

/**
 * Ejecuta el gate para una transición de estado
 * @param {string} entityType - 'spec' | 'ticket'
 * @param {string} fromState - Estado actual
 * @param {string} toState - Estado destino
 * @param {Object} entity - Entidad a validar
 * @returns {Object} Resultado del gate
 */
export function runGate(entityType, fromState, toState, entity) {
  const gateKey = `${fromState}->${toState}`;
  const gates = entityType === 'spec' ? SPEC_GATES : {};
  const gate = gates[gateKey];

  if (!gate) {
    return {
      passed: true,
      gateName: 'Sin gate definido',
      reason: `No hay gate para la transición ${gateKey}`
    };
  }

  const result = gate.validate(entity);
  return {
    ...result,
    gateName: gate.name,
    transition: gateKey
  };
}

/**
 * Verifica si una transición de estado es válida
 * @param {string} fromState - Estado actual
 * @param {string} toState - Estado destino
 * @param {Object} validTransitions - Mapa de transiciones válidas
 * @returns {boolean}
 */
export function isValidTransition(fromState, toState, validTransitions) {
  return validTransitions[fromState]?.includes(toState) || false;
}

// Transiciones válidas para specs
export const VALID_SPEC_TRANSITIONS = {
  [specStates.DRAFT]: [specStates.REVIEW, specStates.CANCELLED],
  [specStates.REVIEW]: [specStates.APPROVED, specStates.REJECTED, specStates.CANCELLED],
  [specStates.APPROVED]: [specStates.IN_PROGRESS, specStates.CANCELLED],
  [specStates.IN_PROGRESS]: [specStates.COMPLETED, specStates.CANCELLED],
  [specStates.REJECTED]: [specStates.DRAFT],
  [specStates.COMPLETED]: [],
  [specStates.CANCELLED]: []
};

// Transiciones válidas para tickets
export const VALID_TICKET_TRANSITIONS = {
  [ticketStates.BACKLOG]: [ticketStates.IN_PROGRESS],
  [ticketStates.IN_PROGRESS]: [ticketStates.DONE, ticketStates.BACKLOG],
  [ticketStates.DONE]: [ticketStates.IN_PROGRESS] // Re-abrir si es necesario
};
