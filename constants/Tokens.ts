export const Tokens = {
  colors: {
    // Texto
    'text-primary': '#064E3B',
    'text-secondary': '#475569',
    'text-muted': '#94A3B8',
    'text-on-dark': '#F8FAFC',
    'text-on-brand': '#FFFFFF',

    // Superfícies (fundos)
    'surface-page': '#F8FAFC',
    'surface-section': '#F1F5F9',
    'surface-card': '#FFFFFF',
    'surface-subtle': '#ECFDF5',
    'surface-elevated': '#FFFFFF',

    // Ações (botões, links)
    'action-primary': '#059669',
    'action-primary-hover': '#047857',
    'action-primary-active': '#065F46',
    'action-secondary': '#E2E8F0',
    'action-strong': '#022C22',
    'action-strong-hover': '#011A14',

    // Bordas
    'border-default': '#CBD5E1',
    'border-subtle': '#E2E8F0',
    'border-focus': '#059669',

    // Status
    'status-success': '#16A34A',
    'status-warning': '#F59E0B',
    'status-error': '#DC2626',
  },
  spacing: {
    'space-1': 4,
    'space-2': 8,
    'space-3': 12,
    'space-4': 16,
    'space-6': 24,
    'space-8': 32,
    'space-12': 48,
    'space-16': 64,
    'space-20': 80,
  },
  typography: {
    sizes: {
      'text-xs': 12,
      'text-sm': 14,
      'text-base': 16,
      'text-lg': 18,
      'text-xl': 20,
      'text-2xl': 24,
      'text-3xl': 30,
      'text-4xl': 36,
      'text-5xl': 48,
    },
    weights: {
      'font-normal': '400' as const,
      'font-medium': '500' as const,
      'font-semibold': '600' as const,
      'font-bold': '700' as const,
    },
  },
  radius: {
    'radius-sm': 6,
    'radius-md': 8,
    'radius-lg': 12,
    'radius-xl': 16,
    'radius-2xl': 24,
    'radius-full': 9999,
  },
  shadows: {
    'shadow-sm': {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    'shadow-md': {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
    },
    'shadow-lg': {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 6,
      elevation: 4,
    },
    'shadow-card': {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 8,
      elevation: 3,
    },
    'shadow-card-hover': {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.12,
      shadowRadius: 12,
      elevation: 6,
    },
    'shadow-button-primary': {
      shadowColor: '#059669', // action-primary
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 4,
      elevation: 3,
    },
  },
};
