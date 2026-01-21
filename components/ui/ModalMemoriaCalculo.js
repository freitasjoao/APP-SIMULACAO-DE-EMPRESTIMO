import React from 'react';
import { Modal, View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

export default function ModalMemoriaCalculo({ visible, onClose, memoria }) {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalBox}>
          <Text style={styles.titulo}>Tabela de Amortização</Text>
          <ScrollView style={{ maxHeight: 350, width: '100%' }}>
            <View style={styles.tabelaCabecalho}>
              <Text style={[styles.celulaCabecalho, {flex: 1}]}>Mês</Text>
              <Text style={[styles.celulaCabecalho, {flex: 2}]}>Juros (R$)</Text>
              <Text style={[styles.celulaCabecalho, {flex: 2}]}>Amortização (R$)</Text>
              <Text style={[styles.celulaCabecalho, {flex: 2}]}>Saldo devedor (R$)</Text>
            </View>
            {memoria.map((m) => (
              <View key={m.mes} style={styles.tabelaLinha}>
                <Text style={[styles.celula, {flex: 1}]}>{m.mes}</Text>
                <Text style={[styles.celula, {flex: 2}]}>{m.juros.toFixed(2)}</Text>
                <Text style={[styles.celula, {flex: 2}]}>{m.amortizacao.toFixed(2)}</Text>
                <Text style={[styles.celula, {flex: 2}]}>{m.saldo.toFixed(2)}</Text>
              </View>
            ))}
          </ScrollView>
          <TouchableOpacity style={styles.botao} onPress={onClose}>
            <Text style={styles.botaoTexto}>Fechar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBox: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    width: '90%',
    maxWidth: 400,
    alignItems: 'center',
  },
  titulo: {
    fontWeight: 'bold',
    color: '#005CA9',
    fontSize: 18,
    marginBottom: 12,
  },
  tabelaCabecalho: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#005CA9',
    marginBottom: 4,
    paddingBottom: 2,
    marginTop: 4,
  },
  celulaCabecalho: {
    fontWeight: 'bold',
    color: '#005CA9',
    fontSize: 13,
    textAlign: 'center',
  },
  tabelaLinha: {
    flexDirection: 'row',
    marginBottom: 2,
    paddingVertical: 2,
  },
  celula: {
    color: '#333',
    fontSize: 13,
    textAlign: 'center',
  },
  botao: {
    backgroundColor: '#005CA9',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 18,
    width: '100%',
  },
  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 1,
  },
});
