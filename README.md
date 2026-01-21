
# Simulador de Empréstimos CAIXA

> Aplicativo mobile para cadastro, listagem e simulação de produtos de empréstimo, desenvolvido com React Native e Expo.

---

## ✨ Objetivo

Permitir ao usuário cadastrar produtos financeiros (empréstimos), listar produtos cadastrados e simular condições de empréstimo, visualizando parcelas, juros e memória de cálculo.

## 🚀 Funcionalidades

- Cadastro de produtos de empréstimo (nome, taxa anual, prazo máximo)
- Listagem de produtos cadastrados
- Simulação de empréstimo com cálculo de parcelas, juros totais e tabela de amortização (Sistema Price)
- Visualização detalhada da memória de cálculo
- Interface moderna, responsiva e com identidade visual CAIXA

## 📱 Tecnologias Utilizadas

- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)
- [Expo Router](https://expo.github.io/router/docs)
- [expo-linear-gradient](https://docs.expo.dev/versions/latest/sdk/linear-gradient/)
- [json-server](https://github.com/typicode/json-server) (mock da API)
- [Jest](https://jestjs.io/) e [Testing Library](https://testing-library.com/docs/react-native-testing-library/intro/) para testes

## 🗂️ Estrutura de Pastas

```
my-app/
  app/                # Telas e rotas do app
  components/         # Componentes reutilizáveis
  constants/          # Temas e constantes
  hooks/              # Hooks customizados
  utils/              # Funções utilitárias (ex: cálculo de empréstimo)
  __tests__/          # Testes automatizados
  assets/             # Imagens e ícones
  db.json             # Banco de dados fake (json-server)
```

## 🛠️ Instalação e Execução


> ⚠️ **ATENÇÃO:** Para o sistema funcionar corretamente, é OBRIGATÓRIO iniciar o mock da API (json-server) e o app Expo ao mesmo tempo!
1. **Baixe o projeto:**
   - O projeto estará disponível para download em formato `.zip`.
   - Baixe e extraia o arquivo zip em uma pasta de sua preferência.
   - dentro do arquivo: 
     ```bash

     cd my-app
     ```
2. **Instale as dependências:**
   ```bash
   npm install
   ```
3. **Abra dois terminais:**
   - **Terminal 1:** Inicie o mock da API:
     ```bash
     npm run api
     # O json-server ficará disponível em http://localhost:3001
     ```
   - **Terminal 2:** Inicie o app Expo:
     ```bash
     npx expo start
     ```
4. **Abra no emulador, Expo Go ou navegador (web).**

## 🧪 Testes

Execute os testes automatizados:
```bash
npm test
```
Gere o relatório de cobertura em `coverage/`.

## 📝 Como usar

1. **Cadastrar Produto:**
   - Acesse "Cadastrar Produto" e preencha nome, taxa anual e prazo máximo.
2. **Listar Produtos:**
   - Veja todos os produtos cadastrados e seus detalhes.
3. **Simular Empréstimo:**
   - Escolha um produto, informe valor e prazo, e veja o resultado da simulação, incluindo tabela de amortização.

