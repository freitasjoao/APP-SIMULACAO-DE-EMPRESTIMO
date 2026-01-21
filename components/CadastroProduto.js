import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert, Dimensions } from 'react-native';
import BotaoPrimario from './ui/BotaoPrimario';
import { LinearGradient } from 'expo-linear-gradient';

// Componente de cadastro de produto de empréstimo
export default function CadastroProduto({ onProdutoCadastrado }) {
  // Estados para os campos do formulário
  const [nome, setNome] = useState('');
  const [taxa, setTaxa] = useState('');
  const [prazo, setPrazo] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [sucesso, setSucesso] = useState(false);

  // Função para enviar os dados para a API
  const cadastrarProduto = async () => {
    if (!nome || !taxa || !prazo) {
      Alert.alert('Preencha todos os campos!');
      return;
    }
    setCarregando(true);
    try {
      const resposta = await fetch('http://localhost:3001/produtos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome,
          taxaJurosAnual: parseFloat(taxa),
          prazoMaximo: parseInt(prazo, 10),
        }),
      });
      if (resposta.ok) {
        setNome('');
        setTaxa('');
        setPrazo('');
        onProdutoCadastrado && onProdutoCadastrado();
  setSucesso(true);
  setTimeout(() => setSucesso(false), 5000);
      } else {
        Alert.alert('Erro ao cadastrar produto.');
      }
    } catch (e) {
      Alert.alert('Erro de conexão.');
    }
    setCarregando(false);
  };

  return (
    <LinearGradient
      colors={["#005CA9", "#54BBAB"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.gradient}
    >
      <View style={styles.container}>
        <Text style={styles.titulo}>Cadastrar Produto de Empréstimo</Text>
        {sucesso && (
          <View style={styles.sucessoBox}>
            <Text style={styles.sucessoTexto}>Produto cadastrado com sucesso!</Text>
          </View>
        )}
        <TextInput
          style={styles.input}
          placeholder="Nome do produto"
          value={nome}
          onChangeText={setNome}
        />
        <TextInput
          style={styles.input}
          placeholder="Taxa de juros anual (%)"
          value={taxa}
          onChangeText={setTaxa}
          keyboardType="numeric"
        />
        <TextInput
          style={styles.input}
          placeholder="Prazo máximo (meses)"
          value={prazo}
          onChangeText={setPrazo}
          keyboardType="numeric"
        />
        <BotaoPrimario onPress={cadastrarProduto} disabled={carregando}>
          {carregando ? 'Salvando...' : 'Cadastrar'}
        </BotaoPrimario>
      </View>
    </LinearGradient>
  );
}

const { width, height } = Dimensions.get('window');
const styles = StyleSheet.create({
  gradient: {
    flex: 1,
    width: '100%',
    minHeight: height,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    padding: 24,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 16,
    margin: 20,
    elevation: 4,
    shadowColor: '#005CA9',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    width: '90%',
    maxWidth: 400,
  },
      titulo: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#005CA9', // Azul CAIXA
        textAlign: 'center',
        letterSpacing: 0.5,
      },
      input: {
        borderWidth: 1.5,
        borderColor: '#54BBAB', // Turquesa Claro
        borderRadius: 8,
        padding: 12,
        marginBottom: 16,
        backgroundColor: '#fff',
        fontSize: 16,
        color: '#005CA9',
      },
  sucessoBox: {
    backgroundColor: '#54BBAB',
    padding: 10,
    borderRadius: 8,
    marginBottom: 16,
    alignItems: 'center',
  },
  sucessoTexto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
