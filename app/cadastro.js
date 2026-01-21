
import React, { useEffect } from 'react';
import { View, ScrollView } from 'react-native';
import CadastroProduto from '../components/CadastroProduto.js';


export default function CadastroScreen() {


  // Função chamada após cadastro (pode ser usada para atualizar lista, etc)
  const handleProdutoCadastrado = () => {
    // Aqui você pode adicionar lógica extra se quiser
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <CadastroProduto onProdutoCadastrado={handleProdutoCadastrado} />
      </View>
    </ScrollView>
  );
}
