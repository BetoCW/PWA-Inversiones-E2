// Configuración de agentes del sistema
// Mapeo 1:1 entre capa documental y capa técnica

export const agents = {
  orchestrator: {
    id: 'agent-orchestrator',
    name: 'Orquestador',
    doc: 'docs/agents/orchestrator.md',
    skill: '.agents/skills/orchestrator/SKILL.md',
    implementation: 'src/agents/orchestrator/',
    capabilities: ['analyze', 'design', 'create-spec', 'create-ticket'],
    description: 'Análisis de requerimientos, diseño de soluciones, creación de specs y tickets'
  },
  developer: {
    id: 'agent-developer',
    name: 'Desarrollador',
    doc: 'docs/agents/developer.md',
    skill: '.agents/skills/developer/SKILL.md',
    implementation: 'src/agents/developer/',
    capabilities: ['implement', 'test', 'document'],
    description: 'Implementación de código siguiendo estándares, specs y tickets'
  },
  optimizer: {
    id: 'agent-optimizer',
    name: 'Optimizador',
    doc: 'docs/agents/optimizer.md',
    skill: '.agents/skills/optimizer/SKILL.md',
    implementation: 'src/agents/optimizer/',
    capabilities: ['audit-quality', 'audit-security', 'audit-performance'],
    description: 'Auditoría de calidad, seguridad y rendimiento'
  },
  validator: {
    id: 'agent-validator',
    name: 'Validador',
    doc: 'docs/agents/validator.md',
    skill: '.agents/skills/validator/SKILL.md',
    implementation: 'src/agents/validator/',
    capabilities: ['run-tests', 'validate-spec', 'approve', 'reject'],
    description: 'Ejecución de pruebas, validación contra spec y gate final'
  }
};

// Orden del pipeline: cada agente depende del anterior
export const pipelineOrder = ['orchestrator', 'developer', 'optimizer', 'validator'];

// Estados válidos para tickets
export const ticketStates = {
  BACKLOG: 'backlog',
  IN_PROGRESS: 'in-progress',
  DONE: 'done'
};

// Estados válidos para specs
export const specStates = {
  DRAFT: 'draft',
  REVIEW: 'review',
  APPROVED: 'approved',
  IN_PROGRESS: 'in-progress',
  COMPLETED: 'completed',
  REJECTED: 'rejected',
  CANCELLED: 'cancelled'
};
