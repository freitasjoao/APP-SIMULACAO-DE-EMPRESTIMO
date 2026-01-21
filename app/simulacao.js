import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, ActivityIndicator, Picker, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { calcularSimulacaoEmprestimo } from '../utils/calculoEmprestimo';
import ModalMemoriaCalculo from '../components/ui/ModalMemoriaCalculo';
import BotaoPrimario from '../components/ui/BotaoPrimario';


export default function SimulacaoScreen() {
  const [produtos, setProdutos] = useState([]);
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);
  const [valor, setValor] = useState('');
  const [prazo, setPrazo] = useState('');
  const [resultado, setResultado] = useState(null);
  const [modalMemoriaAberto, setModalMemoriaAberto] = useState(false);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);



  useEffect(() => {
    fetch('http://localhost:3001/produtos')
      .then((res) => res.json())
      .then((data) => {
        setProdutos(data);
        setCarregando(false);
      })
      .catch(() => {
        setErro('Erro ao carregar produtos.');
        setCarregando(false);
      });
  }, []);

  function calcularSimulacao() {
    if (!produtoSelecionado || !valor || !prazo) return;
    const produto = produtos.find(p => p.id === produtoSelecionado);
    if (!produto) return;
    const prazoMaximo = produto.prazoMaximo;
    if (parseInt(prazo, 10) > prazoMaximo) {
      setErro(`O prazo máximo para este produto é de ${prazoMaximo} meses.`);
      return;
    }
    setErro(null);
    const resultadoSimulacao = calcularSimulacaoEmprestimo({
      valor,
      prazo,
      taxaAnualEfetiva: produto.taxaJurosAnual,
    });
    setResultado({
      produto,
      ...resultadoSimulacao,
    });
  }

  // Preparar variáveis para o JSX
  const renderResultado = resultado && (
    <View style={styles.resultadoBox}>
      <Text style={styles.resultadoTitulo}>Resultado</Text>
      <Text style={styles.resultadoInfo}>Produto: {resultado.produto.nome}</Text>
      <Text style={styles.resultadoInfo}>Taxa mensal: {resultado.taxaMensal.toFixed(2)}%</Text>
      <Text style={styles.resultadoInfo}>Parcela: R$ {resultado.parcela.toFixed(2)}</Text>
      <Text style={styles.resultadoInfo}>Total com juros: R$ {resultado.total.toFixed(2)}</Text>
      <Text style={styles.resultadoInfo}>Total de juros: R$ {resultado.totalJuros.toFixed(2)}</Text>
      <BotaoPrimario onPress={() => setModalMemoriaAberto(true)}>
        Ver memória de cálculo
      </BotaoPrimario>
      <ModalMemoriaCalculo
        visible={modalMemoriaAberto}
        onClose={() => setModalMemoriaAberto(false)}
        memoria={resultado.memoria}
      />
    </View>
  );

  return (
    <LinearGradient
      colors={["#005CA9", "#54BBAB"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.gradient}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.container}>
          <Text style={styles.titulo}>Simulação de Empréstimo</Text>
          {carregando && <ActivityIndicator size="large" color="#005CA9" />}
          {erro && <Text style={styles.erro}>{erro}</Text>}
          {!carregando && !erro && (
            <>
              <Text style={styles.label}>Produto:</Text>
              <Picker
                selectedValue={produtoSelecionado}
                onValueChange={setProdutoSelecionado}
                style={styles.input}
              >
                <Picker.Item label="Selecione" value={null} />
                {produtos.map(p => (
                  <Picker.Item key={p.id} label={p.nome} value={p.id} />
                ))}
              </Picker>
              <Text style={styles.label}>Valor do empréstimo:</Text>
              <TextInput
                style={styles.input}
                placeholder="Ex: 10000"
                value={valor}
                onChangeText={setValor}
                keyboardType="numeric"
              />
              <Text style={styles.label}>Prazo (meses):</Text>
              <TextInput
                style={styles.input}
                placeholder="Ex: 24"
                value={prazo}
                onChangeText={setPrazo}
                keyboardType="numeric"
              />
              <BotaoPrimario onPress={calcularSimulacao} disabled={carregando}>
                Simular
              </BotaoPrimario>
            </>
          )}
          {renderResultado}
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

import { Dimensions } from 'react-native';
const { height } = Dimensions.get('window');
const styles = StyleSheet.create({
  gradient: {
    flex: 1,
    width: '100%',
    minHeight: height,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    backgroundColor: 'rgba(255,255,255,0.95)',
  borderRadius: 16,
  padding: 24,
  margin: 20,
  width: '90%',
  maxWidth: 400,
  boxShadow: '0px 2px 8px rgba(0,92,169,0.15)',
  elevation: 4,
  alignItems: 'center',
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#005CA9',
    marginBottom: 24,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  label: {
    fontWeight: 'bold',
    color: '#005CA9',
    marginTop: 10,
    marginBottom: 4,
    alignSelf: 'flex-start',
  },
  input: {
    borderWidth: 1.5,
    borderColor: '#54BBAB',
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
    backgroundColor: '#fff',
    fontSize: 16,
    color: '#005CA9',
    width: '100%',
  },
  botao: {
    backgroundColor: '#005CA9',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 12,
    width: '100%',
  },
  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 1,
  },
  resultadoBox: {
    backgroundColor: '#54BBAB22',
    borderRadius: 10,
    padding: 16,
    marginTop: 18,
    width: '100%',
  },
  resultadoTitulo: {
    fontWeight: 'bold',
    color: '#005CA9',
    fontSize: 18,
    marginBottom: 8,
  },
  resultadoInfo: {
    color: '#005CA9',
    fontSize: 15,
    marginBottom: 2,
  },
  resultadoMemoria: {
    color: '#005CA9',
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 4,
  },
  memoriaLinha: {
    color: '#333',
    fontSize: 13,
    marginBottom: 2,
  },
  erro: {
    color: 'red',
    marginBottom: 10,
    textAlign: 'center',
  },
});
