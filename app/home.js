
import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();



  return (
    <LinearGradient
      colors={["#005CA9", "#54BBAB"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.gradient}
    >
      <View style={styles.container}>
        <Text style={styles.titulo}>Guia do Simulador CAIXA</Text>
        <View style={styles.guiaBox}>
          <Text style={styles.guiaTitulo}>Cadastrar Produto</Text>
          <Text style={styles.guiaDescricao}>
            Cadastre um novo produto financeiro (ex: empréstimo, financiamento, consórcio) para simular condições personalizadas.
          </Text>
          <TouchableOpacity style={styles.botao} onPress={() => router.push('/cadastro')}>
            <Text style={styles.botaoTexto}>Ir para Cadastro</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.guiaBox}>
          <Text style={styles.guiaTitulo}>Listar Produtos</Text>
          <Text style={styles.guiaDescricao}>
            Veja todos os produtos cadastrados, visualize detalhes e gerencie suas opções de simulação.
          </Text>
          <TouchableOpacity style={styles.botao} onPress={() => router.push('/produtos')}>
            <Text style={styles.botaoTexto}>Ver Produtos</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.guiaBox}>
          <Text style={styles.guiaTitulo}>Simular Empréstimo</Text>
          <Text style={styles.guiaDescricao}>
            Realize simulações de empréstimo com base nos produtos cadastrados, ajustando valores, prazos e taxas para comparar cenários.
          </Text>
          <TouchableOpacity style={styles.botao} onPress={() => router.push('/simulacao')}>
            <Text style={styles.botaoTexto}>Simular Agora</Text>
          </TouchableOpacity>
        </View>
      </View>
    </LinearGradient>
  );
}

const { height } = Dimensions.get('window');
const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    padding: 24,
    paddingTop: 40,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 28,
    textAlign: 'center',
  },
  guiaBox: {
    backgroundColor: 'rgba(255,255,255,0.95)',
  borderRadius: 12,
  padding: 20,
  marginBottom: 20,
  width: '100%',
  maxWidth: 400,
  boxShadow: '0px 2px 4px rgba(0,0,0,0.1)',
  elevation: 2,
  },
  guiaTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#005CA9',
    marginBottom: 6,
  },
  guiaDescricao: {
    fontSize: 15,
    color: '#333',
    marginBottom: 12,
    textAlign: 'left',
  },
  botao: {
    backgroundColor: '#005CA9',
    borderRadius: 8,
    minHeight: 48,
    paddingVertical: 0,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 0,
    width: '100%',
    maxWidth: 400,
    alignSelf: 'center',
  },
  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
    letterSpacing: 1,
  },
});
