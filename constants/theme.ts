import { StyleSheet } from 'react-native';

export const theme = {
  bg:       '#0f1117',
  surface:  '#1a1f2e',
  border:   '#2a3045',
  accent:   '#ff5c3a',
  crack:    '#ff5c3a',
  mold:     '#2ddc8f',
  warning:  '#f0c040',
  danger:   '#ff3b3b',
  success:  '#2ddc8f',
  text:     '#e8eaf0',
  muted:    '#5a6278',
  radius:   10,
  font: {
    title:  { fontSize: 24, fontWeight: '800' as const, color: '#e8eaf0' },
    label:  { fontSize: 13, fontWeight: '600' as const, color: '#e8eaf0' },
    mono:   { fontSize: 11, fontFamily: 'monospace', color: '#5a6278' },
  },
};

export const globalStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.bg,
  },
  container: {
    flex: 1,
    backgroundColor: theme.bg,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.text,
    marginBottom: 12,
    marginTop: 8,
  },
  card: {
    backgroundColor: theme.surface,
    borderRadius: theme.radius,
    borderWidth: 1,
    borderColor: theme.border,
    padding: 16,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: theme.accent,
    borderRadius: theme.radius,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: theme.surface,
    borderRadius: theme.radius,
    borderWidth: 1,
    borderColor: theme.border,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    color: theme.text,
    fontSize: 14,
    fontWeight: '600',
  },
});
