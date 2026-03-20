// Tester del Validador
// Utilidades para ejecución y evaluación de tests

import { execSync } from 'node:child_process';

/**
 * Ejecuta la suite de tests del proyecto
 * @param {string} projectRoot - Directorio raíz del proyecto
 * @returns {Object} Resultado de la ejecución
 */
export function runTests(projectRoot) {
  try {
    const output = execSync('npm test', {
      cwd: projectRoot,
      encoding: 'utf-8',
      timeout: 60000 // 60 segundos máximo
    });

    return {
      success: true,
      output,
      error: null
    };
  } catch (error) {
    return {
      success: false,
      output: error.stdout || '',
      error: error.stderr || error.message
    };
  }
}

/**
 * Verifica cumplimiento de criterios de aceptación
 * @param {Object[]} criteria - Criterios de aceptación del ticket
 * @param {Object} testResults - Resultados de tests
 * @returns {Object} Resultado de verificación
 */
export function verifyCriteria(criteria, testResults) {
  const results = criteria.map(criterion => ({
    id: criterion.id,
    description: criterion.description,
    verified: false, // Se actualiza manualmente o con tests
    notes: ''
  }));

  return {
    total: results.length,
    verified: results.filter(r => r.verified).length,
    pending: results.filter(r => !r.verified).length,
    details: results
  };
}

/**
 * Genera la decisión final basada en todos los resultados
 * @param {Object} testResults - Resultados de tests
 * @param {Object} specCompliance - Cumplimiento de spec
 * @param {Object} optimizerReport - Reporte del optimizador
 * @returns {Object} Decisión final
 */
export function makeDecision(testResults, specCompliance, optimizerReport) {
  const reasons = [];

  // Verificar tests
  if (testResults && !testResults.success) {
    reasons.push('Tests fallando');
  }

  // Verificar hallazgos del optimizador
  if (optimizerReport && optimizerReport.decision === 'rejected') {
    reasons.push('Hallazgos críticos o medios del Optimizador pendientes');
  }

  const approved = reasons.length === 0;

  return {
    decision: approved ? 'approved' : 'rejected',
    reasons,
    timestamp: new Date().toISOString()
  };
}
