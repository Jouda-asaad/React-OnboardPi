import { createTheme } from '@mui/material/styles';

// Angular Material colors
// $theme-primary: mat-palette($mat-teal, 700); -> #00796b
// $theme-accent: mat-palette($mat-amber); -> #ffc107
// $theme-app-warn: mat-palette($mat-red); -> #f44336

const commonSettings = {
    primary: {
        main: '#00796b', // Teal 700
        light: '#48a999',
        dark: '#004c40',
        contrastText: '#ffffff',
    },
    secondary: {
        main: '#ffc107', // Amber
        light: '#fff350',
        dark: '#c79100',
        contrastText: '#000000',
    },
    error: {
        main: '#f44336',
    },
};

export const lightTheme = createTheme({
    palette: {
        mode: 'light',
        ...commonSettings,
        background: {
            default: '#fafafa',
            paper: '#ffffff',
        },
    },
});

export const darkTheme = createTheme({
    palette: {
        mode: 'dark',
        ...commonSettings,
        background: {
            default: '#303030',
            paper: '#424242',
        },
    },
});
