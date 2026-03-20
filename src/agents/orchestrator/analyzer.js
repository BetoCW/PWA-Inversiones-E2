// Analizador del Orquestador
// Analiza requerimientos y extrae información estructurada

/**
 * Analiza un requerimiento y extrae componentes clave
 * @param {string} requirement - Texto del requerimiento
 * @returns {Object} Análisis estructurado
 */
export function analyzeRequirement(requirement) {
  return {
    // Componentes identificados del sistema que se afectan
    components: identifyComponents(requirement),
    // Tipo de cambio
    changeType: identifyChangeType(requirement),
    // Prioridad estimada
    priority: estimatePriority(requirement),
    // Complejidad estimada
    complexity: estimateComplexity(requirement),
    raw: requirement
  };
}

/**
 * Identifica componentes del sistema mencionados en el requerimiento
 */
function identifyComponents(text) {
  const componentKeywords = {
    'core': ['señal', 'signal', 'indicador', 'indicator', 'estrategia', 'strategy'],
    'integrations': ['broker', 'alpaca', 'ibkr', 'trading', 'orden', 'order'],
    'services': ['portfolio', 'posición', 'position', 'sincronización', 'sync'],
    'pipeline': ['ticket', 'spec', 'validación', 'validation', 'pipeline'],
    'frontend': ['dashboard', 'ui', 'interfaz', 'interface', 'visualización', 'pantalla']
  };

  const found = [];
  const lowerText = text.toLowerCase();

  for (const [component, keywords] of Object.entries(componentKeywords)) {
    if (keywords.some(kw => lowerText.includes(kw))) {
      found.push(component);
    }
  }

  return found.length > 0 ? found : ['general'];
}

/**
 * Identifica el tipo de cambio
 */
function identifyChangeType(text) {
  const lowerText = text.toLowerCase();

  if (lowerText.includes('nuevo') || lowerText.includes('crear') || lowerText.includes('agregar') || lowerText.includes('new') || lowerText.includes('add')) {
    return 'feature';
  }
  if (lowerText.includes('corregir') || lowerText.includes('fix') || lowerText.includes('bug') || lowerText.includes('error')) {
    return 'bugfix';
  }
  if (lowerText.includes('mejorar') || lowerText.includes('optimizar') || lowerText.includes('refactor')) {
    return 'improvement';
  }
  return 'feature';
}

/**
 * Estima la prioridad basada en palabras clave
 */
function estimatePriority(text) {
  const lowerText = text.toLowerCase();

  if (lowerText.includes('urgente') || lowerText.includes('crítico') || lowerText.includes('bloqueante')) {
    return 'high';
  }
  if (lowerText.includes('importante') || lowerText.includes('necesario')) {
    return 'medium';
  }
  return 'medium';
}

/**
 * Estima la complejidad basada en longitud y componentes
 */
function estimateComplexity(text) {
  const components = identifyComponents(text);
  const wordCount = text.split(/\s+/).length;

  if (components.length > 2 || wordCount > 200) return 'high';
  if (components.length > 1 || wordCount > 50) return 'medium';
  return 'low';
}
