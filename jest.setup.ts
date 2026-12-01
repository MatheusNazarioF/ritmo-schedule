// jest.setup.ts
// Ao rodar no Node, o seletor de data nativo não existe.
// Trocamos por um componente "vazio" para os testes de formulário.
jest.mock('@react-native-community/datetimepicker', () => ({
    __esModule: true,
    default: () => null,
}));
// Notificações nunca devem disparar de verdade em teste.
jest.mock('expo-notifications', () => ({
    setNotificationHandler: jest.fn(),
    getPermissionsAsync: jest.fn(async () => ({ granted: true })),
    requestPermissionsAsync: jest.fn(async () => ({ granted: true })),
    scheduleNotificationAsync: jest.fn(async () => 'notif-id'),
    cancelScheduledNotificationAsync: jest.fn(async () => undefined),
    setNotificationChannelAsync: jest.fn(async () => undefined),
    SchedulableTriggerInputTypes: { DATE: 'date' },
    AndroidImportance: { HIGH: 4 },
}));
