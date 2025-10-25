import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useUnistyles } from 'react-native-unistyles';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const { rt } = useUnistyles();

  return (
    <ThemeProvider value={rt.themeName === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
