import { StyleSheet, Platform } from 'react-native';

export const COLORS = {
  primary: '#2196F3',
  secondary: '#FFC107',
  accent: '#FF5252',
  textTitle: '#333333',
  textBody: '#666666',
  textHint: '#999999',
  background: '#F5F5F5',
  white: '#FFFFFF',
  error: '#FF5252',
  success: '#4CAF50',
  warning: '#FFC107',
  cardShadow: 'rgba(0, 0, 0, 0.1)',
};

export const SIZES = {
  padding: 20,
  radius: 12,
  btnRadius: 8,
  navHeight: 56,
  title: 18,
  body: 14,
  hint: 12,
};

export const GLOBAL_STYLES = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: SIZES.padding,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: SIZES.radius,
    padding: 16,
    marginBottom: 16,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  title: {
    fontSize: SIZES.title,
    fontWeight: 'bold',
    color: COLORS.textTitle,
    marginBottom: 8,
  },
  body: {
    fontSize: SIZES.body,
    color: COLORS.textBody,
  },
  hint: {
    fontSize: SIZES.hint,
    color: COLORS.textHint,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.btnRadius,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
  },
});
