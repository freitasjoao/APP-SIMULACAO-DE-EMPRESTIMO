// Função utilitária para simulação de empréstimo (Sistema Price)
export function calcularSimulacaoEmprestimo({ valor, prazo, taxaAnualEfetiva }) {
  const taxaAnual = taxaAnualEfetiva / 100;
  const taxaMensalEfetiva = Math.pow(1 + taxaAnual, 1/12) - 1;
  const n = parseInt(prazo, 10);
  const pv = parseFloat(valor);
  const parcela = (pv * taxaMensalEfetiva) / (1 - Math.pow(1 + taxaMensalEfetiva, -n));
  let saldo = pv;
  const memoria = [];
  let totalJuros = 0;
  for (let i = 1; i <= n; i++) {
    const juros = saldo * taxaMensalEfetiva;
    const amortizacao = parcela - juros;
    saldo -= amortizacao;
    totalJuros += juros;
    memoria.push({
      mes: i,
      parcela: parcela,
      juros: juros,
      amortizacao: amortizacao,
      saldo: saldo > 0 ? saldo : 0,
    });
  }
  return {
    taxaMensal: taxaMensalEfetiva * 100,
    parcela,
    total: parcela * n,
    totalJuros,
    memoria,
  };
}
