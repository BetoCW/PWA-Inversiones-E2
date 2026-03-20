// Pipeline: Ticket Manager
// Gestión del ciclo de vida de tickets

import { readFileSync, writeFileSync, renameSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, basename } from 'node:path';
import { ticketStates } from '../config/agents.config.js';
import { runGate, isValidTransition, VALID_TICKET_TRANSITIONS } from './gate-runner.js';

const TICKETS_BASE = 'tickets';

/**
 * Gestiona el ciclo de vida completo de tickets
 */
export class TicketManager {
  constructor(projectRoot) {
    this.projectRoot = projectRoot;
    this.basePath = join(projectRoot, TICKETS_BASE);

    // Asegurar que existen los directorios
    this._ensureDirectories();
  }

  /**
   * Lista tickets por estado
   * @param {string} state - 'backlog' | 'in-progress' | 'done'
   * @returns {string[]} Lista de archivos de tickets
   */
  listByState(state) {
    const dirPath = join(this.basePath, state);
    try {
      return readdirSync(dirPath)
        .filter(f => f.endsWith('.md') && !f.startsWith('_'));
    } catch {
      return [];
    }
  }

  /**
   * Mueve un ticket a un nuevo estado
   * @param {string} ticketFile - Nombre del archivo del ticket
   * @param {string} fromState - Estado actual
   * @param {string} toState - Estado destino
   * @returns {Object} Resultado de la transición
   */
  transition(ticketFile, fromState, toState) {
    // Verificar que la transición es válida
    if (!isValidTransition(fromState, toState, VALID_TICKET_TRANSITIONS)) {
      return {
        success: false,
        reason: `Transición inválida: ${fromState} → ${toState}`
      };
    }

    const sourcePath = join(this.basePath, fromState, ticketFile);
    const targetPath = join(this.basePath, toState, ticketFile);

    if (!existsSync(sourcePath)) {
      return {
        success: false,
        reason: `Ticket no encontrado: ${sourcePath}`
      };
    }

    try {
      renameSync(sourcePath, targetPath);
      return {
        success: true,
        reason: `Ticket movido: ${fromState} → ${toState}`,
        newPath: targetPath
      };
    } catch (error) {
      return {
        success: false,
        reason: `Error moviendo ticket: ${error.message}`
      };
    }
  }

  /**
   * Obtiene un resumen del estado actual de todos los tickets
   * @returns {Object} Resumen con conteos por estado
   */
  getSummary() {
    return {
      backlog: this.listByState(ticketStates.BACKLOG).length,
      inProgress: this.listByState(ticketStates.IN_PROGRESS).length,
      done: this.listByState(ticketStates.DONE).length
    };
  }

  /**
   * Asegura que existen los directorios necesarios
   */
  _ensureDirectories() {
    const dirs = [
      this.basePath,
      join(this.basePath, ticketStates.BACKLOG),
      join(this.basePath, ticketStates.IN_PROGRESS),
      join(this.basePath, ticketStates.DONE)
    ];

    for (const dir of dirs) {
      if (!existsSync(dir)) {
        mkdirSync(dir, { recursive: true });
      }
    }
  }
}
