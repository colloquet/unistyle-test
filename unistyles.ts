import { StyleSheet } from 'react-native-unistyles';

const lightTheme = {
  colors: {
    typography: '#1B140C',
  },
} as const;

const darkTheme = {
  colors: {
    typography: '#FFFFFF',
  },
} as const;

const appThemes = {
  light: lightTheme,
  dark: darkTheme,
};

type AppThemes = typeof appThemes;

declare module 'react-native-unistyles' {
  export interface UnistylesThemes extends AppThemes {}
}

StyleSheet.configure({
  settings: {
    // adaptiveThemes: true,
    initialTheme: 'light',
  },
  themes: {
    light: lightTheme,
    dark: darkTheme,
  },
});
