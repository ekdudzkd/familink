import {Modal, Pressable, StyleSheet, Text, View} from 'react-native';

import {COLORS, RADII} from '../../design/tokens';

export interface AppDialogRequest {
  // 팝업 제목. 무엇이 일어났는지 한 줄로 알린다.
  title: string;
  // 제목만으로 부족할 때 덧붙이는 설명.
  message?: string;
  // 오른쪽 강조 버튼 문구.
  confirmText?: string;
  // 있으면 왼쪽에 취소 버튼을 함께 보여준다. 없으면 확인 버튼만 있는 안내 팝업이다.
  cancelText?: string;
  // 강조 버튼을 눌렀을 때 실행한다.
  onConfirm?: () => void;
}

interface AppDialogProps extends AppDialogRequest {
  onClose: () => void;
  visible: boolean;
}

// 앱 디자인을 따르는 공용 팝업. 안드로이드 기본 Alert 대신 사용한다.
export function AppDialog({
  cancelText,
  confirmText = '확인',
  message,
  onClose,
  onConfirm,
  title,
  visible,
}: AppDialogProps) {
  const hasCancel = cancelText !== undefined;

  const handleConfirm = () => {
    onClose();
    onConfirm?.();
  };

  return (
    <Modal
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
      transparent
      visible={visible}>
      <View style={styles.backdrop}>
        <Pressable
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          onPress={onClose}
          style={StyleSheet.absoluteFill}
        />

        <View
          accessibilityLabel={title}
          accessibilityRole="alert"
          accessibilityViewIsModal
          style={styles.card}>
          <Text style={styles.title}>{title}</Text>
          {message === undefined ? null : (
            <Text style={styles.message}>{message}</Text>
          )}

          <View style={styles.actions}>
            {hasCancel ? (
              <Pressable
                accessibilityLabel={cancelText}
                accessibilityRole="button"
                onPress={onClose}
                style={({pressed}) => [
                  styles.button,
                  styles.cancelButton,
                  pressed && styles.buttonPressed,
                ]}>
                <Text style={styles.cancelButtonText}>{cancelText}</Text>
              </Pressable>
            ) : null}

            <Pressable
              accessibilityLabel={confirmText}
              accessibilityRole="button"
              onPress={handleConfirm}
              style={({pressed}) => [
                styles.button,
                styles.confirmButton,
                pressed && styles.buttonPressed,
              ]}>
              <Text style={styles.confirmButtonText}>{confirmText}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  actions: {
    alignSelf: 'stretch',
    flexDirection: 'row',
    gap: 10,
    marginTop: 26,
  },
  backdrop: {
    alignItems: 'center',
    backgroundColor: COLORS.overlay,
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  button: {
    alignItems: 'center',
    borderCurve: 'continuous',
    borderRadius: RADII.pill,
    flex: 1,
    justifyContent: 'center',
    minHeight: 52,
    paddingHorizontal: 16,
  },
  buttonPressed: {
    opacity: 0.82,
  },
  cancelButton: {
    backgroundColor: COLORS.surfaceMuted,
  },
  cancelButtonText: {
    color: COLORS.textMuted,
    fontSize: 16,
    fontWeight: '700',
  },
  card: {
    backgroundColor: COLORS.background,
    borderCurve: 'continuous',
    borderRadius: RADII.sheet,
    maxWidth: 360,
    paddingBottom: 24,
    paddingHorizontal: 24,
    paddingTop: 28,
    width: '100%',
  },
  confirmButton: {
    backgroundColor: COLORS.lavender,
  },
  confirmButtonText: {
    color: COLORS.purpleDeep,
    fontSize: 16,
    fontWeight: '700',
  },
  message: {
    color: COLORS.textMuted,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 10,
  },
  title: {
    color: COLORS.textStrong,
    fontSize: 19,
    fontWeight: '700',
    letterSpacing: -0.3,
    lineHeight: 27,
  },
});
