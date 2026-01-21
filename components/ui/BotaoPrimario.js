import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function BotaoPrimario({ onPress, children, disabled }) {
  return (
    <TouchableOpacity
      style={[styles.botao, disabled && styles.botaoDesabilitado]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <Text style={styles.texto}>{children}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botao: {
    backgroundColor: '#005CA9',
    borderRadius: 8,
    minHeight: 48,
    paddingVertical: 0,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    width: '100%',
    maxWidth: 400,
    alignSelf: 'center',
  },
  botaoDesabilitado: {
    backgroundColor: '#b0c4d9',
  },
  texto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 1,
  },
});
