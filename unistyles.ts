import { StyleSheet } from 'react-native-unistyles';

const lightTheme = {
  colors: {
    gray100: '#F7F7F7',
    gray200: '#E3E3E3',
    gray300: '#C8C8C8',
    gray400: '#A8A8A8',
    gray500: '#8D8D8D',
    gray600: '#6F6F6F',
    gray700: '#525252',
    gray800: '#393939',
    gray900: '#1B140C',
  },
} as const;

const darkTheme = {
  colors: {
    gray100: '#1B140C',
    gray200: '#393939',
    gray300: '#525252',
    gray400: '#6F6F6F',
    gray500: '#8D8D8D',
    gray600: '#A8A8A8',
    gray700: '#C8C8C8',
    gray800: '#E3E3E3',
    gray900: '#F7F7F7',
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
