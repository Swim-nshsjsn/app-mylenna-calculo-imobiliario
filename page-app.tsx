'use client';
import { useState } from 'react';

interface ExtratoItem {
  id: number;
  tipo: 'Resgate';
  valor: number;
  saldoRestante: number;
  data: string;
}

export default function Home() {
  // Estados para Financiamento / Imóvel
  const [area, setArea] = useState<number | ''>('');
  const [valorM2, setValorM2] = useState<number | ''>('');
  const [vp, setVp] = useState<number | ''>('');
  const [taxa, setTaxa] = useState<number | ''>(''); 
  const [periodos, setPeriodos] = useState<number | ''>('');
  const [vf, setVf] = useState<number | null>(null);

  // Estados para Investimento e Resgate
  const [saldoInvestido, setSaldoInvestido] = useState<number | ''>(''); 
  const [valorResgate, setValorResgate] = useState<number | ''>('');
  const [extrato, setExtrato] = useState<ExtratoItem[]>([]);

  // 1. Calcular Valor do Imóvel Estimado
  const valorImovelEstimado = Number(area) * Number(valorM2);

  // 2. Calcular VF baseado no VP informado
  const calcularValorFuturo = (e: React.FormEvent) => {
    e.preventDefault();

    if (!vp || !taxa || !periodos || Number(vp) <= 0 || Number(taxa) <= 0 || Number(periodos) <= 0) {
      alert("Por favor, preencha o Valor Presente (VP), a Taxa e os Períodos corretamente.");
      return;
    }

    const i = Number(taxa) / 100;
    const resultadoVF = Number(vp) * Math.pow(1 + i, Number(periodos));
    setVf(resultadoVF);
  };

  // 3. Simular Resgate do Investimento
  const handleResgate = () => {
    if (saldoInvestido === '') {
      alert("Informe um saldo disponível inicial antes de realizar um resgate.");
      return;
    }

    if (!valorResgate || Number(valorResgate) <= 0 || Number(valorResgate) > Number(saldoInvestido)) {
      alert("Valor de resgate inválido ou saldo insuficiente.");
      return;
    }

    const novoSaldo = Number(saldoInvestido) - Number(valorResgate);
    setSaldoInvestido(novoSaldo);

    const novoLancamento: ExtratoItem = {
      id: Date.now(),
      tipo: 'Resgate',
      valor: Number(valorResgate),
      saldoRestante: novoSaldo,
      data: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    };

    setExtrato([novoLancamento, ...extrato]);
    setValorResgate('');
  };

  // 4. Função para limpar tudo manualmente se quiser recomeçar sem dar F5
  const reiniciarSimulador = () => {
    setArea('');
    setValorM2('');
    setVp('');
    setTaxa('');
    setPeriodos('');
    setVf(null);
    setSaldoInvestido('');
    setValorResgate('');
    setExtrato([]);
  };

  return (
    <main style={{ minHeight: '100vh', backgroundColor: '#f8fafc', padding: '40px 20px', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', color: '#1e293b' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        
        {/* Cabeçalho */}
        <header style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#1e3a8a', margin: '0 0 10px 0', letterSpacing: '-0.05em' }}>
            Simulador Imobiliário & Financeiro
          </h1>
          <p style={{ color: '#64748b', fontSize: '1.1rem', margin: 0 }}>
            Preencha os novos dados abaixo para iniciar sua análise. Ao atualizar a página, os dados são limpos por segurança.
          </p>
          <button onClick={reiniciarSimulador} style={{ marginTop: '20px', padding: '8px 16px', backgroundColor: '#f1f5f9', color: '#475569', border: '1px solid #cbd5e1', borderRadius: '20px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s' }}>
            🔄 Limpar e Reiniciar Conta
          </button>
        </header>

        {/* SEÇÃO 1: AVALIAÇÃO DO IMÓVEL */}
        <section style={{ background: '#ffffff', padding: '30px', borderRadius: '16px', marginBottom: '30px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03)', border: '1px solid #e2e8f0' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: '700', color: '#0f172a', marginTop: 0, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            🏢 1. Avaliação do Imóvel por m²
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '25px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem', fontWeight: '600', color: '#475569' }}>Área Privativa (m²):</label>
              <input type="number" value={area} onChange={(e) => setArea(e.target.value === '' ? '' : Number(e.target.value))} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '1rem', boxSizing: 'border-box' }} placeholder="Nova conta: Digite a área" />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem', fontWeight: '600', color: '#475569' }}>Valor do m² na Região (R$):</label>
              <input type="number" value={valorM2} onChange={(e) => setValorM2(e.target.value === '' ? '' : Number(e.target.value))} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '1rem', boxSizing: 'border-box' }} placeholder="Ex: 7500" />
            </div>
          </div>
          {valorImovelEstimado > 0 && (
            <div style={{ padding: '15px 20px', background: '#eff6ff', color: '#1d4ed8', fontWeight: '700', borderRadius: '10px', fontSize: '1.1rem', borderLeft: '5px solid #2563eb' }}>
              Valor Estimado do Imóvel: R$ {valorImovelEstimado.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </div>
          )}
        </section>

        {/* SEÇÃO 2: CÁLCULO DE VP / VF */}
        <section style={{ background: '#ffffff', padding: '30px', borderRadius: '16px', marginBottom: '30px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03)', border: '1px solid #e2e8f0' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: '700', color: '#0f172a', marginTop: 0, marginBottom: '20px' }}>
            📈 2. Projeção de Capital (VP para VF)
          </h2>
          <form onSubmit={calcularValorFuturo} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '20px', alignItems: 'end' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem', fontWeight: '600', color: '#475569' }}>Valor Presente (VP):</label>
              <input type="number" value={vp} onChange={(e) => setVp(e.target.value === '' ? '' : Number(e.target.value))} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '1rem', boxSizing: 'border-box' }} placeholder="Valor inicial" />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem', fontWeight: '600', color: '#475569' }}>Taxa de Juros (% ao mês):</label>
              <input type="number" step="0.01" value={taxa} onChange={(e) => setTaxa(e.target.value === '' ? '' : Number(e.target.value))} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '1rem', boxSizing: 'border-box' }} placeholder="Ex: 1.5" />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem', fontWeight: '600', color: '#475569' }}>Períodos (Meses):</label>
              <input type="number" value={periodos} onChange={(e) => setPeriodos(e.target.value === '' ? '' : Number(e.target.value))} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '1rem', boxSizing: 'border-box' }} placeholder="Tempo" />
            </div>
            <div>
              <button type="submit" style={{ width: '100%', padding: '14px', background: '#2563eb', color: '#ffffff', border: 'none', borderRadius: '8px', fontWeight: '700', fontSize: '1rem', cursor: 'pointer', transition: 'background 0.2s', boxShadow: '0 4px 6px -1px rgba(37, 99, 235, 0.2)' }}>
                Calcular VF
              </button>
            </div>
          </form>
          {vf !== null && (
            <div style={{ marginTop: '20px', padding: '15px 20px', background: '#f0fdf4', color: '#166534', fontWeight: '700', borderRadius: '10px', fontSize: '1.1rem', borderLeft: '5px solid #16a34a' }}>
              Valor Futuro Projetado (VF): R$ {vf.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </div>
          )}
        </section>

        {/* SEÇÃO 3: INVESTIMENTOS E RESGATE */}
        <section style={{ background: '#ffffff', padding: '30px', borderRadius: '16px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03)', border: '1px solid #e2e8f0' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: '700', color: '#0f172a', marginTop: 0, marginBottom: '20px' }}>
            💰 3. Resgate de Fundo e Investimentos
          </h2>
          
          <div style={{ marginBottom: '25px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem', fontWeight: '600', color: '#475569' }}>Informe o Saldo Atual do Fundo (R$):</label>
            <input type="number" value={saldoInvestido} onChange={(e) => setSaldoInvestido(e.target.value === '' ? '' : Number(e.target.value))} style={{ maxWidth: '300px', width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '1.1rem', fontWeight: 'bold', color: '#0f172a', backgroundColor: '#fffbeb', boxSizing: 'border-box' }} placeholder="Digite o saldo da conta" />
          </div>

          {saldoInvestido !== '' && Number(saldoInvestido) >= 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', alignItems: 'end', maxWidth: '500px', marginBottom: '30px', padding: '20px', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
              <div style={{ flex: 1, minWidth: '200px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem', fontWeight: '600', color: '#475569' }}>Valor a Resgatar (R$):</label>
                <input type="number" value={valorResgate} onChange={(e) => setValorResgate(e.target.value === '' ? '' : Number(e.target.value))} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '1rem', boxSizing: 'border-box' }} placeholder="Quanto quer sacar?" />
              </div>
              <button onClick={handleResgate} style={{ padding: '14px 24px', background: '#dc2626', color: '#ffffff', border: 'none', borderRadius: '8px', fontWeight: '700', fontSize: '1rem', cursor: 'pointer', transition: 'background 0.2s', boxShadow: '0 4px 6px -1px rgba(220, 38, 38, 0.2)' }}>
                Confirmar Resgate
              </button>
            </div>
          )}

          {/* EXTRATO */}
          <div style={{ marginTop: '30px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#475569', marginBottom: '15px' }}>📋 Extrato de Movimentações (Sessão Atual)</h3>
            {extrato.length === 0 ? (
              <p style={{ fontStyle: 'italic', color: '#94a3b8', background: '#f8fafc', padding: '15px', borderRadius: '8px', textAlign: 'center', border: '1px dashed #cbd5e1', margin: 0 }}>
                Nenhum resgate efetuado para esta conta ainda.
              </p>
            ) : (
              <div style={{ border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 1px 3px 0 rgba(0,0,0,0.05)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: '#ffffff', fontSize: '0.95rem' }}>
                  <thead>
                    <tr style={{ background: '#f1f5f9', borderBottom: '2px solid #e2e8f0' }}>
                      <th style={{ padding: '14px', textAlign: 'left', fontWeight: '600', color: '#475569' }}>Horário</th>
                      <th style={{ padding: '14px', textAlign: 'left', fontWeight: '600', color: '#475569' }}>Operação</th>
                      <th style={{ padding: '14px', textAlign: 'right', fontWeight: '600', color: '#475569' }}>Valor</th>
                      <th style={{ padding: '14px', textAlign: 'right', fontWeight: '600', color: '#475569' }}>Saldo Restante</th>
                    </tr>
                  </thead>
                  <tbody>
                    {extrato.map((item) => (
                      <tr key={item.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                        <td style={{ padding: '14px', color: '#64748b' }}>{item.data}</td>
                        <td style={{ padding: '14px' }}><span style={{ background: '#fee2e2', color: '#991b1b', padding: '4px 8px', borderRadius: '6px', fontSize: '0.85rem', fontWeight: '700' }}>{item.tipo}</span></td>
                        <td style={{ padding: '14px', textAlign: 'right', fontWeight: '700', color: '#b91c1c' }}>- R$ {item.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
                        <td style={{ padding: '14px', textAlign: 'right', fontWeight: '600', color: '#1e293b' }}>R$ {item.saldoRestante.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}