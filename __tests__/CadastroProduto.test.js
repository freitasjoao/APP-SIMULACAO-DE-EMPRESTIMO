import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import CadastroProduto from '../components/CadastroProduto';

jest.mock('expo-linear-gradient', () => {
  return {
    __esModule: true,
    LinearGradient: ({ children }) => children,
  };
});

describe('CadastroProduto', () => {
  it('exibe mensagem de erro se campos estiverem vazios', async () => {
    const { getByText } = render(<CadastroProduto />);
    fireEvent.press(getByText('Cadastrar'));
    await waitFor(() => {
      expect(getByText('Preencha todos os campos!')).toBeTruthy();
    });
  });

  it('chama onProdutoCadastrado após cadastro bem-sucedido', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({ ok: true, json: () => Promise.resolve({}) })
    );
    const onProdutoCadastrado = jest.fn();
    const { getByPlaceholderText, getByText } = render(
      <CadastroProduto onProdutoCadastrado={onProdutoCadastrado} />
    );
    fireEvent.changeText(getByPlaceholderText('Nome do produto'), 'Produto Teste');
    fireEvent.changeText(getByPlaceholderText('Taxa de juros anual (%)'), '10');
    fireEvent.changeText(getByPlaceholderText('Prazo máximo (meses)'), '12');
    fireEvent.press(getByText('Cadastrar'));
    await waitFor(() => {
      expect(onProdutoCadastrado).toHaveBeenCalled();
      expect(getByText('Produto cadastrado com sucesso!')).toBeTruthy();
    });
  });
});
