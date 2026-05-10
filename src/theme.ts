import { createTheme } from '@mui/material/styles';

const shadows: [
  'none',
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
] = [
  'none',
  '0px 1px 4px rgba(27, 67, 50, 0.06)',
  '0px 2px 8px rgba(27, 67, 50, 0.08)',
  '0px 4px 16px rgba(27, 67, 50, 0.10)',
  '0px 8px 24px rgba(27, 67, 50, 0.12)',
  '0px 12px 32px rgba(27, 67, 50, 0.14)',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
  'none',
];

export const theme = createTheme({
  palette: {
    primary: {
      light: '#52B788',
      main: '#40916C',
      dark: '#2D6A4F',
      contrastText: '#FFFFFF',
    },
    secondary: {
      light: '#F4A261',
      main: '#E07B39',
      dark: '#7C3D00',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#F5F0EB',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#1C1917',
      secondary: '#44403C',
    },
    divider: '#E7E0D8',
    success: {
      main: '#2D6A4F',
    },
    warning: {
      main: '#B45309',
    },
    error: {
      main: '#9B1C1C',
    },
    info: {
      main: '#1E40AF',
    },
  },
  typography: {
    fontFamily: '"DM Sans", sans-serif',
    h1: {
      fontFamily: '"DM Serif Display", serif',
      fontWeight: 400,
      color: '#1B4332',
    },
    h2: {
      fontFamily: '"DM Serif Display", serif',
      fontWeight: 400,
      color: '#1B4332',
    },
    h3: {
      fontWeight: 600,
      color: '#2D6A4F',
    },
    h4: {
      fontWeight: 600,
      color: '#2D6A4F',
    },
    h5: {
      fontWeight: 600,
      color: '#2D6A4F',
    },
    h6: {
      fontWeight: 600,
      color: '#2D6A4F',
    },
    button: {
      fontWeight: 600,
      textTransform: 'none',
    },
  },
  shape: {
    borderRadius: 12,
  },
  shadows,
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: '10px 24px',
          boxShadow: 'none',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          border: '1px solid #E7E0D8',
          boxShadow: '0px 2px 8px rgba(27, 67, 50, 0.08)',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
  },
});
