import { Alert, Platform } from 'react-native';

/**
 * Pede confirmação antes de uma ação destrutiva. No celular usa o Alert nativo;
 * na web usa window.confirm, porque o Alert com botões não aparece no navegador.
 */
export function confirmAction(title: string, message: string, confirmText: string, onConfirm: () => void) {
  if (Platform.OS === 'web') {
    if (window.confirm(`${title}\n\n${message}`)) onConfirm();
    return;
  }
  Alert.alert(title, message, [
    { text: 'Cancelar', style: 'cancel' },
    { text: confirmText, style: 'destructive', onPress: onConfirm },
  ]);
}
