export const colors = {
    primary: '#5B4CF0',
    primarySoft: '#ECEAFE',
    accent: '#FF7A59',
    success: '#2BB673',
    warning: '#F5A524',
    warningSoft: '#FFF4E0',
    danger: '#E5484D',
    background: '#F6F5FB',
    surface: '#FFFFFF',
    ink: '#1C1A2E',
    muted: '#6B6880',
    border: '#E4E2EE',
    white: '#FFFFFF',
} as const

export const  spacing = {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    xxl: 32,
} as const

export const radius = {
    sm: 8,
    md: 12,
    lg: 20,
    pill: 999,
} as const

export const typography= {
    display: { fontSize: 28, fontWeight: '800', letterSpacing: -0.5},
    tittle: { fontSize: 20, fontWeight: '700'},
    body: { fontSize: 16,  fontWeight: '400'},
    label: { fontSize: 14, fontWeight: '600'},
    caption: { fontSize: 12, fontWeight: '500'},
} as const 

export const Shadow = {
    card: {
        shadowColor: "#1C1A2E",
        shadowOpacity: 0.16,
        shadowRadius: 16,
        shadowOffset: { width: 0, height: 4},
        elevation: 2,
    },
} as const