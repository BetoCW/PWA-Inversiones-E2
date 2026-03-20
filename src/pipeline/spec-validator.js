// Pipeline: Spec Validator
// Validador de especificaciones para completitud y formato

/**
 * Campos requeridos en una spec
 */
const REQUIRED_FIELDS = [
  'id',
  'title',
  'status',
  'context',
  'objective',
  'functionalRequirements',
  'validationCriteria'
];

/**
 * Valida una especificación para completitud
 * @param {Object} spec - Especificación a validar
 * @returns {Object} Resultado de la validación
 */
export function validateSpec(spec) {
  const errors = [];
  const warnings = [];

  // Verificar campos requeridos
  for (const field of REQUIRED_FIELDS) {
    if (!spec[field] || (typeof spec[field] === 'string' && spec[field].trim() === '')) {
      errors.push(`Campo requerido faltante: ${field}`);
    }
  }

  // Verificar que hay al menos un requisito funcional
  if (spec.functionalRequirements && spec.functionalRequirements.length === 0) {
    errors.push('Debe incluir al menos un requisito funcional');
  }

  // Verificar que hay criterios de validación
  if (spec.validationCriteria && spec.validationCriteria.length === 0) {
    errors.push('Debe incluir al menos un criterio de validación');
  }

  // Advertencias (no bloquean)
  if (!spec.nonFunctionalRequirements || spec.nonFunctionalRequirements.length === 0) {
    warnings.push('No se definieron requisitos no funcionales');
  }

  if (!spec.dependencies || spec.dependencies.length === 0) {
    warnings.push('No se identificaron dependencias');
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    fieldCount: REQUIRED_FIELDS.length,
    completedFields: REQUIRED_FIELDS.length - errors.filter(e => e.startsWith('Campo requerido')).length
  };
}

/**
 * Valida el formato de un ID de spec
 * @param {string} specId - ID a validar (formato: SPEC-XXX)
 * @returns {boolean}
 */
export function isValidSpecId(specId) {
  return /^SPEC-\d+$/.test(specId);
}

/**
 * Valida el formato de un ID de ticket
 * @param {string} ticketId - ID a validar (formato: TICKET-XXX)
 * @returns {boolean}
 */
export function isValidTicketId(ticketId) {
  return /^TICKET-\d+$/.test(ticketId);
}
