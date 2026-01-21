global.__DEV__ = true;
// Define __DEV__ global para ambiente de testes
global.__DEV__ = true;


// Mock do expo-linear-gradient
jest.mock('expo-linear-gradient', () => {
	return {
		__esModule: true,
		LinearGradient: ({ children }) => children,
	};
});