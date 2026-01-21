import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, FlatList, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, useNavigation } from 'expo-router';

export default function ListaProdutos() {
  const router = useRouter();
  const navigation = useNavigation();
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);



  useEffect(() => {
    fetch('http://localhost:3001/produtos')
      .then((res) => res.json())
      .then((data) => {
        setProdutos(data);
        setCarregando(false);
      })
      .catch((e) => {
        setErro('Erro ao carregar produtos.');
        setCarregando(false);
      });
  }, []);

  return (
    <LinearGradient
      colors={["#005CA9", "#54BBAB"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.gradient}
    >
      <View style={styles.container}>
        <Text style={styles.titulo}>Produtos Cadastrados</Text>
        {carregando && <ActivityIndicator size="large" color="#005CA9" />}
        {erro && <Text style={styles.erro}>{erro}</Text>}
        {!carregando && !erro && (
          <View style={{ flex: 1, width: '100%', maxHeight: 350 }}>
            <FlatList
              data={produtos}
              keyExtractor={(item, index) => item.id?.toString() || index.toString()}
              renderItem={({ item }) => (
                <View style={styles.card}>
                  <Text style={styles.nome}>{item.nome}</Text>
                  <Text style={styles.info}>Taxa anual: <Text style={styles.valor}>{item.taxaJurosAnual}%</Text></Text>
                  <Text style={styles.info}>Prazo máximo: <Text style={styles.valor}>{item.prazoMaximo} meses</Text></Text>
                </View>
              )}
              ListEmptyComponent={<Text style={styles.vazio}>Nenhum produto cadastrado.</Text>}
              showsVerticalScrollIndicator={true}
              contentContainerStyle={{ paddingBottom: 10 }}
            />
          </View>
        )}
      </View>
    </LinearGradient>
  );
}

const { height } = Dimensions.get('window');

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
    width: '100%',
    minHeight: height,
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
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 16,
    padding: 18,
    width: '100%',
    maxWidth: 400,
    alignSelf: 'center',
    boxShadow: '0px 2px 8px rgba(0,92,169,0.10)',
    borderWidth: 2,
    borderColor: '#54BBAB',
    elevation: 3,
    shadowColor: '#005CA9',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
  shadowRadius: 8,
  },
  nome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#005CA9',
    marginBottom: 4,
  },
  info: {
    fontSize: 15,
    color: '#333',
  },
  valor: {
    color: '#005CA9',
    fontWeight: 'bold',
  },
  vazio: {
    color: '#888',
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 20,
  },
  erro: {
    color: 'red',
    marginBottom: 10,
    textAlign: 'center',
  },
});
