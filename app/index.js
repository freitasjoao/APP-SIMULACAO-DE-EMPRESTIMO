

import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import BotaoPrimario from '../components/ui/BotaoPrimario';
import { useRouter } from 'expo-router';


export default function WelcomeScreen() {
  const router = useRouter();
  return (
    <LinearGradient
      colors={["#005CA9", "#54BBAB"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.gradient}
    >
      <View style={styles.container}>
        <Image
          source={require('../assets/images/CAIXA_elemento_cor_chapado_negativo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.titulo}>
          Bem-vindo ao Simulador{' '}
          <Image
            source={require('../assets/images/CAIXA_2cores_negativa.png')}
            style={{ width: 80, height: 24, resizeMode: 'contain', marginBottom: -4 }}
          />
        </Text>
        <Text style={styles.subtitulo}>
          Simule empréstimos, cadastre produtos e explore as funcionalidades do app de forma simples e rápida.
        </Text>
        <BotaoPrimario onPress={() => router.replace('/home')}>
          Entrar no App
        </BotaoPrimario>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 32,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 32,
    textAlign: 'center',
  },
});
