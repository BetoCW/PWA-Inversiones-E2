// Servicio de portfolio
// Gestión de portfolio de inversión

/**
 * Servicio de gestión del portfolio
 */
export class PortfolioService {
  constructor() {
    this.history = [];
  }

  /**
   * Calcula el rendimiento del portfolio
   * @param {Object[]} positions - Posiciones actuales
   * @param {Object} accountInfo - Información de la cuenta
   * @returns {Object} Métricas de rendimiento
   */
  calculatePerformance(positions, accountInfo) {
    const totalCost = positions.reduce((sum, p) => sum + (p.costBasis || 0), 0);
    const totalValue = positions.reduce((sum, p) => sum + (p.marketValue || 0), 0);
    const totalPL = totalValue - totalCost;
    const totalPLPercent = totalCost > 0 ? (totalPL / totalCost) * 100 : 0;

    return {
      totalCost,
      totalValue,
      profitLoss: totalPL,
      profitLossPercent: totalPLPercent,
      buyingPower: accountInfo?.buyingPower || 0,
      equity: accountInfo?.equity || 0,
      positionCount: positions.length,
      calculatedAt: new Date().toISOString()
    };
  }

  /**
   * Obtiene las posiciones con mejor rendimiento
   * @param {Object[]} positions - Posiciones actuales
   * @param {number} limit - Máximo de resultados
   * @returns {Object[]} Top posiciones por P&L%
   */
  getTopPerformers(positions, limit = 5) {
    return [...positions]
      .sort((a, b) => (b.unrealizedPLPercent || 0) - (a.unrealizedPLPercent || 0))
      .slice(0, limit);
  }

  /**
   * Obtiene las posiciones con peor rendimiento
   * @param {Object[]} positions - Posiciones actuales
   * @param {number} limit - Máximo de resultados
   * @returns {Object[]} Bottom posiciones por P&L%
   */
  getWorstPerformers(positions, limit = 5) {
    return [...positions]
      .sort((a, b) => (a.unrealizedPLPercent || 0) - (b.unrealizedPLPercent || 0))
      .slice(0, limit);
  }

  /**
   * Calcula la diversificación del portfolio
   * @param {Object[]} positions - Posiciones actuales
   * @returns {Object} Métricas de diversificación
   */
  getDiversification(positions) {
    const totalValue = positions.reduce((sum, p) => sum + (p.marketValue || 0), 0);

    if (totalValue === 0) return { positions: [], concentrationRisk: 'N/A' };

    const allocation = positions.map(p => ({
      symbol: p.symbol,
      percentage: ((p.marketValue || 0) / totalValue) * 100
    })).sort((a, b) => b.percentage - a.percentage);

    // Riesgo de concentración: mayor posición > 25% del portfolio
    const maxAllocation = allocation[0]?.percentage || 0;
    let concentrationRisk = 'low';
    if (maxAllocation > 40) concentrationRisk = 'high';
    else if (maxAllocation > 25) concentrationRisk = 'medium';

    return { allocation, concentrationRisk, maxAllocation };
  }
}
