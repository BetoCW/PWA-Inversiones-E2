// Tests para el spec validator del pipeline

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { validateSpec, isValidSpecId, isValidTicketId } from '../../src/pipeline/spec-validator.js';

describe('Spec Validator', () => {

  describe('validateSpec()', () => {
    it('debería aprobar una spec completa', () => {
      const spec = {
        id: 'SPEC-001',
        title: 'Test Spec',
        status: 'draft',
        context: 'Contexto de prueba',
        objective: 'Objetivo de prueba',
        functionalRequirements: ['RF-1'],
        validationCriteria: ['CV-1']
      };

      const result = validateSpec(spec);
      assert.strictEqual(result.valid, true);
      assert.strictEqual(result.errors.length, 0);
    });

    it('debería rechazar una spec incompleta', () => {
      const spec = {
        id: 'SPEC-001',
        title: 'Test Spec'
      };

      const result = validateSpec(spec);
      assert.strictEqual(result.valid, false);
      assert.ok(result.errors.length > 0);
    });

    it('debería advertir sobre falta de requisitos no funcionales', () => {
      const spec = {
        id: 'SPEC-001',
        title: 'Test Spec',
        status: 'draft',
        context: 'Ctx',
        objective: 'Obj',
        functionalRequirements: ['RF-1'],
        validationCriteria: ['CV-1']
      };

      const result = validateSpec(spec);
      assert.ok(result.warnings.some(w => w.includes('no funcionales')));
    });
  });

  describe('isValidSpecId()', () => {
    it('debería aceptar IDs válidos', () => {
      assert.strictEqual(isValidSpecId('SPEC-1'), true);
      assert.strictEqual(isValidSpecId('SPEC-001'), true);
      assert.strictEqual(isValidSpecId('SPEC-100'), true);
    });

    it('debería rechazar IDs inválidos', () => {
      assert.strictEqual(isValidSpecId('spec-1'), false);
      assert.strictEqual(isValidSpecId('SPEC-'), false);
      assert.strictEqual(isValidSpecId('TICKET-1'), false);
    });
  });

  describe('isValidTicketId()', () => {
    it('debería aceptar IDs válidos', () => {
      assert.strictEqual(isValidTicketId('TICKET-1'), true);
      assert.strictEqual(isValidTicketId('TICKET-001'), true);
    });

    it('debería rechazar IDs inválidos', () => {
      assert.strictEqual(isValidTicketId('ticket-1'), false);
      assert.strictEqual(isValidTicketId('SPEC-1'), false);
    });
  });
});
