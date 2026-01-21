import { calcularSimulacaoEmprestimo } from '../utils/calculoEmprestimo';

describe('calcularSimulacaoEmprestimo', () => {
  it('calcula corretamente a simulação de empréstimo', () => {
    const resultado = calcularSimulacaoEmprestimo({ valor: 1000, prazo: 12, taxaAnualEfetiva: 12 });
    expect(resultado).toHaveProperty('parcela');
    expect(resultado).toHaveProperty('total');
    expect(resultado).toHaveProperty('totalJuros');
    expect(resultado.memoria.length).toBe(12);
    expect(resultado.parcela).toBeGreaterThan(0);
    expect(resultado.total).toBeGreaterThan(0);
    expect(resultado.totalJuros).toBeGreaterThan(0);
  });
});
