// Auditor del Optimizador
// Herramientas de análisis estático para calidad y seguridad

/**
 * Categorías de severidad para hallazgos
 */
export const SEVERITY = {
  CRITICAL: { level: 'critical', emoji: '🔴', blocks: true },
  MEDIUM: { level: 'medium', emoji: '🟡', blocks: true },
  LOW: { level: 'low', emoji: '🟢', blocks: false }
};

/**
 * Crea un hallazgo de auditoría
 * @param {Object} severity - Nivel de severidad (SEVERITY.CRITICAL, etc.)
 * @param {string} category - Categoría ('quality' | 'security' | 'performance')
 * @param {string} description - Descripción del hallazgo
 * @param {string} file - Archivo afectado
 * @param {number} [line] - Línea del código
 * @param {string} [suggestion] - Sugerencia de fix
 * @returns {Object} Hallazgo estructurado
 */
export function createFinding(severity, category, description, file, line = null, suggestion = null) {
  return {
    id: `FIND-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
    severity: severity.level,
    emoji: severity.emoji,
    blocks: severity.blocks,
    category,
    description,
    file,
    line,
    suggestion,
    timestamp: new Date().toISOString()
  };
}

/**
 * Genera el reporte de auditoría formateado
 * @param {string} ticketId - ID del ticket
 * @param {Object[]} findings - Lista de hallazgos
 * @returns {Object} Reporte consolidado
 */
export function generateReport(ticketId, findings) {
  const critical = findings.filter(f => f.severity === 'critical');
  const medium = findings.filter(f => f.severity === 'medium');
  const low = findings.filter(f => f.severity === 'low');
  const hasBlockers = critical.length > 0 || medium.length > 0;

  return {
    ticketId,
    summary: {
      total: findings.length,
      critical: critical.length,
      medium: medium.length,
      low: low.length
    },
    findings: { critical, medium, low },
    decision: hasBlockers ? 'rejected' : 'approved',
    timestamp: new Date().toISOString()
  };
}
